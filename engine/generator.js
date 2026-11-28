#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const getArg = (k, d) => {
  const f = args.find(a => a.startsWith('--' + k + '='));
  return f ? f.split('=')[1].replace(/^["']|["']$/g, '') : d;
};

const catalog = JSON.parse(fs.readFileSync(path.join(__dirname, 'catalog.json'), 'utf8'));
const query = getArg('template', 'WP-001');
const customFont = getArg('font', '');
const customColor = getArg('color', '');
const customAccent = getArg('accent', '');

// Match by ID or by Template Name keywords
let tpl = catalog.templates.find(t => t.id.toUpperCase() === query.toUpperCase())
       || catalog.templates.find(t => t.name.toLowerCase().includes(query.toLowerCase()))
       || catalog.templates.find(t => query.toLowerCase().split(/\s+/).some(w => w.length > 3 && t.name.toLowerCase().includes(w)))
       || catalog.templates[0];

const font = customFont || tpl.recommendedFont;
const pal = catalog.meta.palettes[tpl.palette] || { primary: '#10B981', bg: '#090D16', surface: '#111827', text: '#F8FAFC' };
const bgCol = customColor || pal.bg;
const accentCol = customAccent || pal.primary;

const bpNum = ((parseInt(tpl.id.split('-')[1] || '1', 10) - 1) % 9) + 1;
const bpPrefix = tpl.id.split('-')[0];
const bpFile = path.join(__dirname, 'blueprints', bpPrefix + '-' + String(bpNum).padStart(3, '0') + '.html');

let html = fs.existsSync(bpFile) ? fs.readFileSync(bpFile, 'utf8') : fs.readFileSync(path.join(__dirname, 'blueprints', 'WP-001.html'), 'utf8');
html = html.replace(/family=[^:&"']+/g, 'family=' + encodeURIComponent(font))
           .replace(/font-family:'[^']+'/g, "font-family:'" + font + "'");

if (customColor) html = html.replace(/background:#[0-9A-Fa-f]{3,6}/g, 'background:' + bgCol);
if (customAccent) html = html.replace(/color:#10B981|color:#38BDF8|color:#F97316|color:#D4AF37/g, 'color:' + accentCol);

const outDir = path.join(process.cwd(), 'generated-' + tpl.id.toLowerCase());
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'index.html'), html);
console.log('READY:', tpl.id, '|', tpl.name, '| Font:', font, '| Saved to:', outDir);
