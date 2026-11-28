param([string]$Template='WP-001',[string]$Font='Plus Jakarta Sans',[string]$Palette='emerald-luxe')
git clone --depth 1 https://github.com/asadaz-lab/mega-web-templates.git .mega-web-temp
node .mega-web-temp/engine/generator.js --template="$Template" --font="$Font" --palette="$Palette"
Remove-Item -Recurse -Force .mega-web-temp
