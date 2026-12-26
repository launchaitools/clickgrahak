# Tally फॉर्म आणि खाजगी Google Sheet सेटअप (मराठी मार्गदर्शिका)

ही मार्गदर्शिका ClickGrahak वेबसाईटसाठी **3-टप्प्यांचा Tally चौकशी फॉर्म** तयार करून तो तुमच्या नवीन खाजगी Google Sheet (`ClickGrahak Leads`) आणि ईमेल सूचनेशी जोडण्यासाठी आहे.

> **महत्वाची सूचना:** तुम्ही तुमचे खाते स्वतः तयार करा. कोणताही पासवर्ड किंवा गुप्त माहिती `config.js` किंवा कोडमध्ये कधीही टाकू नका.

---

## पायरी 1: Tally मध्ये नवीन फॉर्म तयार करा

1. [tally.so](https://tally.so) वर जाऊन तुमच्या स्वतःच्या ईमेलने लॉगिन / साइन अप करा.
2. **Create new form** वर क्लिक करा.
3. फॉर्मचे नाव ठेवा: `ClickGrahak — Free Demo चौकशी फॉर्म`
4. **Progress bar** चालू करा (जेणेकरून ग्राहकाला 3 टप्प्यांची प्रगती दिसेल).
5. फॉर्मच्या सुरुवातीला लहान ओळ लिहा:  
   `फक्त टप्पा 1 मधील मुख्य माहिती आवश्यक आहे. टप्पा 2 आणि 3 ऐच्छिक आहेत — ही माहिती नंतर WhatsApp वर पाठवली तरी चालेल.`

---

## पायरी 2: 3 टप्प्यांचे प्रश्न जोडा

लेबल्स **मराठीत** आणि गरजेनुसार कंसात इंग्रजी ठेवा.

### टप्पा 1 — मुख्य माहिती (सर्व आवश्यक / Required)

1. **तुमचं नाव (Your Name)** — Short answer — *Required*
2. **व्यवसायाचं नाव (Business Name)** — Short answer — *Required*
3. **व्यवसायाचा प्रकार (Business Type)** — Multiple choice / Dropdown — *Required*  
   पर्याय:
   - `Hospital / Clinic`
   - `Pharmacy / Medical`
   - `Dairy (डेअरी)`
   - `दुकान / Shop`
   - `इतर (Other)`
4. **WhatsApp मोबाईल नंबर (WhatsApp Mobile)** — Phone / Short answer — *Required*  
   - **Validation सेट करा:** फक्त **10 अंकी** मोबाईल नंबर (उदा. `9876543210`, regex `^[6-9][0-9]{9}$` किंवा किमान/कमाल लांबी 10 अंक).
5. **गाव / शहर (Village / City)** — Short answer — *Required*  
   *(संपूर्ण महाराष्ट्रातील कोणतेही गाव किंवा शहर चालू शकेल.)*
6. **जिल्हा (District)** — Short answer किंवा Dropdown (महाराष्ट्रातील सर्व जिल्हे / इतर) — *Required*
7. **पसंतीची भाषा (Preferred Language)** — Multiple choice — *Required*  
   पर्याय: `मराठी`, `हिंदी`, `English`
8. **संपर्कासाठी योग्य वेळ (Best Time to Contact)** — Multiple choice — *Required*  
   पर्याय: `सकाळी`, `दुपारी`, `संध्याकाळी`, `कधीही चालेल`

**टप्पा 1 मधील ऐच्छिक (Optional) प्रश्न:**
- **दुसरा मोबाईल नंबर (Alternate Mobile)** — Optional
- **ईमेल (Email)** — Optional
- **पिनकोड (Pincode)** — Optional

---

### Page Break जोडा → टप्पा 2 (ऐच्छिक / Optional)

शीर्षक लिहा: `टप्पा 2: व्यवसायाबद्दल अतिरिक्त माहिती (ऐच्छिक)`  
टीप लिहा: `ही माहिती नंतर WhatsApp वर पाठवली तरी चालेल.`

1. **कोणत्या सेवा हव्या आहेत? (Services Needed — अनेक निवडू शकता)** — Checkboxes — Optional  
   पर्याय:
   - `Website`
   - `Google वर नाव (SEO)`
   - `AI search (GEO)`
   - `WhatsApp order / enquiry`
   - `Appointment`
   - `Billing / App software`
   - `इतर`
2. **सध्या website आहे का? (Do you have a website?)** — Multiple choice — Optional (`होय`, `नाही`)
   - *Conditional:* जर `होय` निवडलं, तर प्रश्न दाखवा: **Website ची लिंक (Website Link)** — Link field — Optional
3. **Google वर नाव आहे का? (Listed on Google?)** — Multiple choice — Optional  
   पर्याय: `होय`, `नाही`, `माहीत नाही`
4. **मुख्य उद्देश काय आहे? (Main Goal)** — Multiple choice / Checkboxes — Optional  
   पर्याय: `जास्त call`, `appointment`, `order`, `दरपत्रक दाखवणे`, `इतर`

#### व्यवसायाच्या प्रकारानुसार Conditional Logic लावा:

Tally मध्ये **Logic / Conditional blocks** वापरून टप्पा 1 मधील `व्यवसायाचा प्रकार` नुसार खालील प्रश्न दाखवा (सर्व **Optional**):

- **जर `Hospital / Clinic` असेल तर:**
  - डॉक्टर संख्या व नावं-पदवी (Doctors count, names & degrees)
  - विभाग / सेवा (Departments / Services)
  - वेळा (OPD / Hospital timings)
  - Appointment हवं का? (`होय` / `नाही`)
  - दरपत्रक दाखवायचं का? (`होय` / `नाही`)
  - Emergency सेवा आहे का? (`होय` / `नाही`)

- **जर `Pharmacy / Medical` असेल तर:**
  - Home delivery आहे का? (`होय` / `नाही`)
  - Delivery परिसर (Delivery area)
  - वेळा (Store timings)
  - WhatsApp order / enquiry हवं का? (`होय` / `नाही`)
  - **कडक नियम:** या विभागात **कधीही prescription किंवा रुग्णाची खाजगी माहिती विचारू नका.** File upload सुद्धा prescription साठी वापरू नका अशी टीप लिहा.

- **जर `Dairy (डेअरी)` असेल तर:**
  - शेतकरी ग्राहक संख्या (Approx farmer count)
  - संकलन / बिलिंगची सध्याची पद्धत (Current collection / billing method)
  - App हवं का? (`होय` / `नाही` / `चर्चा करायची आहे`)

- **जर `दुकान / Shop` असेल तर:**
  - वस्तूंचे प्रकार (Product categories)
  - Online order / payment हवं का? (`होय` / `नाही`)
  - Delivery परिसर (Delivery area)

---

### Page Break जोडा → टप्पा 3 (ऐच्छिक + संमती)

शीर्षक लिहा: `टप्पा 3: डिझाइन आणि अतिरिक्त माहिती (ऐच्छिक)`  
टीप लिहा: `ही माहिती नंतर WhatsApp वर पाठवली तरी चालेल.`

1. **Logo / फोटो / दरपत्रक (File Upload)** — File upload — Optional  
   *(टीप: रुग्णाची माहिती किंवा prescription अपलोड करू नका.)*
2. **आवडते रंग (Preferred Colors)** — Short answer — Optional
3. **आवडलेली website लिंक (Reference Website Link)** — Link / Short answer — Optional
4. **अंदाजित budget (Budget)** — Multiple choice — Optional  
   पर्याय:
   - `ठरवलं नाही`
   - `₹5,000 पर्यंत`
   - `₹5,000-15,000`
   - `जास्त`
5. **काम कधी सुरू करायचं आहे? (When to Start)** — Multiple choice — Optional  
   पर्याय: `लगेच`, `या महिन्यात`, `फक्त माहिती हवी आहे`, `ठरवलं नाही`
6. **आणखी माहिती (Additional Notes)** — Long text — Optional
7. **आमच्याबद्दल कुठून कळलं? (How did you hear about us?)** — Multiple choice — Optional  
   पर्याय: `Google`, `WhatsApp`, `मित्र / ओळखीचे`, `सोशल मीडिया`, `इतर`
8. **संमती (Consent) — आवश्यक / Required:**  
   Checkbox ठेवा आणि वाक्य जसेच्या तसे लिहा:  
   `"ClickGrahak ने माझ्याशी call/WhatsApp वर संपर्क करावा यास मी संमती देतो."`

---

## पायरी 3: Hidden Fields जोडा

Tally फॉर्ममध्ये **Hidden Fields** ब्लॉक जोडून खालील 5 नावे तंतोतंत टाका (आपली वेबसाईट हे पॅरामीटर आपोआप पाठवते — `demo.html` मधून आलेल्या ग्राहकांसाठी `source` मध्ये `template:<template-id>` आपोआप जातं):

- `source`
- `utm_source`
- `utm_medium`
- `utm_campaign`
- `page`

---

## पायरी 4: Thank-You पेज सेट करा

फॉर्म सबमिट झाल्यावर दिसणारा संदेश:

```text
धन्यवाद! आम्ही लवकरच संपर्क करू.
```

खाली एक बटण / लिंक जोडा:
- मजकूर: `WhatsApp वर बोला`
- लिंक: `https://wa.me/918698615947`

*(टीप: "X तासांत कॉल करू" किंवा कोणताही ठराविक प्रतिसाद-वेळेचा दावा करू नका.)*

---

## पायरी 5: खाजगी Google Sheet जोडा (`ClickGrahak Leads`)

1. फॉर्म **Publish** करा.
2. Tally मधील **Integrations** टॅबमध्ये जा आणि **Google Sheets** वर **Connect** क्लिक करा.
3. तुमच्या Google खात्याने परवानगी द्या आणि नवीन शीट तयार करा:  
   नाव: **`ClickGrahak Leads`**
4. **अतिशय महत्वाचा सुरक्षा नियम:**  
   Google Sheet उघडा → **Share** बटणावर क्लिक करा → **General access** मध्ये **`Restricted` (खाजगी — फक्त मीच पाहू शकतो)** ठेवा.  
   > **सावधानता:** Google Sheet मध्ये जमा झालेल्या **uploaded file च्या links**, ज्याला ती शीट पाहता येते त्या कोणालाही उघडता येतात. म्हणून ही शीट कधीही `Anyone with the link` करू नका आणि इतरांना share करू नका.

### Tab 2: मॅन्युअल ट्रॅकर तयार करा

त्याच `ClickGrahak Leads` शीटमध्ये खाली **`+`** वर क्लिक करून दुसरा टॅब (उदा. `Tracker`) तयार करा आणि खालील कॉलम्स (headings) टाका:

1. `Status` *(उदा. New / Contacted / Demo Sent / Quoted / Confirmed / Closed)*
2. `Follow-up Date`
3. `Quotation`
4. `Advance`
5. `Notes`

*(गरज असल्यास पहिल्या कॉलममध्ये व्यवसाय नाव / फोन नंबर कॉपी करा किंवा फॉर्मच्या टॅबचा संदर्भ ठेवा. पहिल्या टॅबमध्ये Tally स्वतः नवीन ओळी जोडते, त्यामुळे त्याच्या हेडिंग्स बदलू नका.)*

---

## पायरी 6: ईमेल सूचना (Email Notification) चालू करा

1. Tally फॉर्मच्या **Settings** टॅबमध्ये जा.
2. **Email notifications → Self notifications** चालू करा.
3. तुमचा खाजगी ईमेल निवडा, जेणेकरून प्रत्येक नवीन चौकशी आल्यावर लगेच ईमेल सूचना येईल.

---

## पायरी 7: फॉर्मची लिंक `config.js` मध्ये पेस्ट करा

1. Tally मधील **Share** टॅबवरून फॉर्मची लिंक कॉपी करा. उदा.: `https://tally.so/r/ABC123`
2. वेबसाईटच्या मुख्य फोल्डरमधील `config.js` उघडा.
3. खालील ओळी अपडेट करा:

```js
TALLY_FORM_URL: "https://tally.so/r/ABC123",
TALLY_EMBED_ID: "ABC123",
```

4. फाइल सेव्ह करा. आता `index.html` मधील fallback कार्ड आपोआप लपून तुमचा 3-टप्प्यांचा Tally फॉर्म दिसेल!

---

## पायरी 8: एक चाचणी चौकशी (Test Enquiry) पाठवून खात्री करा

1. वेबसाईट ब्राउझरमध्ये उघडा (किंवा Tally ची थेट लिंक उघडा).
2. एका नमुना नावासह **टप्पा 1**, ऐच्छिक **टप्पा 2 / 3** आणि **संमती** भरून फॉर्म सबमिट करा.
3. खालील तीन गोष्टी नक्की तपासा:
   - [ ] Thank-you स्क्रीनवर `"धन्यवाद! आम्ही लवकरच संपर्क करू."` आणि WhatsApp बटण दिसले.
   - [ ] **`ClickGrahak Leads`** Google Sheet च्या पहिल्या टॅबमध्ये नवीन ओळ (row) आली.
   - [ ] तुमच्या ईमेल इनबॉक्समध्ये नवीन सबमिशनची सूचना (notification email) आली.
4. चाचणी पूर्ण झाल्यावर Google Sheet मधील ती टेस्ट ओळ काढून टाकू शकता.
