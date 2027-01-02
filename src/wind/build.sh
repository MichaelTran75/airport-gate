#!/bin/bash
set -e
HERE="$(cd "$(dirname "$0")" && pwd)"; TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
mkdir "$TMP/src"; cp "$HERE/wind.blood" "$TMP/src/"; cp "$HERE/package.blood" "$TMP/"
cd "$TMP"; "${BLOOD:-blood}" build wind --release --opt 3 --target wasm32-unknown-unknown --emit cdylib --wasm-stack-size 65536 -o wind.wasm
cp wind.wasm "$HERE/../../js/wind.wasm"; ls -l "$HERE/../../js/wind.wasm"
