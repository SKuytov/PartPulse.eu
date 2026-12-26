# PartPulse.eu Makeover V2 — Brand Signature & Executive Conversion Kit

## 1. New Brand Signature Options
- **Primary (Recommended):** `PartPulse — Zero-Blindspot Factory Control.`
- **Sub-signature:** `Every part. Every minute. On your own server.`
- **Executive Hero Headline:** `Stop losing hours searching for spare parts and chasing orders.`

## 2. How to Activate Makeover V2 in `index.html` and `bg/index.html`
1. Add `<link rel="stylesheet" href="./assets/css/makeover-v2.css">` right after `style.css` in `<head>`.
2. Add `<script src="./assets/js/roi-calculator.js" defer></script>` before `</body>`.
3. Add the **Watch 90s Film** button (`data-open-film`) in the hero actions and include the `[data-film-modal]` video dialog pointing to `./assets/media/partpulse-launch.webm` / `.mp4` (`-bg` on `/bg/`).
4. Insert the **Role-Based Executive Strip** (`.role-strip`), **Interactive ROI Payback Calculator** (`[data-roi-calc]`), and **3-Tier Pricing Grid** (`.pricing-v2-grid`: V3 2,400 EUR, Orders 2,400 EUR, Factory Suite 3,900 EUR).
5. Replace repeated screenshots in `#family` with `v3-tv.png` and `orders-split.png` so every scroll reveals a new screen.
