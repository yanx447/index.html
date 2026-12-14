#!/usr/bin/env bash
# Makes DEST (a checkout of the public repository yanx447/index.html) hold exactly the public part of SRC
# (a checkout of the private source): the tracked files listed in panduri/public/paths.txt, the public README and
# the public release workflow. Nothing else ever reaches the public repository.
# Usage: bash panduri/scripts/public-tree.sh SRC DEST
set -euo pipefail
src=$(cd "$1" && pwd); dest=$(cd "$2" && pwd)
[[ -d "$dest/.git" ]] || { echo "public-tree: $dest is not a git checkout" >&2; exit 1; }
[[ "$src" != "$dest" ]] || { echo "public-tree: SRC and DEST are the same" >&2; exit 1; }
include=(); exclude=()
while IFS= read -r line; do
  [[ -z "$line" || "$line" == \#* ]] && continue
  if [[ "$line" == !* ]]; then exclude+=(":(exclude)${line#!}"); else include+=("$line"); fi
done < "$src/panduri/public/paths.txt"
list=$(mktemp); trap 'rm -f "$list"' EXIT
git -C "$src" ls-files -z -- "${include[@]}" "${exclude[@]}" > "$list"
[[ -s "$list" ]] || { echo "public-tree: no files selected" >&2; exit 1; }
# start from an empty tree (keeping .git), then copy the selected files
find "$dest" -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
rsync -a --from0 --files-from="$list" "$src/" "$dest/"
cp "$src/panduri/public/README.md" "$dest/README.md"
mkdir -p "$dest/.github/workflows"
cp "$src/panduri/public/workflows/"*.yml "$dest/.github/workflows/"
# a last guard: none of the private parts, whatever paths.txt says
for p in panduri/source panduri/backend panduri/supabase panduri/ai-build panduri/tuner MUSIC MARI references marketing docs concept CLAUDE.md TEAM.md AGENTS.md; do
  [[ ! -e "$dest/$p" ]] || { echo "public-tree: private path $p would be published" >&2; exit 1; }
done
echo "public-tree: $(tr -cd '\0' < "$list" | wc -c | tr -d ' ') files"
