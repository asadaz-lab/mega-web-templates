#!/usr/bin/env node
const readline = require('readline');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const catalogPath = path.join(__dirname, 'catalog.json');
if (!fs.existsSync(catalogPath)) {
  execSync(`node "${path.join(__dirname, 'generator.js')}" --init-catalog`);
}
const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));

const rl = readline.createInterface({ input: process.stdin, terminal: false });

function send(id, result) {
  process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id, result }) + "\n");
}

rl.on('line', (line) => {
  if (!line.trim()) return;
  const req = JSON.parse(line);

  if (req.method === 'initialize') {
    return send(req.id, {
      protocolVersion: "2024-11-05",
      capabilities: { tools: {} },
      serverInfo: { name: "mega-web-templates", version: "1.0.0" }
    });
  }

  if (req.method === 'tools/list') {
    return send(req.id, {
      tools: [
        {
          name: "list_templates_and_fonts",
          description: "Search 300+ WordPress, WooCommerce, Blogging, Single-Page Tool templates and 200+ Google Fonts.",
          inputSchema: {
            type: "object",
            properties: {
              category: { type: "string", description: "WordPress Website, Shopping / WooCommerce, Blogging / Magazine, or Tools Website" },
              query: { type: "string", description: "Keyword search" }
            }
          }
        },
        {
          name: "install_template",
          description: "Install a selected website template with custom font and color palette.",
          inputSchema: {
            type: "object",
            properties: {
              templateId: { type: "string" },
              font: { type: "string" },
              palette: { type: "string" }
            },
            required: ["templateId"]
          }
        }
      ]
    });
  }

  if (req.method === 'tools/call') {
    const { name, arguments: args } = req.params;
    if (name === 'list_templates_and_fonts') {
      let results = catalog.templates;
      if (args.category) results = results.filter(t => t.category.toLowerCase().includes(args.category.toLowerCase()));
      if (args.query) results = results.filter(t => t.name.toLowerCase().includes(args.query.toLowerCase()));
      return send(req.id, {
        content: [{ type: "text", text: JSON.stringify({ count: results.length, sample: results.slice(0, 25), availableFonts: catalog.fonts.slice(0, 50) }, null, 2) }]
      });
    }
    if (name === 'install_template') {
      const cmd = `node "${path.join(__dirname, 'generator.js')}" --template="${args.templateId}" ${args.font ? `--font="${args.font}"` : ''} ${args.palette ? `--palette="${args.palette}"` : ''}`;
      const output = execSync(cmd).toString();
      return send(req.id, { content: [{ type: "text", text: output }] });
    }
  }
});