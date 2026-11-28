#!/usr/bin/env bash
TEMPLATE="${1:-WP-001}"
FONT="${2:-Plus Jakarta Sans}"
PALETTE="${3:-emerald-luxe}"
git clone --depth 1 https://github.com/asadaz-lab/mega-web-templates.git .mega-web-temp
node .mega-web-temp/engine/generator.js --template="$TEMPLATE" --font="$FONT" --palette="$PALETTE"
rm -rf .mega-web-temp
