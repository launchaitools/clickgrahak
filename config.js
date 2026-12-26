/**
 * ClickGrahak — Central Site Configuration
 *
 * Owner: Edit only this file to update phone number, WhatsApp number,
 * Tally enquiry form links, package prices, WhatsApp API add-on prices,
 * social links, or editable notes.
 * Do NOT add passwords, API keys, or any private secrets here.
 */
window.CLICKGRAHAK_CONFIG = {
  // Brand identity
  BRAND_NAME: "ClickGrahak",
  DOMAIN: "clickgrahak.in",
  SITE_URL: "https://clickgrahak.in",
  DEFAULT_LANG: "en", // "en" | "mr" | "hi" (English-first root /)

  // Contact details
  PHONE_DISPLAY: "+91 8698615947",
  PHONE_E164: "+918698615947",
  WHATSAPP_NUMBER: "918698615947", // digits only, with country code
  OWNER_EMAIL: "kunal.palve10@gmail.com", // Primary contact & grievance email
  UPDATE_EMAIL: "", // Optional dedicated email for website update requests (if empty, OWNER_EMAIL is used)

  // Location & service area (Maharashtra-wide online delivery)
  BASE_LOCATION: "Bhokardan, Jalna, Maharashtra",
  AREA_SERVED: "Maharashtra",

  // Real Tally Enquiry Forms (selected by visitor business type)
  TALLY_FORMS: {
    health: "https://tally.so/r/gb4oqP",
    pharmacy: "https://tally.so/r/jexVMa",
    business: "https://tally.so/r/rDEZlN"
  },
  TALLY_EMBED_HEIGHT: 760,

  // Editable package pricing (INR) — 4 paid packages (+ Free Demo ₹0)
  PACKAGES: {
    starterCompliance: { price: "₹9,999", care: "₹3,999" },
    interactiveClinic: { price: "₹19,999", care: "₹5,999" },
    hospitalPro: { price: "₹34,999", care: "₹9,999" },
    pharmacyOrder: { price: "₹12,999", care: "₹4,999" }
  },

  // Editable WhatsApp API Add-On pricing (utility/service messages ONLY)
  WHATSAPP_API: {
    setupFee: "₹4,999",
    packQty: "1,000",
    packPrice: "₹299",
    validityMonths: "12"
  },

  // Optional editable notes (leave empty "" to keep default honest copy without fixed-day promises)
  DELIVERY_NOTE: {
    mr: "",
    hi: "",
    en: ""
  },
  OWNER_NOTE: {
    mr: "",
    hi: "",
    en: ""
  },

  // Social links (leave empty "" to hide each icon/link until your account is ready)
  SOCIAL_LINKS: {
    instagram: "",
    facebook: "",
    youtube: "",
    linkedin: ""
  },

  // Real portfolio URLs (keep exact; live sites open in a new tab with rel="noopener")
  PROJECT_URLS: {
    krishibilling: "https://krishibilling.com",
    aibusinesstool: "https://aibusinesstool.com",
    launchaitools: "https://launchaitools.io",
    savemake: "https://savemake.app",
    bubblesheet: "https://bubblesheetgenerator.com",
    omrsheet: "https://omrsheettool.com/en/"
  }
};
