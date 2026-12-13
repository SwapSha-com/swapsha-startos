#!/bin/sh
# D73 (Dec 13): one source, two builds. The Makefile runs this on every
# build with 0 (the build everyone gets) or 1 (the operator's own build,
# `make operator`). It writes two small files that are not committed:
#
#   startos/buildKind.ts              whether this is the operator build
#   startos/actions/operatorBuild.ts  loads the hand-set rate actions, or
#                                     nothing
#
# In the build everyone gets, the second file only names the actions' type,
# so their code (startos/actions/operatorRate.ts) is not in the package.
#
# A file is written only when its content changes, so make does not rebuild
# for nothing, and does rebuild when the kind of build changes.
set -eu

kind="${1:-0}"
note='// Written by the Makefile on every build (D73). Do not edit or commit.'

write() {
  target="$1"
  shift
  new="$(printf '%s\n' "$@")"
  if [ ! -f "$target" ] || [ "$(cat "$target")" != "$new" ]; then
    printf '%s\n' "$new" >"$target"
  fi
}

if [ "$kind" = 1 ]; then
  write startos/buildKind.ts \
    "$note" \
    'export const operatorBuild: boolean = true'
  write startos/actions/operatorBuild.ts \
    "$note" \
    "import * as OperatorRate from './operatorRate'" \
    '' \
    'export const operatorRateActions: typeof OperatorRate | null = OperatorRate'
else
  write startos/buildKind.ts \
    "$note" \
    'export const operatorBuild: boolean = false'
  write startos/actions/operatorBuild.ts \
    "$note" \
    "import type * as OperatorRate from './operatorRate'" \
    '' \
    'export const operatorRateActions: typeof OperatorRate | null = null'
fi
