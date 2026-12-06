#!/usr/bin/env bash
# Builds the whole site as it goes out and, when told to, publishes it: the folder of static
# files becomes the one commit of a branch that GitHub Pages serves. In this repository that
# branch is gh-pages; main is the site's source.
#
#   scripts/publish.sh                          # a dry run: builds what would go out into a
#                                               # folder and says where it is; pushes nothing
#   scripts/publish.sh --push <remote> [branch] # builds, then pushes the folder to <remote>
#                                               # (a URL or a remote's name) as <branch>
#                                               # ("gh-pages" when left out), replacing what is
#                                               # there
#
# What goes out is built from GitHub, never from a library's checkout on this machine: every
# library's repository at the ref libraries.json names, each as the package installed from npm
# (scripts/build.ts --github). A library whose repository is at another version than the
# installed package stops the build. (While a library has no docs folder of its own, its pages
# are the ones in proposed/ of this repository, as they are in the working tree.)
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
push=""
branch="gh-pages"
if [ "${1:-}" = "--push" ]; then
	push="${2:?--push needs a remote: scripts/publish.sh --push <remote> [branch]}"
	branch="${3:-gh-pages}"
elif [ $# -gt 0 ]; then
	echo "Not understood: $*. See the top of scripts/publish.sh." >&2
	exit 1
fi

# Where the push goes: the remote's address when a remote was named, the URL as given otherwise.
own="klementine-net/klementine-net.github.io"
url="$push"
if [ -n "$push" ] && git -C "$root" remote get-url "$push" >/dev/null 2>&1; then
	url="$(git -C "$root" remote get-url "$push")"
fi
# A publish replaces its branch with one commit. On main of this repository that would be the
# site's source gone, so it is refused before anything is built.
if [ -n "$push" ] && [ "$branch" = "main" ] && [[ "$url" == *"$own"* ]]; then
	echo "Refused: main of $own is the site's source. The pages go to gh-pages." >&2
	exit 1
fi

out="$(mktemp -d)"
# A dry run leaves the folder to be looked at; a push takes it away afterwards.
if [ -n "$push" ]; then trap 'rm -rf "$out"' EXIT; fi

(cd "$root" && node scripts/build.ts --github)
cp -R "$root/build/." "$out/"

# The published pages count visits, without cookies (Cloudflare Web Analytics). The script is
# added here and nowhere else: not in a library, not in a demo's source, not in a local build.
# The token is that of the host the pages are served from, docs.klementine.net, so it is used
# for the project's own site only: a dry run shows the pages as that site would get them, and a
# copy pushed anywhere else counts nothing unless ANALYTICS_TOKEN is set (empty: no counting).
if [ -z "${ANALYTICS_TOKEN+x}" ] && { [ -z "$push" ] || [[ "$url" == *"$own"* ]]; }; then
	ANALYTICS_TOKEN=597da3a96c234d3ca16094a7722884af
fi
if [ -n "${ANALYTICS_TOKEN:-}" ]; then
	# $1: the options after the token. Writes the script before </head> of the files on stdin.
	count() {
		BEACON="<script defer src=\"https://static.cloudflareinsights.com/beacon.min.js\" data-cf-beacon='{\"token\": \"$ANALYTICS_TOKEN\"$1}'></script>" \
			xargs -0 -r perl -pi -e 's#</head>#$ENV{BEACON}</head>#'
	}
	# A demo is one page, and svelte-draw's writes its view into the address on every move,
	# which the counter would take for a page opened: a demo counts the page load alone
	# ("spa": false). The site's pages are real pages, counted as they are opened.
	find "$out" -path '*/demo/*' -name '*.html' -print0 | count ', "spa": false'
	find "$out" -path '*/demo' -prune -o -name '*.html' -print0 | count ''
fi

pages="$(find "$out" -name '*.html' | wc -l)"
counted="$(grep -rl --include='*.html' cloudflareinsights "$out" | wc -l || true)"
commit="$(git -C "$root" rev-parse --short HEAD 2>/dev/null || echo "no commit yet")"

if [ -z "$push" ]; then
	echo
	echo "A dry run: nothing was pushed."
	echo "  What would go out: $out ($pages pages, $counted of them with the visit counter)"
	echo "  To publish it:     scripts/publish.sh --push <remote> [branch]"
	exit 0
fi

cd "$out"
git init -q -b "$branch"
git add -A
git commit -q -m "🚀 deploy(site): from $commit"
git push -q -f "$url" "$branch"
echo "Published $commit to the branch $branch of $push ($pages pages, $counted with the visit counter)."
