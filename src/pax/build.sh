#!/bin/bash
set -e
HERE="$(cd "$(dirname "$0")" && pwd)"; TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
mkdir "$TMP/src"; cp "$HERE/pax.blood" "$TMP/src/"; cp "$HERE/package.blood" "$TMP/"
cd "$TMP"; "${BLOOD:-blood}" build pax --release --opt 3 --target wasm32-unknown-unknown --emit cdylib --wasm-stack-size 65536 -o pax.wasm
cp pax.wasm "$HERE/../../js/pax.wasm"; ls -l "$HERE/../../js/pax.wasm"
