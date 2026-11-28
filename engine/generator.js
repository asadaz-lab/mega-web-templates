#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const FONTS_200 = [
  "Inter", "Plus Jakarta Sans", "DM Sans", "Outfit", "Space Grotesk", "Syne", "Manrope", "Sora", "Urbanist", "Poppins",
  "Montserrat", "Playfair Display", "Cormorant Garamond", "Fraunces", "Lora", "Merriweather", "Libre Baskerville", "Cinzel", "Prata", "Bodoni Moda",
  "JetBrains Mono", "Fira Code", "Space Mono", "IBM Plex Mono", "Roboto", "Open Sans", "Lato", "Nunito", "Work Sans", "Rubik",
  "Quicksand", "Mulish", "Barlow", "Josefin Sans", "Cabin", "Karla", "Arimo", "Titillium Web", "Bebas Neue", "Anton",
  "Oswald", "Fjalla One", "Righteous", "Alfa Slab One", "Archivo", "Archivo Black", "Epilogue", "Red Hat Display", "Be Vietnam Pro", "Lexend",
  "Instrument Sans", "Bricolage Grotesque", "Onest", "Albert Sans", "Figtree", "Geist", "Chivo", "Exo 2", "Kanit", "Prompt",
  "Rajdhani", "Teko", "Chakra Petch", "Orbitron", "Audiowide", "Press Start 2P", "Silkscreen", "VT323", "Inconsolata", "Source Code Pro",
  "Source Sans 3", "Source Serif 4", "PT Sans", "PT Serif", "Noto Sans", "Noto Serif", "Bitter", "Crimson Pro", "EB Garamond", "Spectral",
  "Cardo", "Vollkorn", "Alegreya", "Alegreya Sans", "Unna", "Yeseva One", "Abril Fatface", "Rozha One", "DM Serif Display", "DM Serif Text",
  "Rufina", "Marcellus", "Forum", "Tenor Sans", "Italiana", "Cormorant", "Gilda Display", "Cinzel Decorative", "Philosopher", "El Messiri",
  "Cairo", "Tajawal", "Almarai", "Amiri", "Readex Pro", "IBM Plex Sans Arabic", "Noto Kufi Arabic", "Changa", "Lateef", "Scheherazade New",
  "Pacifico", "Lobster", "Caveat", "Dancing Script", "Great Vibes", "Satisfy", "Sacramento", "Kaushan Script", "Permanent Marker", "Shadows Into Light",
  "Indie Flower", "Amatic SC", "Patrick Hand", "Architects Daughter", "Kalam", "Courgette", "Yellowtail", "Cookie", "Allura", "Alex Brush",
  "Comfortaa", "Varela Round", "Fredoka", "Baloo 2", "Nunito Sans", "M PLUS Rounded 1c", "Jost", "Sen", "Spartan", "Commissioner",
  "Public Sans", "Hanken Grotesk", "Schibsted Grotesk", "Golos Text", "Wix Madefor Display", "Rethink Sans", "Anuphan", "Familjen Grotesk", "Switzer", "General Sans",
  "Asap", "Maven Pro", "Signika", "Catamaran", "Hind", "Heebo", "Assistant", "Varela", "Alef", "Secular One",
  "Suez One", "Frank Ruhl Libre", "Miriam Libre", "Heebo", "Tinos", "Cousine", "Caladea", "Carlito", "Gelasius", "B612",
  "Overpass", "Overpass Mono", "Cantarell", "Oxygen", "Ubuntu", "Ubuntu Mono", "Didact Gothic", "Questrial", "Pathway Gothic One", "News Cycle",
  "Ropa Sans", "Sintony", "Armata", "Electrolize", "Michroma", "Syncopate", "Jura", "Play", "Quantico", "Saira",
  "Saira Condensed", "Encode Sans", "Encode Sans Condensed", "Zilla Slab", "Roboto Slab", "Crete Round", "Arvo", "Copse", "Coustard", "Bree Serif"
];

const PALETTES = {
  "obsidian-gold": { primary: "#D4AF37", bg: "#0B0D10", surface: "#14181F", text: "#F8FAFC" },
  "emerald-luxe": { primary: "#10B981", bg: "#FFFFFF", surface: "#F1F5F9", text: "#0F172A" },
  "royal-indigo": { primary: "#4F46E5", bg: "#FAFAFA", surface: "#EEF2FF", text: "#1E1B4B" },
  "crimson-editorial": { primary: "#E11D48", bg: "#FFFDF9", surface: "#FFF1F2", text: "#18181B" },
  "cyber-cyan": { primary: "#06B6D4", bg: "#090D16", surface: "#111827", text: "#E2E8F0" },
  "terracotta-warm": { primary: "#C2410C", bg: "#FAF7F2", surface: "#F3ECE1", text: "#292524" }
};

const TOOL_NICHES = [
  "AI Prompt Generator", "Image Compressor & WebP Converter", "SEO Meta Tag & Schema Generator",
  "JSON Formatter & Validator", "Password & Hash Security Generator", "Word & Character Counter Pro",
  "PDF Merge & Split UI Tool", "QR Code Studio Customizer", "CSS Gradient & Glassmorphism Maker",
  "YouTube Thumbnail & Tag Extractor", "BMI & Calorie Macro Calculator", "EMI & Loan Amortization Calculator",
  "Currency & Crypto Live Converter", "Markdown to HTML Live Editor", "Regex Tester & Debugger",
  "Color Contrast & Palette Extractor", "Favicon & App Icon Generator", "Lorem Ipsum & Dummy Data API",
  "Base64 Encoder / Decoder", "URL Slug & UTM Campaign Builder", "Invoice & Receipt Maker Pro",
  "Pomodoro Focus Timer & Task Board", "Typing Speed WPM Benchmark", "Age & Date Difference Calculator",
  "Unit Converter (Length/Weight/Temp)", "JWT Token Decoder", "SQL Query Formatter",
  "CSS Flexbox & Grid Playground", "SVG Path Optimizer", "Diff Checker (Text Compare)",
  "Case Converter (Camel/Snake/Title)", "Random Name & Business Brand Generator", "Hashtag & Social Bio Generator",
  "Robots.txt & Sitemap.xml Generator", "OpenGraph Social Previewer", "Cron Expression Generator",
  "HTTP Status Code Lookup", "IP & User-Agent Inspector", "Aspect Ratio & Pixel Calculator",
  "Stopwatch & Interval HIIT Timer", "Percentage & Discount Calculator", "GST / VAT Tax Calculator",
  "Profit Margin & ROAS Calculator", "Barcode Generator (EAN/UPC)", "Morse Code & Binary Translator",
  "Text to Speech Browser Reader", "Voice Recorder & Audio Trimmer UI", "Screen Resolution & DPI Tester",
  "Reading Time & Readability Scorer", "Privacy Policy & Terms Generator", "Bio Link Page Builder"
];

function buildCatalog() {
  const templates = [];
  const paletteKeys = Object.keys(PALETTES);

  const wpNiches = ["SaaS Startup", "Digital Agency", "Law Firm", "Medical Clinic", "Real Estate", "Architecture Studio", "Consulting", "FinTech", "Cybersecurity", "AI Automation"];
  for (let i = 1; i <= 100; i++) {
    const niche = wpNiches[(i - 1) % wpNiches.length];
    templates.push({
      id: `WP-${String(i).padStart(3, '0')}`,
      name: `${niche} Pro Edition #${i}`,
      category: "WordPress Website",
      tier: i <= 25 ? "Free" : "Pro",
      speedScore: "99/100",
      recommendedFont: FONTS_200[i % FONTS_200.length],
      palette: paletteKeys[i % paletteKeys.length],
      features: ["Gutenberg Ready", "Zero jQuery", "Schema SEO", "Core Web Vitals 99+"]
    });
  }

  const shopNiches = ["Fashion Boutique", "Electronics Store", "Organic Skincare", "Sneaker Drop", "Luxury Watches", "Home Decor", "Digital Downloads", "Fitness Supplements"];
  for (let i = 1; i <= 80; i++) {
    const niche = shopNiches[(i - 1) % shopNiches.length];
    templates.push({
      id: `SHOP-${String(i).padStart(3, '0')}`,
      name: `${niche} Commerce #${i}`,
      category: "Shopping / WooCommerce",
      tier: i <= 20 ? "Free" : "Pro",
      speedScore: "98/100",
      recommendedFont: FONTS_200[(i + 30) % FONTS_200.length],
      palette: paletteKeys[(i + 1) % paletteKeys.length],
      features: ["Instant Ajax Cart", "Conversion Checkout", "Product Quick-View", "Mobile Sticky Bar"]
    });
  }

  const blogNiches = ["Tech News Portal", "Minimalist Personal Blog", "Food & Recipe Magazine", "Travel Journal", "Finance & Crypto Blog", "Lifestyle Editorial"];
  for (let i = 1; i <= 75; i++) {
    const niche = blogNiches[(i - 1) % blogNiches.length];
    templates.push({
      id: `BLOG-${String(i).padStart(3, '0')}`,
      name: `${niche} Press #${i}`,
      category: "Blogging / Magazine",
      tier: i <= 20 ? "Free" : "Pro",
      speedScore: "100/100",
      recommendedFont: FONTS_200[(i + 60) % FONTS_200.length],
      palette: paletteKeys[(i + 2) % paletteKeys.length],
      features: ["AdSense Optimized", "Reading Progress Bar", "Table of Contents", "Dark/Light Mode"]
    });
  }

  TOOL_NICHES.forEach((toolName, idx) => {
    const num = idx + 1;
    templates.push({
      id: `TOOL-${String(num).padStart(3, '0')}`,
      name: `${toolName} (Single-Page App)`,
      category: "Tools Website",
      tier: num <= 15 ? "Free" : "Pro",
      speedScore: "100/100",
      recommendedFont: FONTS_200[(idx + 90) % FONTS_200.length],
      palette: paletteKeys[(idx + 3) % paletteKeys.length],
      features: ["100% Client-Side JS", "Zero Server Cost", "AdSense Slot Ready", "Instant Copy/Download"]
    });
  });

  const catalog = {
    meta: {
      totalTemplates: templates.length,
      totalFonts: FONTS_200.length,
      palettes: PALETTES
    },
    fonts: FONTS_200,
    templates
  };

  fs.mkdirSync(path.join(__dirname), { recursive: true });
  fs.writeFileSync(path.join(__dirname, 'catalog.json'), JSON.stringify(catalog, null, 2));
  console.log(`✅ Generated ${templates.length} templates & ${FONTS_200.length} fonts in engine/catalog.json`);
}

function generateSite(templateId, customFont, customPalette) {
  const catalogPath = path.join(__dirname, 'catalog.json');
  if (!fs.existsSync(catalogPath)) buildCatalog();
  const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));

  const tpl = catalog.templates.find(t => t.id.toLowerCase() === templateId.toLowerCase()) || catalog.templates[0];
  const font = customFont || tpl.recommendedFont;
  const palette = PALETTES[customPalette] || PALETTES[tpl.palette];
  const outDir = path.join(process.cwd(), `generated-${tpl.id.toLowerCase()}`);

  fs.mkdirSync(outDir, { recursive: true });

  const wpStyle = `/*
Theme Name: ${tpl.name}
Author: Mega Web Templates
Description: Ultra-fast ${tpl.category} theme built with ${font} font.
Version: 1.0.0
*/
:root {
  --primary: ${palette.primary};
  --bg: ${palette.bg};
  --surface: ${palette.surface};
  --text: ${palette.text};
  --font-main: '${font}', system-ui, -apple-system, sans-serif;
}
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: var(--font-main); background: var(--bg); color: var(--text); line-height: 1.6; }
.container { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
.btn-primary { background: var(--primary); color: #fff; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 600; display: inline-block; }
`;

  const wpFunctions = `<?php
function mega_web_enqueue_assets() {
    wp_enqueue_style('google-font', 'https://fonts.googleapis.com/css2?family=${encodeURIComponent(font)}:wght@400;600;700&display=swap', array(), null);
    wp_enqueue_style('main-style', get_stylesheet_uri(), array(), '1.0.0');
}
add_action('wp_enqueue_scripts', 'mega_web_enqueue_assets');
add_theme_support('title-tag');
add_theme_support('post-thumbnails');
add_theme_support('woocommerce');
?>`;

  const indexHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${tpl.name} — Ultra Fast Template</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=${encodeURIComponent(font)}:wght@400;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header class="container" style="padding: 24px 20px; display:flex; justify-content:space-between; align-items:center;">
    <strong>${tpl.name}</strong>
    <a href="#action" class="btn-primary">Get Started</a>
  </header>
  <main class="container" style="padding: 80px 20px; text-align:center;">
    <span style="color:var(--primary); font-weight:700; text-transform:uppercase; letter-spacing:1px;">${tpl.category} • Speed ${tpl.speedScore}</span>
    <h1 style="font-size: clamp(2.2rem, 5vw, 3.8rem); margin: 16px 0;">${tpl.name}</h1>
    <p style="max-width:600px; margin: 0 auto 32px; opacity:0.85;">Built with ${font} typography and zero-bloat architecture for instant loading.</p>
    <a href="#explore" class="btn-primary">Launch Live Experience</a>
  </main>
</body>
</html>`;

  fs.writeFileSync(path.join(outDir, 'style.css'), wpStyle);
  fs.writeFileSync(path.join(outDir, 'functions.php'), wpFunctions);
  fs.writeFileSync(path.join(outDir, 'index.html'), indexHtml);
  fs.writeFileSync(path.join(outDir, 'index.php'), indexHtml);

  console.log(`🚀 Installed ${tpl.id} (${tpl.name}) with font "${font}" into ./${path.basename(outDir)}`);
}

const args = process.argv.slice(2);
if (args.includes('--init-catalog')) {
  buildCatalog();
} else {
  const tplArg = (args.find(a => a.startsWith('--template=')) || '--template=WP-001').split('=')[1];
  const fontArg = (args.find(a => a.startsWith('--font=')) || '').split('=')[1];
  const palArg = (args.find(a => a.startsWith('--palette=')) || '').split('=')[1];
  generateSite(tplArg, fontArg, palArg);
}