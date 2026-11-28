#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const getArg = (k, d) => { const f = args.find(a => a.startsWith('--'+k+'=')); return f ? f.split('=')[1].replace(/^["']|["']$/g,'') : d; };
const catalog = JSON.parse(fs.readFileSync(path.join(__dirname, 'catalog.json'), 'utf8'));
const tpl = catalog.templates.find(t => t.id === getArg('template','WP-001').toUpperCase()) || catalog.templates[0];
const font = getArg('font', tpl.recommendedFont);
const outDir = path.join(process.cwd(), 'generated-' + tpl.id.toLowerCase());
fs.mkdirSync(outDir, { recursive: true });

const bpFile = path.join(__dirname, 'blueprints', tpl.id + '.html');
let html = fs.existsSync(bpFile)
  ? fs.readFileSync(bpFile, 'utf8')
  : fs.readFileSync(path.join(__dirname, 'blueprints', tpl.id.split('-')[0] + '-001.html'), 'utf8');

// Inject user's chosen Google Font & Responsive Viewport Meta
html = html.replace('<head>', '<head><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + tpl.name + '</title>')
           .replace(/family=[^:&"']+/g, 'family=' + encodeURIComponent(font))
           .replace(/font-family:'[^']+'/g, "font-family:'" + font + "'");

fs.writeFileSync(path.join(outDir, 'index.html'), html);
console.log('INSTALLED EXACT DESIGN: ' + tpl.id + ' (' + tpl.name + ') with font "' + font + '" -> ' + outDir);
