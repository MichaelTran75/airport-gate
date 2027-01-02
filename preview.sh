#!/bin/bash
cd "$(dirname "$0")"
python3 build.py --check || exit 1
sed -E -i '' "s/(app\.(css|js))\?v=[0-9A-Za-z]+/\1?v=dev$(date +%s)/g" index.html
( sleep 1; open "http://localhost:8000/" ) &
exec python3 -m http.server 8000
