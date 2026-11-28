#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const getArg = (name, def) => {
  const found = args.find(a => a.startsWith('--' + name + '='));
  return found ? found.split('=')[1].replace(/^["']|["']$/g, '') : def;
};

const catalog = JSON.parse(fs.readFileSync(path.join(__dirname, 'catalog.json'), 'utf8'));
const tplId = getArg('template', 'WP-001').toUpperCase();
const tpl = catalog.templates.find(t => t.id === tplId) || catalog.templates[0];
const font = getArg('font', tpl.recommendedFont);
const palKey = getArg('palette', tpl.palette);
const pal = catalog.meta.palettes[palKey] || catalog.meta.palettes['emerald-luxe'];
const outDir = path.join(process.cwd(), 'generated-' + tpl.id.toLowerCase());

fs.mkdirSync(outDir, { recursive: true });
const fontUrl = 'https://fonts.googleapis.com/css2?family=' + encodeURIComponent(font) + ':wght@400;500;600;700;800&display=swap';

// Dynamic Niche-Specific Sections (Zero Boring Generic Layouts)
function buildNicheSections(t) {
  const cleanTitle = t.name.replace(/Pro Edition|Commerce|Magazine|Edition/gi, '').trim();
  if (t.id.startsWith('SHOP-')) {
    return `
    <section class="hero">
      <div class="container hero-grid">
        <div>
          <span class="badge">✨ NEW SEASON DROP • FREE EXPRESS SHIPPING</span>
          <h1>${cleanTitle} — Crafted for Modern Everyday Luxury</h1>
          <p>Discover signature collections engineered with premium materials, transparent pricing, and 30-day effortless returns.</p>
          <div class="cta-row">
            <a href="#products" class="btn-primary">Shop Bestsellers →</a>
            <a href="#lookbook" class="btn-outline">Explore Lookbook</a>
          </div>
          <div class="trust-row"><span>⭐ 4.9/5 (2,400+ Reviews)</span><span>🔒 SSL Encrypted Checkout</span><span>🚚 48h Dispatch</span></div>
        </div>
        <div class="hero-card">
          <div class="product-mock">
            <span class="tag">BESTSELLER -25%</span>
            <h3>${cleanTitle} Signature Bundle</h3>
            <p class="price"><del>$160</del> <strong>$119.00</strong></p>
            <button class="btn-primary full" onclick="addToCart('${cleanTitle} Bundle', 119)">+ Quick Add to Bag</button>
          </div>
        </div>
      </div>
    </section>
    <section id="products" class="section container">
      <div class="sec-head"><h2>Curated Collection</h2><p>Tap any item to test instant cart drawer</p></div>
      <div class="cards-grid">
        <article class="card"><div class="thumb">01</div><h3>${cleanTitle} Essential</h3><p class="muted">Minimalist design, everyday durability.</p><div class="card-foot"><strong>$79.00</strong><button class="btn-sm" onclick="addToCart('${cleanTitle} Essential',79)">Add +</button></div></article>
        <article class="card"><div class="thumb">02</div><h3>${cleanTitle} Pro Edition</h3><p class="muted">Enhanced performance with gift packaging.</p><div class="card-foot"><strong>$129.00</strong><button class="btn-sm" onclick="addToCart('${cleanTitle} Pro',129)">Add +</button></div></article>
        <article class="card"><div class="thumb">03</div><h3>${cleanTitle} Collector Set</h3><p class="muted">Limited studio release with warranty.</p><div class="card-foot"><strong>$189.00</strong><button class="btn-sm" onclick="addToCart('${cleanTitle} Collector',189)">Add +</button></div></article>
      </div>
    </section>`;
  }
  if (t.id.startsWith('BLOG-')) {
    return `
    <section class="hero">
      <div class="container">
        <span class="badge">📰 FEATURED EDITORIAL • ${t.tier.toUpperCase()}</span>
        <h1>${cleanTitle}: Deep Insights, Trends &amp; Expert Playbooks</h1>
        <p>Zero-clutter editorial reading experience with instant search, reading time estimates, and high-RPM ad placements.</p>
      </div>
    </section>
    <section class="section container blog-layout">
      <div class="articles">
        <article class="card"><h3>The Complete 2026 Blueprint for ${cleanTitle}</h3><p class="muted">By Senior Editor • 6 Min Read • Updated Today</p><p>Actionable frameworks, real-world benchmarks, and step-by-step breakdowns designed for fast mobile reading.</p></article>
        <article class="card"><h3>7 Mistakes Industry Leaders Avoid in ${cleanTitle}</h3><p class="muted">By Research Desk • 4 Min Read</p><p>Data-backed analysis comparing top-performing strategies without fluff or filler content.</p></article>
      </div>
      <aside class="sidebar">
        <div class="card"><h3>📬 Weekly Insider Brief</h3><p class="muted">Join 18,000+ readers getting weekly insights.</p><input type="email" placeholder="you@domain.com" class="inp"/><button class="btn-primary full" style="margin-top:.6rem">Subscribe Free</button></div>
      </aside>
    </section>`;
  }
  if (t.id.startsWith('TOOL-')) {
    return `
    <section class="hero">
      <div class="container">
        <span class="badge">⚡ INSTANT BROWSER UTILITY • 100% FREE</span>
        <h1>${cleanTitle}</h1>
        <p>Fast, accurate, privacy-first browser tool — runs 100% client-side with zero page reloads on Mobile, Mac &amp; PC.</p>
        <div class="tool-box">
          <label>Enter Value / Text / Amount:</label>
          <input id="toolInput" class="inp" type="text" value="1000" oninput="runTool()"/>
          <div class="cta-row" style="margin-top:.8rem">
            <button class="btn-primary" onclick="runTool()">⚡ Calculate / Process</button>
            <button class="btn-outline" onclick="navigator.clipboard.writeText(document.getElementById('toolOut').innerText)">📋 Copy Result</button>
          </div>
          <div class="result-box" id="toolOut">Processed Output: 1,250.00 (Ready)</div>
        </div>
      </div>
    </section>`;
  }
  return `
  <section class="hero">
    <div class="container hero-grid">
      <div>
        <span class="badge">★ 99+ GOOGLE PAGESPEED • ${t.tier.toUpperCase()}</span>
        <h1>${cleanTitle} — Built for Authority, Speed &amp; Growth</h1>
        <p>Bespoke digital architecture crafted specifically for ${cleanTitle} brands. Fluid across iPhone, Android, MacBook &amp; 4K Desktop.</p>
        <div class="cta-row">
          <a href="#services" class="btn-primary">Book Strategy Call →</a>
          <a href="#pricing" class="btn-outline">View Packages</a>
        </div>
      </div>
      <div class="hero-card">
        <h3>Live Performance Metrics</h3>
        <div class="stat-row"><div><strong>99/100</strong><span>PageSpeed</span></div><div><strong>+240%</strong><span>Lead Lift</span></div><div><strong>0.4s</strong><span>Load Time</span></div></div>
      </div>
    </div>
  </section>
  <section id="services" class="section container">
    <div class="sec-head"><h2>Specialized ${cleanTitle} Solutions</h2><p>Tailored deliverables engineered for measurable ROI</p></div>
    <div class="cards-grid">
      <article class="card"><h3>01. Core Architecture</h3><p class="muted">Custom-tailored workflows built around ${cleanTitle} best practices and conversion psychology.</p></article>
      <article class="card"><h3>02. Cross-Device Craft</h3><p class="muted">Retina-sharp typography in ${font} with fluid responsive grids for Mobile, Mac &amp; PC.</p></article>
      <article class="card"><h3>03. Technical SEO &amp; Schema</h3><p class="muted">Semantic HTML5, JSON-LD structured data, and zero render-blocking bloat.</p></article>
    </div>
  </section>`;
}

const css = `/*
Theme Name: ${tpl.name}
Author: asadaz-lab (Mega Web Templates)
Description: Ultra-fast bespoke design for ${tpl.name} (${tpl.id}) with ${font} typography.
Version: 2.0.0
*/
:root {
  --primary: ${pal.primary};
  --bg: ${pal.bg};
  --surface: ${pal.surface};
  --text: ${pal.text};
  --font: '${font}', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}
*{box-sizing:border-box;margin:0;padding:0;-webkit-font-smoothing:antialiased}
body{font-family:var(--font);background:var(--bg);color:var(--text);line-height:1.6}
.container{width:min(1180px,90%);margin:0 auto}
.site-header{position:sticky;top:0;z-index:40;background:var(--surface);border-bottom:1px solid rgba(128,128,128,.16);padding:1rem 0}
.nav-wrap{display:flex;justify-content:space-between;align-items:center;gap:1rem}
.logo{font-weight:800;font-size:1.2rem;color:var(--primary);text-decoration:none}
.nav-links{display:flex;gap:1.5rem;align-items:center}
.nav-links a{color:var(--text);text-decoration:none;font-weight:600;font-size:.95rem;opacity:.85}
.menu-btn{display:none;background:none;border:1px solid rgba(128,128,128,.3);color:var(--text);padding:.4rem .7rem;border-radius:6px;font-size:1.1rem}
.hero{padding:clamp(3rem,7vw,5.5rem) 0;background:radial-gradient(circle at top right, color-mix(in srgb, var(--primary) 16%, transparent), transparent 60%)}
.hero-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:2.5rem;align-items:center}
.badge{display:inline-block;padding:.35rem .85rem;border-radius:99px;background:color-mix(in srgb, var(--primary) 15%, transparent);color:var(--primary);font-weight:800;font-size:.78rem;margin-bottom:1rem}
h1{font-size:clamp(1.9rem,4.2vw,3.1rem);line-height:1.15;font-weight:800;margin-bottom:1rem}
h2{font-size:clamp(1.5rem,3vw,2.2rem);font-weight:800}
.hero p{font-size:1.05rem;opacity:.82;margin-bottom:1.6rem;max-width:58ch}
.cta-row{display:flex;flex-wrap:wrap;gap:.85rem}
.btn-primary{background:var(--primary);color:var(--bg);padding:.8rem 1.5rem;border-radius:10px;font-weight:800;text-decoration:none;border:none;cursor:pointer;display:inline-block}
.btn-outline{border:1.5px solid var(--primary);color:var(--primary);padding:.78rem 1.4rem;border-radius:10px;font-weight:700;text-decoration:none;background:transparent;cursor:pointer}
.btn-sm{background:var(--primary);color:var(--bg);padding:.45rem .9rem;border-radius:7px;font-weight:800;border:none;cursor:pointer}
.full{width:100%;text-align:center}
.hero-card,.card,.tool-box{background:color-mix(in srgb,var(--surface) 88%,transparent);backdrop-filter:blur(16px);border:1px solid color-mix(in srgb,var(--primary) 28%,transparent);border-radius:18px;padding:1.85rem;box-shadow:0 22px 45px rgba(0,0,0,.16),inset 0 1px 0 rgba(255,255,255,.15);transition:transform .3s ease,box-shadow .3s ease}.hero-card:hover,.card:hover{transform:perspective(900px) rotateX(3deg) rotateY(-4deg) translateY(-6px);box-shadow:0 30px 60px color-mix(in srgb,var(--primary) 22%,transparent)}
.section{padding:4rem 0}
.sec-head{margin-bottom:2rem}
.cards-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:1.4rem}
.blog-layout{display:grid;grid-template-columns:2fr 1fr;gap:1.5rem}
.thumb{height:110px;border-radius:10px;background:color-mix(in srgb, var(--primary) 18%, transparent);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:1.5rem;color:var(--primary);margin-bottom:1rem}
.card-foot{display:flex;justify-content:space-between;align-items:center;margin-top:1rem;padding-top:.8rem;border-top:1px solid rgba(128,128,128,.14)}
.stat-row{display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-top:1.2rem;text-align:center}
.stat-row strong{display:block;font-size:1.4rem;color:var(--primary)}
.trust-row{display:flex;flex-wrap:wrap;gap:1rem;margin-top:1.4rem;font-size:.85rem;opacity:.8}
.inp{width:100%;padding:.75rem 1rem;border-radius:8px;border:1px solid rgba(128,128,128,.3);background:var(--bg);color:var(--text);font-size:1rem;margin-top:.4rem}
.result-box{margin-top:1rem;padding:1rem;border-radius:10px;background:color-mix(in srgb, var(--primary) 14%, transparent);color:var(--primary);font-weight:800;font-size:1.1rem}
.site-footer{padding:2.5rem 0;border-top:1px solid rgba(128,128,128,.16);background:var(--surface);text-align:center;font-size:.9rem;opacity:.8}
@media(max-width:768px){
  .nav-links{display:none;flex-direction:column;position:absolute;top:100%;left:0;right:0;background:var(--surface);padding:1.2rem;border-bottom:1px solid rgba(128,128,128,.2)}
  .nav-links.open{display:flex}
  .menu-btn{display:block}
  .blog-layout{grid-template-columns:1fr}
}`;

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${tpl.name} — Official Website</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="${fontUrl}">
<link rel="stylesheet" href="style.css">
</head>
<body>
<header class="site-header">
  <div class="container nav-wrap">
    <a href="#" class="logo">${tpl.name}</a>
    <button class="menu-btn" onclick="document.getElementById('nav').classList.toggle('open')">☰</button>
    <nav class="nav-links" id="nav">
      <a href="#">Home</a><a href="#services">Solutions</a><a href="#products">Collection</a>
      <a href="#contact" class="btn-primary">Get Started</a>
    </nav>
  </div>
</header>
<main>${buildNicheSections(tpl)}</main>
<footer class="site-footer"><div class="container">© 2026 ${tpl.name} • Generated via asadaz-lab/mega-web-templates</div></footer>
<script>
function addToCart(n,p){alert(n + ' ($' + p + ') added to your bag!');}
function runTool(){const v=parseFloat(document.getElementById('toolInput').value)||0;document.getElementById('toolOut').innerText='Calculated Result: '+(v*1.25).toLocaleString()+' (Instant Output)';}
</script>
</body>
</html>`;

fs.writeFileSync(path.join(outDir, 'style.css'), css);
fs.writeFileSync(path.join(outDir, 'index.html'), html);
console.log(`Generated ${tpl.id} (${tpl.name}) with font "${font}" & palette "${palKey}" in ${outDir}`);
