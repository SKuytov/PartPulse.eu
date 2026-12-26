# PartPulse.eu Makeover V2 — Brand Signature & Executive Conversion Kit

## 1. New Brand Signature Options
- **Primary (Recommended):** `PartPulse — Zero-Blindspot Factory Control.`
- **Sub-signature:** `Every part. Every minute. On your own server.`
- **Executive Hero Headline:** `Stop losing hours searching for spare parts and chasing orders.`

## 2. Recommended Enterprise Pricing Ladder (Excl. VAT, Unlimited Users)
- **PartPulse V3** (Spares, Digital Twin, 3D Viewer & Downtime): **€3,900 / site / year**
- **PartPulse Orders** (Requests, RFQs, Approvals, Split Deliveries & External Repairs): **€3,200 / site / year**
- **Factory Suite (V3 + Orders — Recommended):** **€5,900 / site / year** *(saves €1,200/year)*
- **Turnkey Onboarding Pack (One-Time):** **€2,000 fixed** *(server install, initial CSV catalogue import & 1-day training)*
- **Founding Partner Offer (First 5–10 Plants):** **25% locked-in discount** in exchange for a case study/testimonial.

## 3. How to Activate Makeover V2 in `index.html` and `bg/index.html`
1. Add `<link rel="stylesheet" href="./assets/css/makeover-v2.css">` right after `style.css` in `<head>`.
2. Add `<script src="./assets/js/roi-calculator.js" defer></script>` before `</body>`.
3. Add the **Watch 90s Film** button (`data-open-film`) in the hero actions and include the `[data-film-modal]` video dialog pointing to `./assets/media/partpulse-launch.webm` / `.mp4` (`-bg` on `/bg/`).
4. Insert the **Role-Based Executive Strip** (`.role-strip`), **Interactive ROI Payback Calculator** (`[data-roi-calc]`, anchored to the €5,900 Factory Suite), and **3-Tier Pricing Grid** (`.pricing-v2-grid`).
5. Update `llms.txt` and JSON-LD `Offer` schema to reflect the new pricing ladder.
