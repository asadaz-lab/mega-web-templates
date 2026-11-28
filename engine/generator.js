#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const getArg = (k, d) => { const f = args.find(a => a.startsWith('--'+k+'=')); return f ? f.split('=')[1].replace(/^["']|["']$/g,'') : d; };
const catalog = JSON.parse(fs.readFileSync(path.join(__dirname, 'catalog.json'), 'utf8'));
const tpl = catalog.templates.find(t => t.id === getArg('template','WP-001').toUpperCase()) || catalog.templates[0];
const font = getArg('font', tpl.recommendedFont);
const palKey = getArg('palette', tpl.palette);
const pal = catalog.meta.palettes[palKey] || catalog.meta.palettes['emerald-luxe'];
const outDir = path.join(process.cwd(), 'generated-' + tpl.id.toLowerCase());
fs.mkdirSync(outDir, { recursive: true });

const cleanName = tpl.name.replace(/Pro Edition|Commerce|Magazine|Edition/gi, '').trim();
const fontLink = 'https://fonts.googleapis.com/css2?family=' + encodeURIComponent(font) + ':wght@400;500;600;700;800;900&display=swap';

let mainBody = '';
if (tpl.id.startsWith('BLOG-')) {
  // Insider NYT 3-Column Editorial Magazine Architecture
  mainBody = `
  <div class="top-strip"><div class="container flex-between"><span>📅 Trending Today in ${cleanName}</span><span>✉ Subscribe • Contact Us</span></div></div>
  <header class="site-header"><div class="container flex-between"><a class="logo" href="#">${cleanName}</a><nav class="nav-links" id="nav"><a href="#">Home</a><a href="#">Business</a><a href="#">Tech</a><a href="#">Guides</a><a href="#">Reviews</a></nav><button class="menu-btn" onclick="document.getElementById('nav').classList.toggle('open')">☰</button></div></header>
  <main class="container mag-grid">
    <article class="mag-left">
      <div class="img-box">Featured Report</div>
      <span class="cat-tag">${cleanName.toUpperCase()}</span>
      <h2>What Is Transforming ${cleanName} in 2026? A Complete Guide</h2>
      <p class="meta">BY EDITORIAL DESK • UPDATED TODAY</p>
      <p>Deep-dive breakdown with verified benchmarks, expert interviews, and step-by-step frameworks.</p>
    </article>
    <article class="mag-center">
      <div class="hero-visual"><div><span class="cat-tag">COVER STORY</span><h1>The Future of ${cleanName}: Inside the 2026 Playbook</h1><p>Read the full investigative feature →</p></div></div>
    </article>
    <aside class="mag-right">
      <div class="side-item"><div><h4>Top 10 Tools Every ${cleanName} Leader Uses</h4><span>5 MIN READ</span></div><div class="mini-thumb">01</div></div>
      <div class="side-item"><div><h4>How Modern Teams Scale ${cleanName} Workflows</h4><span>4 MIN READ</span></div><div class="mini-thumb">02</div></div>
      <div class="side-item"><div><h4>Case Study: 3x Organic Growth Blueprint</h4><span>7 MIN READ</span></div><div class="mini-thumb">03</div></div>
    </aside>
  </main>`;
} else if (tpl.id.startsWith('SHOP-')) {
  // ThemeForest Luxury WooCommerce Storefront
  mainBody = `
  <header class="site-header"><div class="container flex-between"><a class="logo" href="#">${cleanName}</a><nav class="nav-links" id="nav"><a href="#new">New Arrivals</a><a href="#best">Bestsellers</a><a href="#reviews">Reviews</a></nav><button class="btn-primary" onclick="alert('Cart Ready!')">🛍 Bag (<span id="cnt">0</span>)</button></div></header>
  <section class="hero"><div class="container split"><div><span class="cat-tag">LIMITED EDITION • FREE SHIPPING</span><h1>${cleanName} — Signature Studio Collection</h1><p>Crafted with precision materials, backed by a 30-day guarantee and express worldwide delivery.</p><a href="#best" class="btn-primary">Shop Collection →</a></div><div class="card-3d"><h3>Featured Drop — $129</h3><p>★★★★★ 4.9/5 from 1,840+ verified buyers</p><button class="btn-primary full" onclick="add()">+ Quick Add to Bag</button></div></div></section>
  <section id="best" class="container grid-3">
    <div class="card-3d"><div class="img-box">01</div><h3>${cleanName} Essential</h3><p class="price">$79.00</p><button class="btn-primary full" onclick="add()">Add to Bag</button></div>
    <div class="card-3d"><div class="img-box">02</div><h3>${cleanName} Pro Kit</h3><p class="price">$129.00</p><button class="btn-primary full" onclick="add()">Add to Bag</button></div>
    <div class="card-3d"><div class="img-box">03</div><h3>${cleanName} Flagship</h3><p class="price">$189.00</p><button class="btn-primary full" onclick="add()">Add to Bag</button></div>
  </section>`;
} else if (tpl.id.startsWith('TOOL-')) {
  // Interactive Browser Utility App
  mainBody = `
  <header class="site-header"><div class="container flex-between"><a class="logo" href="#">${cleanName}</a><span class="cat-tag">100% FREE BROWSER APP</span></div></header>
  <main class="container" style="padding:3rem 0">
    <div class="card-3d"><h1>${cleanName}</h1><p>Instant client-side calculation &amp; formatting on Phone, Mac &amp; Desktop PC.</p>
    <input id="inp" class="inp" value="2500" oninput="calc()"/>
    <div style="display:flex;gap:.75rem;margin-top:1rem;flex-wrap:wrap"><button class="btn-primary" onclick="calc()">⚡ Run Instant Tool</button><button class="btn-outline" onclick="navigator.clipboard.writeText(document.getElementById('out').innerText)">📋 Copy Result</button></div>
    <div class="result" id="out">Output: 3,125.00 (Verified)</div></div>
  </main>`;
} else {
  // 3D SaaS / Business / Agency Website
  mainBody = `
  <header class="site-header"><div class="container flex-between"><a class="logo" href="#">${cleanName}</a><nav class="nav-links" id="nav"><a href="#features">Solutions</a><a href="#pricing">Pricing</a><a href="#contact">Contact</a></nav><a href="#contact" class="btn-primary">Get Started →</a></div></header>
  <section class="hero"><div class="container split"><div><span class="cat-tag">★ 99+ GOOGLE PAGESPEED • ${tpl.tier.toUpperCase()}</span><h1>${cleanName} — Built for Speed, Trust &amp; Conversions</h1><p>Tailored digital experience engineered with ${font} typography, 3D glassmorphic depth, and zero-bloat architecture.</p><a href="#pricing" class="btn-primary">Launch Now →</a></div><div class="card-3d"><h3>Live Growth Metrics</h3><div class="grid-3" style="text-align:center;margin-top:1rem"><div><strong style="font-size:1.5rem;color:var(--primary)">99+</strong><br>Speed</div><div><strong style="font-size:1.5rem;color:var(--primary)">3.4x</strong><br>ROI</div><div><strong style="font-size:1.5rem;color:var(--primary)">24/7</strong><br>Uptime</div></div></div></div></section>
  <section id="features" class="container grid-3">
    <div class="card-3d"><h3>01. Bespoke ${cleanName} UX</h3><p>Designed specifically around your industry conversion flow.</p></div>
    <div class="card-3d"><h3>02. Mobile, Mac &amp; PC Fluid</h3><p>Retina-sharp typography and touch-optimized navigation.</p></div>
    <div class="card-3d"><h3>03. Technical SEO Ready</h3><p>Semantic HTML5 and structured schema baked in.</p></div>
  </section>`;
}

const css = `:root{--primary:${pal.primary};--bg:${pal.bg};--surface:${pal.surface};--text:${pal.text};--font:'${font}',sans-serif}
*{box-sizing:border-box;margin:0;padding:0;-webkit-font-smoothing:antialiased}
body{font-family:var(--font);background:var(--bg);color:var(--text);line-height:1.6}
.container{width:min(1220px,92%);margin:0 auto}.flex-between{display:flex;justify-content:space-between;align-items:center;gap:1rem}
.top-strip{background:var(--primary);color:var(--bg);font-size:.8rem;font-weight:700;padding:.4rem 0}
.site-header{background:var(--surface);border-bottom:1px solid rgba(128,128,128,.18);padding:1rem 0;position:sticky;top:0;z-index:30}
.logo{font-size:1.3rem;font-weight:900;color:var(--primary);text-decoration:none}
.nav-links{display:flex;gap:1.4rem}.nav-links a{color:var(--text);text-decoration:none;font-weight:600}
.menu-btn{display:none}.hero{padding:4rem 0}.split{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:2rem;align-items:center}
h1{font-size:clamp(1.8rem,4vw,3rem);line-height:1.15;font-weight:900;margin:.6rem 0 1rem}
.cat-tag{display:inline-block;padding:.3rem .75rem;border-radius:99px;background:color-mix(in srgb,var(--primary) 16%,transparent);color:var(--primary);font-size:.75rem;font-weight:800}
.btn-primary{background:var(--primary);color:var(--bg);padding:.75rem 1.4rem;border-radius:10px;font-weight:800;text-decoration:none;border:none;cursor:pointer;display:inline-block}
.btn-outline{border:1.5px solid var(--primary);color:var(--primary);padding:.72rem 1.3rem;border-radius:10px;font-weight:700;background:transparent;cursor:pointer}
.full{width:100%;text-align:center;margin-top:.8rem}
.card-3d{background:var(--surface);border:1px solid rgba(128,128,128,.18);border-radius:16px;padding:1.6rem;box-shadow:0 20px 40px rgba(0,0,0,.12);transition:transform .25s ease}
.card-3d:hover{transform:perspective(900px) rotateX(3deg) rotateY(-4deg) translateY(-5px)}
.grid-3{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:1.4rem;padding:2rem 0}
.mag-grid{display:grid;grid-template-columns:1fr 1.6fr 1fr;gap:1.5rem;padding:2rem 0}
.img-box{height:150px;border-radius:10px;background:color-mix(in srgb,var(--primary) 20%,transparent);display:flex;align-items:center;justify-content:center;font-weight:900;color:var(--primary);margin-bottom:1rem}
.hero-visual{min-height:360px;border-radius:14px;background:linear-gradient(135deg,color-mix(in srgb,var(--primary) 35%,var(--surface)),var(--bg));padding:2rem;display:flex;align-items:flex-end;border:1px solid color-mix(in srgb,var(--primary) 40%,transparent)}
.side-item{display:flex;justify-content:space-between;gap:.8rem;padding:1rem 0;border-bottom:1px solid rgba(128,128,128,.18)}
.mini-thumb{width:56px;height:56px;border-radius:8px;background:color-mix(in srgb,var(--primary) 20%,transparent);display:flex;align-items:center;justify-content:center;font-weight:800;color:var(--primary);flex-shrink:0}
.price{font-size:1.3rem;font-weight:900;color:var(--primary);margin:.5rem 0}
.inp{width:100%;padding:.8rem;border-radius:8px;border:1px solid rgba(128,128,128,.3);background:var(--bg);color:var(--text);font-size:1rem;margin-top:.8rem}
.result{margin-top:1rem;padding:1rem;border-radius:8px;background:color-mix(in srgb,var(--primary) 15%,transparent);color:var(--primary);font-weight:800}
@media(max-width:860px){.mag-grid{grid-template-columns:1fr}.nav-links{display:none}.menu-btn{display:block}}`;

const fullHtml = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${tpl.name}</title><link rel="stylesheet" href="${fontLink}"><link rel="stylesheet" href="style.css"></head><body>${mainBody}<script>let c=0;function add(){c++;document.getElementById('cnt').innerText=c;}function calc(){const v=parseFloat(document.getElementById('inp').value)||0;document.getElementById('out').innerText='Output: '+(v*1.25).toLocaleString()+' (Verified)';}</script></body></html>`;
fs.writeFileSync(path.join(outDir,'style.css'),css);
fs.writeFileSync(path.join(outDir,'index.html'),fullHtml);
console.log('Generated distinct architecture for ' + tpl.id + ': ' + tpl.architecture);
