# ClickGrahak Website

**एक Click, थेट ग्राहक.** (One click, direct customer.)  
Business Website • SEO • GEO • WhatsApp

English-first static multilingual portfolio, pricing, Template Demo Builder, blog (EN + MR), legal pages (EN + MR + HI), and enquiry website for hospitals, clinics, pharmacies, dairies and shops across Maharashtra.

## File Structure (English-First Static URLs)

- `/` (`index.html`), `/mr/index.html`, `/hi/index.html` — static homepage per language (EN default)
- `/demo.html`, `/mr/demo.html`, `/hi/demo.html` — Template Demo Builder (12 templates, browser-only photos, offline-capable)
- `/privacy.html`, `/terms.html`, `/refund.html`, `/disclaimer.html` (+ `/mr/` and `/hi/`) — legal pages in all 3 languages
- `/blog/` (`blog/index.html`, EN default) & `/blog/mr/` (`blog/mr/index.html`, MR) — live blog indexes
- `/blog/en/<slug>.html` & `/blog/<slug>.html` — bilingual blog articles (15 live at launch; 15 queued in `docs/blog-publish-queue.md`)
- `styles.css`, `demo.css`, `blog/blog.css` — mobile-first styles
- `config.js` — single place to edit phone, WhatsApp, email, Tally form URLs, prices and notes
- `translations.js`, `legal-data.js`, `demo-templates.js` — content sources for EN, MR, HI
- `app.js`, `demo.js`, `blog/blog.js` — language preference redirect on root only (crawler-safe), business preview switcher, FAQ, lazy Tally embed, demo builder, blog search/filter
- `assets/` — Click C SVG logo, favicons, app icons, OG image (`1200×630`), 8 portfolio graphics
- `sitemap.xml` (50 live URLs with `hreflang`), `llms.txt` (English-first), `robots.txt`
- `docs/tally-google-sheet-setup-marathi.md` — Tally + private Google Sheet setup guide
- `docs/blog-publish-queue.md` — future-dated blog publish schedule

## Local Preview

```powershell
py -m http.server 8000
```

Open `http://localhost:8000/` (EN), `http://localhost:8000/mr/` (MR), `http://localhost:8000/hi/` (HI), `http://localhost:8000/demo.html`, or `http://localhost:8000/blog/`.

## Configuration

Edit only [config.js](config.js):

- `DEFAULT_LANG` — `"en"`
- `PHONE_DISPLAY` / `PHONE_E164` / `WHATSAPP_NUMBER`
- `OWNER_EMAIL` / `UPDATE_EMAIL`
- `TALLY_FORMS` (`health`, `pharmacy`, `business`)
- `PACKAGES` (`starterCompliance`, `interactiveClinic`, `hospitalPro`, `pharmacyOrder`)
- `WHATSAPP_API` (`setupFee`, `packQty`, `packPrice` — utility/service messages only)
- `DELIVERY_NOTE` / `OWNER_NOTE` / `SOCIAL_LINKS`

Never store passwords, API keys or secrets in `config.js`.

## Key Principles

- Only the Free Demo Preview is free; no promise of a permanently free website.
- Simple WhatsApp button (`wa.me`) is free in all plans; WhatsApp API add-on is paid extra and for **utility / service** messages only.
- Domain cost is separate at actuals; government fees excluded; 50% advance / 50% after go-live.
- No ranking, traffic, or customer-count guarantees.
- Template Demo Builder photos stay strictly inside the visitor's browser and are never uploaded.
