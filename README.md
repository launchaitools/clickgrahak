# ClickGrahak Website

**एक Click, थेट ग्राहक.**  
Business Website • SEO • GEO • WhatsApp

संपूर्ण महाराष्ट्रातील हॉस्पिटल, क्लिनिक, फार्मसी, डेअरी आणि दुकानांसाठी मराठी-प्रथम portfolio, pricing, Template Demo Builder आणि चौकशी (lead generation) वेबसाईट.

## फाइल रचना

- `index.html` — मुख्य लँडिंग पेज (मराठी-प्रथम, संपूर्ण मराठी / हिंदी / इंग्रजी भाषा बदल, दर, WhatsApp API add-on, 8 प्रकल्प, motion effects)
- `demo.html` — Template Demo Builder (12 तयार templates, filter, live preview, mobile/desktop toggle, फक्त browser मध्ये राहणारे फोटो)
- `demo.css` — Demo Builder आणि 12 templates साठी स्टाईलशीट
- `demo-templates.js` — 12 templates चे layout, रंग, sample डेटा आणि तिन्ही भाषेतील UI मजकूर
- `demo.js` — Demo Builder लॉजिक (offline-capable, FileReader local photo preview, WhatsApp prefilled CTA)
- `privacy.html` — गोपनीयता धोरण (तिन्ही भाषांमध्ये)
- `styles.css` — मोबाईल-फर्स्ट स्टाईलशीट (aurora, marquee, spotlight cards, reveal, prefers-reduced-motion)
- `config.js` — मालकासाठी एकच संपादन फाइल (फोन, WhatsApp, Tally फॉर्म लिंक/ID, पॅकेज दर, WhatsApp API दर, सोशल लिंक)
- `translations.js` — मराठी (`mr`), हिंदी (`hi`) आणि इंग्रजी (`en`) मजकूर
- `app.js` — भाषा बदल, व्यवसाय प्रकार निवडक, FAQ accordion, Tally embed, आणि हलके vanilla motion effects
- `assets/` — लोगो, favicon, OG इमेज आणि 8 project कार्डसाठी preview ग्राफिक्स
- `robots.txt` — सर्च इंजिनसाठी crawl सूचना
- `sitemap.xml` — `https://clickgrahak.in/`, `demo.html` आणि `privacy.html` नकाशा
- `llms.txt` — AI सर्चसाठी संक्षिप्त आणि प्रामाणिक माहिती
- `docs/tally-google-sheet-setup-marathi.md` — Tally फॉर्म आणि खाजगी Google Sheet जोडणीची पायरी-दर-पायरी मराठी मार्गदर्शिका

## स्थानिक चाचणी (Local Preview)

Windows वर टर्मिनलमध्ये या फोल्डरमधून खालील कमांड चालवा:

```powershell
py -m http.server 8000
```

नंतर ब्राउझरमध्ये उघडा:
- मुख्य पेज: `http://localhost:8000`
- Template Demo Builder: `http://localhost:8000/demo.html`

## मालकासाठी संपादन (Config)

फ़क्त [config.js](config.js) मध्ये बदल करा:

- `PHONE_DISPLAY` / `PHONE_E164` / `WHATSAPP_NUMBER` — संपर्क क्रमांक
- `TALLY_FORMS` — तीन प्रकारांसाठी प्रत्यक्ष Tally फॉर्म लिंक्स (`health`, `pharmacy`, `business`)
- `PACKAGES` — पॅकेज दर (Starter Compliance, Interactive Clinic, Hospital Pro, Pharmacy Order)
- `WHATSAPP_API` — WhatsApp API utility add-on दर (`setupFee`, `packQty`, `packPrice`)
- `DELIVERY_NOTE` / `OWNER_NOTE` — ऐच्छिक टिपा
- `SOCIAL_LINKS` — सोशल खाती तयार झाल्यावर त्यांच्या लिंक्स

कोणतेही पासवर्ड, API keys किंवा गुप्त माहिती `config.js` मध्ये ठेवू नका.

## चौकशी फॉर्म आणि Demo Builder जोडणी

- `demo.html` मधील `चौकशी फॉर्मकडे जा` बटण `index.html?source=template:<template-id>#enquiry` या लिंकवर पाठवते.
- Tally फॉर्म जोडल्यावर हे `source` मूल्य आपोआप hidden field मध्ये पाठवले जाते.
- सेटअप मार्गदर्शिका: [docs/tally-google-sheet-setup-marathi.md](docs/tally-google-sheet-setup-marathi.md)

## महत्वाची तत्त्वे

- फक्त Free Demo नमुना मोफत आहे; कायमस्वरूपी मोफत वेबसाईटचे आश्वासन नाही.
- साधं WhatsApp button (`wa.me`) सर्व plans मध्ये मोफत आहे; WhatsApp API add-on वेगळं paid शुल्क असून फक्त **utility / service** संदेशांसाठी आहे.
- Domain खर्च प्रत्यक्ष व वेगळा; शासकीय शुल्क समाविष्ट नाही; 50% advance / 50% live झाल्यावर.
- Google किंवा AI सर्चमधील ठराविक ranking किंवा ग्राहकसंख्येची हमी नाही.
- Template Demo Builder मधील फोटो फक्त अभ्यागताच्या browser मध्ये राहतात — कोणत्याही सर्व्हरवर पाठवले जात नाहीत.
