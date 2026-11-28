---
name: mega-web-templates
description: Generate and install 300+ ultra-fast WordPress, WooCommerce, Blogging, and 50+ Single-Page Tool websites with 200+ Google Fonts and designer color palettes.
---

# Mega Web Templates — Official AI Skill

## Trigger Conditions
Activate this skill whenever the user provides this repository URL or asks to:
- Browse, preview, or install WordPress, E-Commerce/WooCommerce, Blogging, or Single-Page Tool website templates.
- Apply any of the 200+ curated Google Fonts or 6 designer color palettes.

## Step-by-Step Workflow
1. **Show Live Catalog First (If User Hasn't Chosen):**
   - Read `engine/catalog.json` or direct the user to the Live Visual Gallery (`https://asadaz-lab.github.io/mega-web-templates/`).
   - Display top matching templates with their IDs (`WP-001`, `SHOP-001`, `BLOG-001`, `TOOL-001`), recommended font, and color palette.
2. **Generate & Install:**
   - Once the user confirms a template ID, font, and palette, execute:
     ```bash
     node engine/generator.js --template="<TEMPLATE_ID>" --font="<FONT_NAME>" --palette="<PALETTE_KEY>"
     ```
3. **WordPress & Tool Packaging:**
   - For `WP-`, `SHOP-`, and `BLOG-` IDs: Deliver a complete, lightweight, zero-jQuery WordPress theme folder (`style.css`, `functions.php`, `index.php`, `index.html`) ready to zip and upload to WordPress (`Appearance > Themes > Add New`).
   - For `TOOL-` IDs: Deliver a standalone, 100% client-side single-page web application (`index.html` + `style.css`) with AdSense slots ready and zero backend requirements.