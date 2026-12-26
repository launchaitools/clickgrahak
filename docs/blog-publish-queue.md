# Blog Publish Queue (भविष्यातील प्रकाशित होणारे ब्लॉग)

- **Launch Date (`LIVE_AS_OF`):** `2026-12-26` (पहिल्या 15 ब्लॉगचे मराठी व इंग्रजी दोन्ही आवृत्त्या `blog/index.html`, `sitemap.xml` आणि `llms.txt` मध्ये लाईव्ह आहेत.)
- **नियम:** खालील 15 ब्लॉग (क्र. 16 ते 30) `blog/<slug>.html` आणि `blog/en/<slug>.html` येथे पूर्ण तयार ठेवले आहेत, परंतु त्यांच्या तारखेपूर्वी ते `blog/index.html`, `sitemap.xml` आणि `llms.txt` मध्ये समाविष्ट केलेले नाहीत.
- **दररोज 5 ब्लॉग (27, 28, 29 डिसेंबर 2026):** ज्या दिवशी नवीन बॅच लाईव्ह करायची असेल, त्या दिवशी `build_bilingual_blogs.py` मधील `--as-of YYYY-MM-DD` (किंवा `DEFAULT_LIVE_AS_OF`) बदलून पुन्हा चालवा आणि deploy करा — त्यामुळे त्या तारखेपर्यंतचे सर्व मराठी व इंग्रजी ब्लॉग आपोआप `blog/index.html`, `sitemap.xml`, आणि `llms.txt` मध्ये जोडले जातील.

## 2026-12-27 (27 डिसेंबर 2026 / 27 Dec 2026) — 5 ब्लॉग (MR + EN = 10 पाने)

| क्र. | श्रेणी | मराठी शीर्षक व फाइल | English Title & File | शब्दसंख्या (MR / EN) |
| ---: | :--- | :--- | :--- | :---: |
| 16 | Pharmacy | Pharmacy website बनवायला किती खर्च?<br>`blog/pharmacy-website-cost.html` | How Much Does a Pharmacy Website Cost?<br>`blog/en/pharmacy-website-cost.html` | 806 / 880 |
| 17 | Dairy-Shop | Dairy संकलन व बिलिंग app चे फायदे<br>`blog/dairy-collection-billing-app.html` | Benefits of a Dairy Collection and Billing App<br>`blog/en/dairy-collection-billing-app.html` | 859 / 902 |
| 18 | Dairy-Shop | शेतकऱ्याला दूधाचा हिशेब mobile वर कसा दिसेल?<br>`blog/farmer-milk-account-mobile.html` | How Will Farmers See Their Milk Account on Mobile?<br>`blog/en/farmer-milk-account-mobile.html` | 814 / 948 |
| 19 | Dairy-Shop | Krishi Seva दुकानासाठी billing software<br>`blog/krishi-seva-billing-software.html` | Billing Software for a Krishi Seva Shop<br>`blog/en/krishi-seva-billing-software.html` | 800 / 888 |
| 20 | Dairy-Shop | छोट्या दुकानाची website: खरंच उपयोग आहे का?<br>`blog/small-shop-website-benefits.html` | A Small Shop Website: Is It Really Useful?<br>`blog/en/small-shop-website-benefits.html` | 805 / 888 |

## 2026-12-28 (28 डिसेंबर 2026 / 28 Dec 2026) — 5 ब्लॉग (MR + EN = 10 पाने)

| क्र. | श्रेणी | मराठी शीर्षक व फाइल | English Title & File | शब्दसंख्या (MR / EN) |
| ---: | :--- | :--- | :--- | :---: |
| 21 | Dairy-Shop | दुकानासाठी online order व WhatsApp<br>`blog/shop-online-order-whatsapp.html` | Online Orders and WhatsApp for Your Shop<br>`blog/en/shop-online-order-whatsapp.html` | 801 / 934 |
| 22 | SEO-GEO | Google Maps वर व्यवसायाचं नाव कसं आणावं?<br>`blog/google-maps-business-listing.html` | How to List Your Business on Google Maps?<br>`blog/en/google-maps-business-listing.html` | 808 / 924 |
| 23 | SEO-GEO | “जवळचं hospital” शोधल्यावर तुमचं नाव का दिसत नाही?<br>`blog/near-me-search-visibility.html` | Why Doesn't Your Name Show Up for “Hospital Near Me” Searches?<br>`blog/en/near-me-search-visibility.html` | 810 / 890 |
| 24 | SEO-GEO | Local SEO म्हणजे काय? सोप्या भाषेत<br>`blog/local-seo-marathi-guide.html` | What Is Local SEO? Explained Simply<br>`blog/en/local-seo-marathi-guide.html` | 800 / 873 |
| 25 | SEO-GEO | Google वर चांगले reviews कसे मिळवावे?<br>`blog/google-reviews-local-business.html` | How to Get Genuine Google Reviews?<br>`blog/en/google-reviews-local-business.html` | 806 / 876 |

## 2026-12-29 (29 डिसेंबर 2026 / 29 Dec 2026) — 5 ब्लॉग (MR + EN = 10 पाने)

| क्र. | श्रेणी | मराठी शीर्षक व फाइल | English Title & File | शब्दसंख्या (MR / EN) |
| ---: | :--- | :--- | :--- | :---: |
| 26 | SEO-GEO | GEO म्हणजे काय? ChatGPT मध्ये व्यवसाय कसा दिसेल?<br>`blog/geo-ai-search-business.html` | What Is GEO? How Can Your Business Show Up in ChatGPT?<br>`blog/en/geo-ai-search-business.html` | 810 / 932 |
| 27 | SEO-GEO | SEO, AEO, GEO मधला फरक<br>`blog/seo-aeo-geo-difference.html` | Difference Between SEO, AEO, and GEO<br>`blog/en/seo-aeo-geo-difference.html` | 837 / 936 |
| 28 | SEO-GEO | AI search साठी website कशी तयार करावी?<br>`blog/ai-search-ready-website.html` | How to Make Your Website Ready for AI Search<br>`blog/en/ai-search-ready-website.html` | 804 / 884 |
| 29 | WhatsApp | WhatsApp API म्हणजे काय? Appointment reminder कसं जातं?<br>`blog/whatsapp-api-appointment-reminder.html` | What Is WhatsApp API? How Are Appointment Reminders Sent?<br>`blog/en/whatsapp-api-appointment-reminder.html` | 823 / 894 |
| 30 | SEO-GEO | Website बनवताना 7 चुका टाळा<br>`blog/website-mistakes-local-business.html` | 7 Mistakes to Avoid When Building a Website<br>`blog/en/website-mistakes-local-business.html` | 820 / 941 |

