(function () {
  "use strict";

  var cfg = window.CLICKGRAHAK_CONFIG || {};
  var dictAll = window.CLICKGRAHAK_I18N || {};

  var SUPPORTED_LANGS = ["en", "mr", "hi"];
  var DEFAULT_LANG = SUPPORTED_LANGS.indexOf(cfg.DEFAULT_LANG) !== -1 ? cfg.DEFAULT_LANG : "en";
  var STORAGE_KEY = "clickgrahak_lang";

  // Safe returning-visitor redirect ONLY on root / (never traps bots/crawlers!)
  (function handleRootRedirect() {
    var path = window.location.pathname || "/";
    if (path !== "/" && path !== "/index.html") return;
    var params = new URLSearchParams(window.location.search);
    if (params.get("lang") || params.get("stay") || params.get("form") || params.get("template") || params.get("source")) {
      var qLang = params.get("lang");
      if (qLang && SUPPORTED_LANGS.indexOf(qLang) !== -1) {
        try { window.localStorage.setItem(STORAGE_KEY, qLang); } catch (_) {}
      }
      return;
    }
    var ua = navigator.userAgent || "";
    if (/bot|crawl|spider|slurp|mediapartners|facebookexternalhit|bingpreview|duckduckbot|yandex|baiduspider/i.test(ua)) {
      return;
    }
    var saved = null;
    try { saved = window.localStorage.getItem(STORAGE_KEY); } catch (_) {}
    if (saved === "mr") {
      window.location.replace("/mr/" + window.location.hash);
    } else if (saved === "hi") {
      window.location.replace("/hi/" + window.location.hash);
    }
  })();

  var currentLang = detectInitialLang();
  var currentBiz = "hospital";
  var prefersReducedMotion = Boolean(
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  var canHoverFine = Boolean(
    window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches
  );

  function safeGetStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function safeSetStorage(key, val) {
    try {
      window.localStorage.setItem(key, val);
    } catch (_) {
      // Ignore storage restrictions
    }
  }

  function detectInitialLang() {
    // Prefer static page's declared <html lang="..."> so / = en, /mr/ = mr, /hi/ = hi always match!
    var docLang = String(document.documentElement.getAttribute("lang") || "").toLowerCase();
    if (SUPPORTED_LANGS.indexOf(docLang) !== -1) {
      return docLang;
    }
    var params = new URLSearchParams(window.location.search);
    var urlLang = params.get("lang");
    if (urlLang && SUPPORTED_LANGS.indexOf(urlLang) !== -1) {
      return urlLang;
    }
    return DEFAULT_LANG;
  }

  function getByPath(obj, path) {
    if (!obj || !path) return undefined;
    var parts = path.split(".");
    var cur = obj;
    for (var i = 0; i < parts.length; i++) {
      if (cur == null || !Object.prototype.hasOwnProperty.call(cur, parts[i])) {
        return undefined;
      }
      cur = cur[parts[i]];
    }
    return cur;
  }

  function getLangPack() {
    return dictAll[currentLang] || dictAll.mr || {};
  }

  function buildWhatsAppUrl(message) {
    var digits = String(cfg.WHATSAPP_NUMBER || "918698615947").replace(/\D/g, "");
    var encoded = encodeURIComponent(message || "");
    return "https://wa.me/" + digits + (encoded ? "?text=" + encoded : "");
  }

  function getCurrentWhatsAppMessage() {
    var pack = getLangPack();
    var biz = pack.businessTypes && pack.businessTypes[currentBiz];
    if (biz && biz.waMessage) return biz.waMessage;
    return "नमस्कार ClickGrahak, मला Free Demo Preview बद्दल माहिती हवी आहे.";
  }

  function applyConfigValues() {
    var brandName = cfg.BRAND_NAME || "ClickGrahak";
    var phoneDisplay = cfg.PHONE_DISPLAY || "+91 8698615947";
    var phoneE164 = cfg.PHONE_E164 || "+918698615947";

    document.querySelectorAll('[data-config="brandName"]').forEach(function (el) {
      el.textContent = brandName;
    });

    document.querySelectorAll('[data-config="phoneDisplay"]').forEach(function (el) {
      el.textContent = phoneDisplay;
    });

    document.querySelectorAll("[data-tel-link]").forEach(function (el) {
      el.setAttribute("href", "tel:" + phoneE164);
    });

    var projUrls = cfg.PROJECT_URLS || {};
    document.querySelectorAll("[data-project-url]").forEach(function (el) {
      var key = el.getAttribute("data-project-url");
      if (projUrls[key]) {
        el.setAttribute("href", projUrls[key]);
      }
    });

    // Hydrate editable package prices from config.js
    var pkgs = cfg.PACKAGES || {};
    document.querySelectorAll("[data-pkg-price]").forEach(function (el) {
      var key = el.getAttribute("data-pkg-price");
      if (pkgs[key] && pkgs[key].price) {
        el.textContent = pkgs[key].price;
      }
    });

    // Hydrate WhatsApp API prices from config.js (utility/service messages ONLY)
    var waApi = cfg.WHATSAPP_API || {};
    document.querySelectorAll("[data-wa-api]").forEach(function (el) {
      var key = el.getAttribute("data-wa-api");
      if (waApi[key]) {
        el.textContent = waApi[key];
      }
    });

    // Central OWNER_EMAIL & UPDATE_EMAIL (from config.js)
    var ownerEmail = String(cfg.OWNER_EMAIL || "kunal@clickgrahak.in").trim();
    var updateEmail = String(cfg.UPDATE_EMAIL || "updates@clickgrahak.in").trim() || ownerEmail;

    var emailRow = document.getElementById("footer-email-row");
    var emailLink = document.getElementById("footer-email-link");
    if (emailRow && emailLink && ownerEmail) {
      emailLink.textContent = ownerEmail;
      emailLink.setAttribute("href", "mailto:" + ownerEmail);
      emailRow.hidden = false;
    }

    var ownerLabel =
      currentLang === "en" ? "Email: " : currentLang === "hi" ? "ईमेल: " : "ईमेल: ";
    var updateLabel =
      currentLang === "en"
        ? "Website update requests (email only): "
        : currentLang === "hi"
          ? "वेबसाइट अपडेट अनुरोध (सिर्फ़ ईमेल): "
          : "Website बदलाच्या विनंत्या (फक्त ईमेल): ";

    document.querySelectorAll("[data-owner-email]").forEach(function (el) {
      el.textContent = "";
      el.appendChild(document.createTextNode(ownerLabel));
      var a = document.createElement("a");
      a.href = "mailto:" + ownerEmail;
      a.textContent = ownerEmail;
      a.style.textDecoration = "underline";
      el.appendChild(a);
    });

    document.querySelectorAll("[data-update-email]").forEach(function (el) {
      el.textContent = "";
      el.appendChild(document.createTextNode(updateLabel));
      var a = document.createElement("a");
      a.href = "mailto:" + updateEmail;
      a.textContent = updateEmail;
      a.style.textDecoration = "underline";
      el.appendChild(a);
    });

    document.querySelectorAll("[data-update-email-inline]").forEach(function (el) {
      el.textContent = updateEmail;
      if (el.tagName === "A") {
        el.setAttribute("href", "mailto:" + updateEmail);
      }
    });

    // Optional social links
    var socialBox = document.getElementById("social-links");
    if (socialBox && cfg.SOCIAL_LINKS) {
      socialBox.textContent = "";
      var labels = {
        instagram: "Instagram",
        facebook: "Facebook",
        youtube: "YouTube",
        linkedin: "LinkedIn"
      };
      var count = 0;
      Object.keys(labels).forEach(function (key) {
        var url = cfg.SOCIAL_LINKS[key];
        if (url && /^https?:\/\//i.test(String(url).trim())) {
          var a = document.createElement("a");
          a.className = "social-pill";
          a.href = String(url).trim();
          a.target = "_blank";
          a.rel = "noopener";
          a.textContent = labels[key];
          socialBox.appendChild(a);
          count += 1;
        }
      });
      socialBox.hidden = count === 0;
    }

    // Dynamic year
    var yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  function updateWhatsAppLinks() {
    var url = buildWhatsAppUrl(getCurrentWhatsAppMessage());
    document.querySelectorAll("[data-wa-link]").forEach(function (el) {
      el.setAttribute("href", url);
    });

    var waApiBtn = document.getElementById("wa-api-cta-btn");
    if (waApiBtn) {
      var msg =
        currentLang === "en"
          ? "Hello ClickGrahak, I would like details about the WhatsApp API utility/service add-on (Setup ₹4,999 + 1,000 messages ₹299 prepaid)."
          : currentLang === "hi"
            ? "नमस्कार ClickGrahak, मुझे WhatsApp API utility/service add-on (Setup ₹4,999 + 1,000 messages ₹299 prepaid) के बारे में जानकारी चाहिए।"
            : "नमस्कार ClickGrahak, मला WhatsApp API utility/service add-on (Setup ₹4,999 + 1,000 संदेश ₹299 prepaid) बद्दल माहिती हवी आहे.";
      waApiBtn.setAttribute("href", buildWhatsAppUrl(msg));
    }
  }

  function updateSelectedTemplateNotice() {
    var pill = document.getElementById("selected-template-pill");
    if (!pill) return;
    var params = new URLSearchParams(window.location.search);
    var src = params.get("source") || "";
    if (src.indexOf("demo:") === 0 || src.indexOf("template:") === 0) {
      var name = src.split(":").slice(1).join(":").replace(/[-_]+/g, " ").trim();
      if (name) {
        var prefix =
          currentLang === "en"
            ? "Selected template from Demo Builder: "
            : currentLang === "hi"
              ? "Demo Builder से चुना गया template: "
              : "Demo Builder मधून निवडलेलं template: ";
        pill.textContent = prefix + name;
        pill.hidden = false;
        return;
      }
    }
    pill.hidden = true;
  }

  function updateEditableNotes() {
    var pack = getLangPack();
    var ownerBanner = document.getElementById("owner-banner");
    if (ownerBanner) {
      var noteObj = cfg.OWNER_NOTE || {};
      var noteText = (noteObj[currentLang] || noteObj.mr || "").trim();
      if (noteText) {
        ownerBanner.textContent = noteText;
        ownerBanner.hidden = false;
      } else {
        ownerBanner.hidden = true;
      }
    }

    var processNote = document.getElementById("process-note");
    if (processNote) {
      var delObj = cfg.DELIVERY_NOTE || {};
      var delText = (delObj[currentLang] || delObj.mr || "").trim();
      processNote.textContent = delText || (pack.process && pack.process.honestNote) || "";
    }
  }

  function renderBusinessPreview() {
    var panel = document.getElementById("biz-preview-panel");
    if (!panel) return;
    var pack = getLangPack();
    var biz = pack.businessTypes && pack.businessTypes[currentBiz];
    if (!biz) return;

    document.querySelectorAll(".biz-tab").forEach(function (tab) {
      var isSelected = tab.getAttribute("data-biz") === currentBiz;
      tab.setAttribute("aria-selected", isSelected ? "true" : "false");
      tab.setAttribute("tabindex", isSelected ? "0" : "-1");
      if (isSelected) {
        panel.setAttribute("aria-labelledby", tab.id);
      }
    });

    var elBadge = document.getElementById("mock-badge");
    var elName = document.getElementById("mock-name");
    var elSub = document.getElementById("mock-sub");
    var elRows = document.getElementById("mock-rows");
    var elCall = document.getElementById("mock-btn-call");
    var elWa = document.getElementById("mock-btn-wa");
    var elFooter = document.getElementById("mock-footer");
    var elBenefits = document.getElementById("biz-benefits");

    if (elBadge) elBadge.textContent = biz.mockBadge || "";
    if (elName) elName.textContent = biz.mockName || "";
    if (elSub) elSub.textContent = biz.mockSub || "";
    if (elCall) elCall.textContent = biz.mockBtnCall || "";
    if (elWa) elWa.textContent = biz.mockBtnWa || "";
    if (elFooter) elFooter.textContent = biz.mockFooter || "";

    if (elRows) {
      elRows.textContent = "";
      (biz.mockRows || []).forEach(function (row) {
        var rowDiv = document.createElement("div");
        rowDiv.className = "phone-row";
        var lbl = document.createElement("span");
        lbl.className = "phone-row-label";
        lbl.textContent = row.label;
        var val = document.createElement("span");
        val.className = "phone-row-val";
        val.textContent = row.value;
        rowDiv.appendChild(lbl);
        rowDiv.appendChild(val);
        elRows.appendChild(rowDiv);
      });
    }

    if (elBenefits) {
      elBenefits.textContent = "";
      (biz.benefits || []).forEach(function (line) {
        var li = document.createElement("li");
        var dot = document.createElement("span");
        dot.className = "check-dot";
        dot.setAttribute("aria-hidden", "true");
        dot.textContent = "✓";
        var span = document.createElement("span");
        span.textContent = line;
        li.appendChild(dot);
        li.appendChild(span);
        elBenefits.appendChild(li);
      });
    }

    updateWhatsAppLinks();
  }

  function applyTranslations() {
    var pack = getLangPack();
    var pageType = document.body.getAttribute("data-page") || "home";

    document.documentElement.setAttribute("lang", currentLang);

    if (pack.meta) {
      if (pageType === "home") {
        document.title = pack.meta.homeTitle || document.title;
        setMetaDesc(pack.meta.homeDesc);
      }
    }
    if (window.CLICKGRAHAK_LEGAL && window.CLICKGRAHAK_LEGAL[pageType]) {
      var ldata = window.CLICKGRAHAK_LEGAL[pageType][currentLang] || window.CLICKGRAHAK_LEGAL[pageType].mr;
      if (ldata) {
        document.title = ldata.pageTitle || document.title;
        setMetaDesc(ldata.pageDesc);
        renderLegalPage(ldata);
      }
    }

    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      var isCurrent = btn.getAttribute("data-lang-btn") === currentLang;
      btn.setAttribute("aria-pressed", isCurrent ? "true" : "false");
    });

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var val = getByPath(pack, key);
      if (typeof val === "string") {
        el.textContent = val;
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      var val = getByPath(pack, key);
      if (typeof val === "string") {
        el.setAttribute("aria-label", val);
      }
    });

    // Portfolio cards text & image alt text
    var workItems = (pack.work && pack.work.items) || [];
    document.querySelectorAll("[data-work-name]").forEach(function (el) {
      var idx = Number(el.getAttribute("data-work-name"));
      if (workItems[idx]) el.textContent = workItems[idx].name;
    });
    document.querySelectorAll("[data-work-desc]").forEach(function (el) {
      var idx = Number(el.getAttribute("data-work-desc"));
      if (workItems[idx]) el.textContent = workItems[idx].desc;
    });
    document.querySelectorAll("[data-work-alt]").forEach(function (el) {
      var idx = Number(el.getAttribute("data-work-alt"));
      if (workItems[idx] && workItems[idx].alt) {
        el.setAttribute("alt", workItems[idx].alt);
      }
    });

    if (pack.work) {
      document.querySelectorAll("[data-star-aria]").forEach(function (el) {
        var score = el.getAttribute("data-star-aria");
        var label =
          currentLang === "en"
            ? score + " out of 5 stars"
            : currentLang === "hi"
              ? "5 में से " + score + " स्टार"
              : "5 पैकी " + score + " तारे";
        el.setAttribute("aria-label", label);
      });
    }

    var tallyIframe = document.getElementById("tally-iframe");
    if (tallyIframe && pack.enquiry && pack.enquiry.tallyTitle) {
      tallyIframe.setAttribute("title", pack.enquiry.tallyTitle);
    }

    // Re-apply config prices after translation pass so config.js always wins
    applyConfigValues();
    updateEditableNotes();
    updateSelectedTemplateNotice();
    renderBusinessPreview();
    updateWhatsAppLinks();
  }

  function renderLegalPage(ldata) {
    var root = document.getElementById("legal-sections");
    if (!root || !ldata) return;
    var elBack = document.getElementById("legal-back");
    var elEye = document.getElementById("legal-eyebrow");
    var elHead = document.getElementById("legal-heading");
    var elUpd = document.getElementById("legal-updated");
    var elNotLawyer = document.getElementById("legal-not-lawyer");
    if (elBack && ldata.backHome) elBack.textContent = ldata.backHome;
    if (elEye && ldata.eyebrow) elEye.textContent = ldata.eyebrow;
    if (elHead && ldata.heading) elHead.textContent = ldata.heading;
    if (elUpd && ldata.updated) elUpd.textContent = ldata.updated;
    if (elNotLawyer && ldata.notLawyer) elNotLawyer.textContent = ldata.notLawyer;

    root.textContent = "";
    if (ldata.draftNotice) {
      var dn = document.createElement("div");
      dn.className = "privacy-warning";
      dn.textContent = ldata.draftNotice;
      root.appendChild(dn);
    }

    (ldata.sections || []).forEach(function (sec) {
      var card = document.createElement("article");
      card.className = "privacy-section-card";
      var h2 = document.createElement("h2");
      h2.textContent = sec.title;
      card.appendChild(h2);
      if (sec.body) {
        var p = document.createElement("p");
        p.textContent = sec.body;
        card.appendChild(p);
      }
      if (sec.bullets && sec.bullets.length) {
        var ul = document.createElement("ul");
        ul.style.margin = "8px 0 10px";
        ul.style.paddingLeft = "22px";
        sec.bullets.forEach(function (b) {
          var li = document.createElement("li");
          li.style.marginBottom = "6px";
          li.textContent = b;
          ul.appendChild(li);
        });
        card.appendChild(ul);
      }
      if (sec.note) {
        var note = document.createElement("div");
        note.className = "privacy-warning";
        note.textContent = sec.note;
        card.appendChild(note);
      }
      if (sec.showEmail) {
        var ep = document.createElement("p");
        ep.style.margin = "8px 0 0";
        ep.style.fontWeight = "700";
        ep.setAttribute("data-owner-email", "");
        card.appendChild(ep);
      }
      if (sec.showUpdateEmail) {
        var up = document.createElement("p");
        up.style.margin = "8px 0 0";
        up.style.fontWeight = "700";
        up.setAttribute("data-update-email", "");
        card.appendChild(up);
      }
      root.appendChild(card);
    });

    // Contact CTA buttons row
    var act = document.createElement("div");
    act.className = "enquiry-actions";
    var wa = document.createElement("a");
    wa.href = buildWhatsAppUrl(getCurrentWhatsAppMessage());
    wa.className = "btn btn-wa";
    wa.target = "_blank";
    wa.rel = "noopener";
    wa.setAttribute("data-wa-link", "");
    wa.textContent = (ldata.waBtn || "WhatsApp");
    var call = document.createElement("a");
    call.href = "tel:" + (cfg.PHONE_E164 || "+918698615947");
    call.className = "btn btn-dark";
    call.setAttribute("data-tel-link", "");
    call.textContent = (ldata.callBtn || "+91 8698615947");
    act.appendChild(wa);
    act.appendChild(call);
    root.appendChild(act);
  }

  function setMetaDesc(text) {
    if (!text) return;
    var tag = document.querySelector('meta[name="description"]');
    if (tag) tag.setAttribute("content", text);
  }

  function setupLanguageSwitcher() {
    // Real SEO language URL links: save visitor preference when clicking
    document.querySelectorAll("[data-lang-link]").forEach(function (link) {
      link.addEventListener("click", function () {
        var next = link.getAttribute("data-lang-link");
        if (SUPPORTED_LANGS.indexOf(next) !== -1) {
          safeSetStorage(STORAGE_KEY, next);
        }
      });
    });

    // Fallback button switcher if present
    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next = btn.getAttribute("data-lang-btn");
        if (SUPPORTED_LANGS.indexOf(next) !== -1 && next !== currentLang) {
          currentLang = next;
          safeSetStorage(STORAGE_KEY, currentLang);
          applyTranslations();
        }
      });
    });
  }

  function setupBusinessTabs() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll(".biz-tab"));
    if (!tabs.length) return;

    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () {
        currentBiz = tab.getAttribute("data-biz") || "hospital";
        renderBusinessPreview();
      });

      tab.addEventListener("keydown", function (ev) {
        var targetIndex = index;
        if (ev.key === "ArrowRight") {
          targetIndex = (index + 1) % tabs.length;
        } else if (ev.key === "ArrowLeft") {
          targetIndex = (index - 1 + tabs.length) % tabs.length;
        } else if (ev.key === "Home") {
          targetIndex = 0;
        } else if (ev.key === "End") {
          targetIndex = tabs.length - 1;
        } else {
          return;
        }
        ev.preventDefault();
        tabs[targetIndex].focus();
        currentBiz = tabs[targetIndex].getAttribute("data-biz") || "hospital";
        renderBusinessPreview();
      });
    });
  }

  function setupFaqAccordion() {
    var triggers = document.querySelectorAll(".faq-trigger");
    triggers.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var expanded = btn.getAttribute("aria-expanded") === "true";
        var panelId = btn.getAttribute("aria-controls");
        var panel = panelId ? document.getElementById(panelId) : null;
        var item = btn.closest(".faq-item");

        btn.setAttribute("aria-expanded", expanded ? "false" : "true");
        if (panel) panel.hidden = expanded;
        if (item) item.classList.toggle("is-open", !expanded);
      });
    });
  }

  function setupMobileMenu() {
    var toggle = document.getElementById("menu-toggle");
    var menu = document.getElementById("mobile-menu");
    if (!toggle || !menu) return;

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      var pack = getLangPack();
      var lbl = open
        ? (pack.nav && pack.nav.menuClose) || "मेनू बंद करा"
        : (pack.nav && pack.nav.menuOpen) || "मेनू उघडा";
      toggle.setAttribute("aria-label", lbl);
      menu.hidden = !open;
      menu.classList.toggle("is-open", open);
    }

    toggle.addEventListener("click", function () {
      var isOpen = toggle.getAttribute("aria-expanded") === "true";
      setOpen(!isOpen);
    });

    menu.addEventListener("click", function (ev) {
      if (ev.target === menu) setOpen(false);
    });

    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  function setupCopyPhone() {
    var btn = document.getElementById("copy-phone-btn");
    var feedback = document.getElementById("copy-feedback");
    if (!btn || !feedback) return;

    btn.addEventListener("click", function () {
      var phone = cfg.PHONE_DISPLAY || "+91 8698615947";
      var pack = getLangPack();
      var okMsg = (pack.enquiry && pack.enquiry.copied) || "नंबर कॉपी झाला!";
      var failMsg = ((pack.enquiry && pack.enquiry.copyFailed) || "Copy: ") + phone;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(phone).then(
          function () {
            feedback.textContent = okMsg;
          },
          function () {
            feedback.textContent = failMsg;
          }
        );
      } else {
        feedback.textContent = failMsg;
      }
    });
  }

  function extractTallyIdFromUrl(rawUrl) {
    var s = String(rawUrl || "").trim();
    if (!s) return "";
    var match = s.match(/tally\.so\/(?:r|embed)\/([A-Za-z0-9]+)/i);
    return match ? match[1] : "";
  }

  function inferFormTypeFromTemplate(templateName) {
    var t = String(templateName || "").toLowerCase();
    if (!t) return "health";
    if (
      t.indexOf("pharmacy") !== -1 ||
      t.indexOf("medical") !== -1
    ) {
      return "pharmacy";
    }
    if (
      t.indexOf("hospital") !== -1 ||
      t.indexOf("clinic") !== -1 ||
      t.indexOf("dental") !== -1 ||
      t.indexOf("sonography") !== -1
    ) {
      return "health";
    }
    return "business";
  }

  function getTallyFormsMap() {
    var forms = cfg.TALLY_FORMS || {};
    return {
      health: String(forms.health || "https://tally.so/r/gb4oqP").trim(),
      pharmacy: String(forms.pharmacy || "https://tally.so/r/jexVMa").trim(),
      business: String(forms.business || "https://tally.so/r/rDEZlN").trim()
    };
  }

  function setupTallyEmbed() {
    var wrap = document.getElementById("tally-embed-container");
    var promptBox = document.getElementById("tally-prompt-box");
    var fallback = document.getElementById("enquiry-fallback");
    var iframe = document.getElementById("tally-iframe");
    var extLink = document.getElementById("tally-external-link");
    var tabs = Array.prototype.slice.call(document.querySelectorAll(".tally-tab"));
    if (!wrap || !iframe) return;

    var ALLOWED_PLANS = {
      "starter compliance": { label: "Starter Compliance", form: "health" },
      "interactive clinic": { label: "Interactive Clinic", form: "health" },
      "hospital pro": { label: "Hospital Pro", form: "health" },
      "pharmacy order": { label: "Pharmacy Order", form: "pharmacy" },
      "free demo": { label: "Free Demo", form: "business" }
    };

    function resolveAllowedPlan(raw) {
      var key = String(raw || "").trim().replace(/\s+/g, " ").toLowerCase();
      return Object.prototype.hasOwnProperty.call(ALLOWED_PLANS, key) ? ALLOWED_PLANS[key] : null;
    }

    var formsMap = getTallyFormsMap();
    var search = new URLSearchParams(window.location.search);
    var urlForm = String(search.get("form") || "").toLowerCase();
    var urlTemplate = search.get("template") || "";
    var planMeta = resolveAllowedPlan(search.get("plan") || "");
    var urlSource = search.get("source") || "";
    var rawTplFromSource = "";
    if (urlSource.indexOf("template:") === 0 || urlSource.indexOf("demo:") === 0) {
      rawTplFromSource = urlSource.split(":").slice(1).join(":");
    }
    var templateParam = urlTemplate || rawTplFromSource;
    var selectedPlan = planMeta ? planMeta.label : "";

    var initialType = "";
    if (urlForm && Object.prototype.hasOwnProperty.call(formsMap, urlForm)) {
      initialType = urlForm;
    } else if (planMeta) {
      initialType = planMeta.form;
    } else if (templateParam) {
      initialType = inferFormTypeFromTemplate(templateParam);
    }

    function updateSelectedPlanPill(planName) {
      var pill = document.getElementById("selected-template-pill");
      if (!pill || !planName) return;
      var prefix =
        currentLang === "en"
          ? "Selected plan: "
          : currentLang === "hi"
            ? "चुना गया plan: "
            : "निवडलेला plan: ";
      pill.textContent = prefix + planName;
      pill.hidden = false;
    }

    function loadForm(type, planOverride) {
      if (!Object.prototype.hasOwnProperty.call(formsMap, type)) type = "health";
      if (typeof planOverride === "string") {
        var validOverride = resolveAllowedPlan(planOverride);
        if (validOverride) selectedPlan = validOverride.label;
      }

      tabs.forEach(function (tab) {
        var selected = tab.getAttribute("data-form-type") === type;
        tab.setAttribute("aria-selected", selected ? "true" : "false");
        tab.setAttribute("tabindex", selected ? "0" : "-1");
        if (selected) wrap.setAttribute("aria-labelledby", tab.id);
      });

      var shareUrl = formsMap[type];
      var formId = extractTallyIdFromUrl(shareUrl);
      if (!formId) {
        wrap.hidden = true;
        if (promptBox) promptBox.hidden = true;
        if (fallback) fallback.hidden = false;
        return;
      }

      var embedParams = new URLSearchParams();
      embedParams.set("alignLeft", "1");
      embedParams.set("hideTitle", "1");
      embedParams.set("transparentBackground", "1");
      embedParams.set("dynamicHeight", "1");

      // Forward hidden attribution fields into Tally: business_type, plan, lang, source, page, template (+ UTMs)
      var sourceVal = urlSource || (selectedPlan ? "plan:" + selectedPlan : (templateParam ? "template:" + templateParam : "website"));
      embedParams.set("source", sourceVal);
      embedParams.set("business_type", type);
      embedParams.set("lang", currentLang);
      embedParams.set("page", window.location.pathname || "/");
      if (selectedPlan) embedParams.set("plan", selectedPlan);
      if (templateParam) embedParams.set("template", templateParam);
      if (search.get("utm_source")) embedParams.set("utm_source", search.get("utm_source"));
      if (search.get("utm_medium")) embedParams.set("utm_medium", search.get("utm_medium"));
      if (search.get("utm_campaign")) embedParams.set("utm_campaign", search.get("utm_campaign"));

      iframe.setAttribute("scrolling", "no");
      iframe.src = "https://tally.so/embed/" + encodeURIComponent(formId) + "?" + embedParams.toString();
      iframe.style.height = (Number(cfg.TALLY_EMBED_HEIGHT) || 920) + "px";
      if (extLink) extLink.href = shareUrl;

      if (selectedPlan) updateSelectedPlanPill(selectedPlan);
      if (promptBox) promptBox.hidden = true;
      wrap.hidden = false;
      // Always keep Call/WhatsApp fallback visible below the form
      if (fallback) fallback.hidden = false;
    }

    // Listen for Tally dynamic height postMessage events to prevent nested scrollbars
    window.addEventListener("message", function (ev) {
      if (!ev || !ev.data) return;
      var payload = ev.data;
      if (typeof payload === "string") {
        try {
          payload = JSON.parse(payload);
        } catch (_) {
          return;
        }
      }
      if (!payload || typeof payload !== "object") return;
      var h = 0;
      if (payload.event === "Tally.FormHeight" && payload.payload && Number(payload.payload.height)) {
        h = Number(payload.payload.height);
      } else if (payload.type === "tally-height" && Number(payload.height)) {
        h = Number(payload.height);
      } else if (payload.payload && Number(payload.payload.formHeight)) {
        h = Number(payload.payload.formHeight);
      }
      if (h > 200 && h < 5000) {
        iframe.style.height = Math.ceil(h + 24) + "px";
      }
    });

    // Plan buttons in Packages section preselect whitelisted plan + matching business type form!
    document.querySelectorAll("[data-select-plan]").forEach(function (btn) {
      btn.addEventListener("click", function (ev) {
        var meta = resolveAllowedPlan(btn.getAttribute("data-select-plan") || "");
        var formType = (meta && meta.form) || btn.getAttribute("data-select-form") || "health";
        if (meta) {
          ev.preventDefault();
          loadForm(formType, meta.label);
          var section = document.getElementById("enquiry");
          if (section) {
            section.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
          }
        }
      });
    });

    tabs.forEach(function (tab, idx) {
      tab.addEventListener("click", function () {
        loadForm(tab.getAttribute("data-form-type") || "health");
      });
      tab.addEventListener("keydown", function (ev) {
        var next = idx;
        if (ev.key === "ArrowRight") next = (idx + 1) % tabs.length;
        else if (ev.key === "ArrowLeft") next = (idx - 1 + tabs.length) % tabs.length;
        else if (ev.key === "Home") next = 0;
        else if (ev.key === "End") next = tabs.length - 1;
        else return;
        ev.preventDefault();
        tabs[next].focus();
        loadForm(tabs[next].getAttribute("data-form-type") || "health");
      });
    });

    // Only auto-load Tally iframe when coming from a specific template/form/plan URL param;
    // otherwise wait until the visitor chooses one of the 3 crawlable business-type buttons.
    if (initialType) {
      loadForm(initialType, selectedPlan);
    } else if (selectedPlan) {
      updateSelectedPlanPill(selectedPlan);
      loadForm("health", selectedPlan);
    } else {
      tabs.forEach(function (tab) {
        tab.setAttribute("aria-selected", "false");
        tab.setAttribute("tabindex", "0");
      });
      wrap.hidden = true;
      if (promptBox) promptBox.hidden = false;
      if (fallback) fallback.hidden = false;
    }
  }

  /* ---- Vanilla Motion System (lightweight, prefers-reduced-motion aware) ---- */
  function setupScrollReveals() {
    var nodes = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
    if (!nodes.length) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      nodes.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    nodes.forEach(function (el) {
      io.observe(el);
    });
  }

  function setupCountUpStats() {
    var counters = Array.prototype.slice.call(document.querySelectorAll("[data-count-target]"));
    if (!counters.length) return;

    function animateCounter(el) {
      if (el.dataset.counted === "1") return;
      el.dataset.counted = "1";
      var raw = String(el.getAttribute("data-count-target") || "").trim();
      var match = raw.match(/^(\d+)(.*)$/);
      if (!match || prefersReducedMotion) {
        el.textContent = raw;
        return;
      }
      var target = parseInt(match[1], 10);
      var suffix = match[2] || "";
      if (!Number.isFinite(target) || target <= 0) {
        el.textContent = raw;
        return;
      }
      var start = performance.now();
      var duration = 380;
      function frame(now) {
        var progress = Math.min(1, (now - start) / duration);
        var eased = 1 - Math.pow(1 - progress, 3);
        var val = Math.round(target * eased);
        el.textContent = String(progress < 1 ? val : target) + suffix;
        if (progress < 1) {
          window.requestAnimationFrame(frame);
        } else {
          el.textContent = raw;
        }
      }
      window.requestAnimationFrame(frame);
    }

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      counters.forEach(function (el) { el.textContent = el.getAttribute("data-count-target") || el.textContent; });
      return;
    }

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    counters.forEach(function (el) {
      io.observe(el);
    });
  }

  function setupSpotlightCards() {
    if (!canHoverFine || prefersReducedMotion) return;
    document.querySelectorAll(".spotlight-card").forEach(function (card) {
      card.addEventListener("pointermove", function (ev) {
        var rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", (ev.clientX - rect.left).toFixed(1) + "px");
        card.style.setProperty("--my", (ev.clientY - rect.top).toFixed(1) + "px");
      });
    });
  }

  function setupMagneticButtons() {
    if (!canHoverFine || prefersReducedMotion) return;
    document.querySelectorAll(".btn-magnetic").forEach(function (btn) {
      btn.addEventListener("pointermove", function (ev) {
        var rect = btn.getBoundingClientRect();
        var dx = ((ev.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)) * 5;
        var dy = ((ev.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)) * 4;
        btn.style.transform = "translate3d(" + dx.toFixed(1) + "px, " + dy.toFixed(1) + "px, 0)";
      });
      btn.addEventListener("pointerleave", function () {
        btn.style.transform = "";
      });
    });
  }

  function setupHeroParallax() {
    if (prefersReducedMotion) return;
    var targets = Array.prototype.slice.call(document.querySelectorAll("[data-parallax]"));
    if (!targets.length) return;
    var ticking = false;

    function update() {
      var y = window.scrollY || 0;
      if (y < 900) {
        targets.forEach(function (el) {
          var speed = Number(el.getAttribute("data-parallax")) || 0.05;
          var shift = Math.min(28, y * speed);
          el.style.transform = "translate3d(0, " + shift.toFixed(1) + "px, 0)";
        });
      }
      ticking = false;
    }

    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
  }

  // Initialize everything
  applyTranslations();
  setupLanguageSwitcher();
  setupBusinessTabs();
  setupFaqAccordion();
  setupMobileMenu();
  setupCopyPhone();
  setupTallyEmbed();
  setupScrollReveals();
  setupCountUpStats();
  setupSpotlightCards();
  setupMagneticButtons();
  setupHeroParallax();
})();
