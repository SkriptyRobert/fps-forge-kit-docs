#!/bin/sh
# Finds finished work that would be missing from a release: commits on other branches that REF does not contain.
# sh setup/check_branches.sh [REF] [strict]
# A missing commit of dev is an error. Other branches are only listed, with "strict" they are an error too.
ref=${1:-HEAD}; strict=${2:-}; bad=0; seen=" "
for b in $(git for-each-ref --format='%(refname)' refs/heads refs/remotes/origin); do
  name=${b#refs/heads/}; name=${name#refs/remotes/origin/}
  [ "$name" = HEAD ] && continue
  n=$(git rev-list --count --no-merges "$ref..$b") || exit 2
  [ "$n" = 0 ] && continue
  case "$seen" in *" $name "*) continue;; esac
  seen="$seen$name "
  kind=warning
  if [ "$name" = dev ]; then kind=error; elif [ -n "$strict" ] && [ "$name" != main ]; then kind=error; fi
  [ $kind = error ] && bad=1
  if [ -n "${GITHUB_ACTIONS:-}" ]; then echo "::$kind::$name has $n commits that are not in this version"; else echo "$kind: $name has $n commits that are not in $ref"; fi
  git log --no-merges --format='    %h %s' -5 "$ref..$b"
done
[ $bad = 0 ] && echo "Branches checked."
exit $bad
