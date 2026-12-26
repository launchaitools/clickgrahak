(function () {
  "use strict";

  var cfg = window.CLICKGRAHAK_CONFIG || {};
  var demoData = window.CLICKGRAHAK_DEMO_DATA || {};
  var templates = demoData.templates || [];
  var filters = demoData.filters || [];
  var themes = demoData.themes || [];
  var uiAll = demoData.ui || {};

  var SUPPORTED_LANGS = ["mr", "hi", "en"];
  var STORAGE_KEY = "clickgrahak_lang";
  var MAX_GALLERY = 6;

  var currentLang = detectLang();
  var activeFilter = "all";
  var activeTemplateId = templates.length ? templates[0].id : "";
  var previewMode = "mobile"; // "mobile" | "desktop"

  // Track user-edited identity fields so switching templates loads the new template's
  // sample services/timings/about/owner while keeping business name, town & phone user typed.
  var KEEP_KEYS = ["businessName", "town", "mobile", "whatsapp"];
  var dirtyFields = { businessName: false, town: false, mobile: false, whatsapp: false };

  var LAYOUT_LABELS = {
    "classic": "Classic layout",
    "split-hero": "Split hero",
    "card-stack": "Card stack",
    "bright-center": "Centered grid",
    "sidebar-info": "Sidebar info",
    "action-first": "Order-first",
    "ledger-grid": "Ledger grid",
    "banner-tiles": "Banner tiles",
    "clean-market": "Clean list",
    "editorial": "Editorial split",
    "academic": "Batch grid",
    "menu-dark": "Dark menu"
  };

  var initialSample = (templates[0] && templates[0].sample) || {};
  var state = {
    businessName: initialSample.businessName || "",
    owner: initialSample.owner || "",
    mobile: initialSample.mobile || "",
    whatsapp: initialSample.whatsapp || "",
    address: initialSample.address || "",
    town: initialSample.town || "",
    timings: initialSample.timings || "",
    about: initialSample.about || "",
    services: cloneServices(initialSample.services || []),
    primary: (templates[0] && templates[0].primary) || "#0B3B36",
    accent: (templates[0] && templates[0].accent) || "#B8460A",
    customThemePicked: false,
    logoDataUrl: "",
    gallery: [] // array of object URLs or data URLs (local browser ONLY!)
  };

  function applyTemplateSample(tpl, forceAll) {
    if (!tpl || !tpl.sample) return;
    var s = tpl.sample;
    if (forceAll || !dirtyFields.businessName) state.businessName = s.businessName || "";
    if (forceAll || !dirtyFields.town) state.town = s.town || "";
    if (forceAll || !dirtyFields.mobile) state.mobile = s.mobile || "";
    if (forceAll || !dirtyFields.whatsapp) state.whatsapp = s.whatsapp || "";
    state.owner = s.owner || "";
    state.address = s.address || "";
    state.timings = s.timings || "";
    state.about = s.about || "";
    state.services = cloneServices(s.services || []);
    if (forceAll) {
      dirtyFields.businessName = false;
      dirtyFields.town = false;
      dirtyFields.mobile = false;
      dirtyFields.whatsapp = false;
      state.customThemePicked = false;
    }
    if (forceAll || !state.customThemePicked) {
      state.primary = tpl.primary;
      state.accent = tpl.accent;
    }
  }

  function cloneServices(list) {
    return list.map(function (s) {
      return { name: String(s.name || ""), rate: String(s.rate || "") };
    });
  }

  function detectLang() {
    var docLang = String(document.documentElement.getAttribute("lang") || "").toLowerCase();
    if (SUPPORTED_LANGS.indexOf(docLang) !== -1) return docLang;
    var params = new URLSearchParams(window.location.search);
    var q = params.get("lang");
    if (q && SUPPORTED_LANGS.indexOf(q) !== -1) return q;
    return cfg.DEFAULT_LANG && SUPPORTED_LANGS.indexOf(cfg.DEFAULT_LANG) !== -1 ? cfg.DEFAULT_LANG : "en";
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {
      // Ignore storage restrictions
    }
  }

  function getUi() {
    return uiAll[currentLang] || uiAll.mr || {};
  }

  function getActiveTemplate() {
    for (var i = 0; i < templates.length; i++) {
      if (templates[i].id === activeTemplateId) return templates[i];
    }
    return templates[0];
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === "string") node.textContent = text;
    return node;
  }

  function showToast(message) {
    var box = document.getElementById("demo-toast");
    if (!box) return;
    box.textContent = message;
    box.hidden = false;
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(function () {
      box.hidden = true;
    }, 3200);
  }

  function renderFilters() {
    var bar = document.getElementById("template-filters");
    if (!bar) return;
    bar.textContent = "";
    filters.forEach(function (f) {
      var btn = el("button", "filter-btn", f.label[currentLang] || f.label.mr);
      btn.type = "button";
      btn.setAttribute("aria-pressed", activeFilter === f.id ? "true" : "false");
      btn.setAttribute("data-filter", f.id);
      btn.addEventListener("click", function () {
        activeFilter = f.id;
        renderFilters();
        renderTemplateGallery();
      });
      bar.appendChild(btn);
    });
  }

  function renderTemplateGallery() {
    var grid = document.getElementById("template-grid");
    if (!grid) return;
    var ui = getUi();
    grid.textContent = "";

    var visible = templates.filter(function (tpl) {
      return activeFilter === "all" || tpl.category === activeFilter;
    });

    visible.forEach(function (tpl) {
      var btn = el("button", "tpl-card" + (tpl.dark ? " is-dark" : ""));
      btn.type = "button";
      btn.setAttribute("data-template-id", tpl.id);
      btn.setAttribute("aria-pressed", tpl.id === activeTemplateId ? "true" : "false");

      var thumb = el("div", "tpl-thumb");
      thumb.style.setProperty("--t-primary", tpl.primary);
      thumb.style.setProperty("--t-accent", tpl.accent);
      thumb.style.setProperty("--t-bg", tpl.bg);
      thumb.style.setProperty("--t-surface", tpl.surface);
      thumb.style.setProperty("--t-ink", tpl.ink || "#132B28");

      var bar = el("div", "tpl-thumb-bar");
      bar.appendChild(el("span", "tpl-thumb-dot"));
      bar.appendChild(el("span", "tpl-thumb-chip"));
      thumb.appendChild(bar);

      var activeTag = el("span", "tpl-active-tag", ui.activeLabel || "Active");
      thumb.appendChild(activeTag);

      var body = el("div", "tpl-thumb-body layout-" + (tpl.thumbLayout || "stack"));
      var heroCard = el("div", "tpl-thumb-hero");
      heroCard.appendChild(el("span", "tpl-thumb-line"));
      heroCard.appendChild(el("span", "tpl-thumb-line sm"));
      heroCard.appendChild(el("span", "tpl-thumb-btn"));
      body.appendChild(heroCard);

      if (tpl.thumbLayout === "split" || tpl.thumbLayout === "grid") {
        body.appendChild(el("div", "tpl-thumb-block"));
      }
      thumb.appendChild(body);

      var meta = el("div", "tpl-meta");
      var metaRow = el("div", "tpl-meta-row");
      metaRow.appendChild(el("span", "tpl-name", tpl.name));
      var swatches = el("span", "tpl-swatch-pair");
      swatches.setAttribute("aria-hidden", "true");
      var d1 = el("span", "tpl-swatch-dot");
      d1.style.background = tpl.primary;
      var d2 = el("span", "tpl-swatch-dot");
      d2.style.background = tpl.accent;
      swatches.appendChild(d1);
      swatches.appendChild(d2);
      metaRow.appendChild(swatches);
      meta.appendChild(metaRow);
      meta.appendChild(el("span", "tpl-layout-tag", LAYOUT_LABELS[tpl.layout] || "Clean layout"));

      btn.appendChild(thumb);
      btn.appendChild(meta);

      btn.addEventListener("click", function () {
        activeTemplateId = tpl.id;
        // Auto-load this template's sample content, keeping typed business name / town / phone / WA
        applyTemplateSample(tpl, false);
        syncFormFromState();
        renderTemplateGallery();
        renderPreview();
        updateWantLinks();
      });

      grid.appendChild(btn);
    });
  }

  function renderThemeSwatches() {
    var box = document.getElementById("theme-swatches");
    if (!box) return;
    box.textContent = "";
    themes.forEach(function (th) {
      var btn = el("button", "swatch-btn");
      btn.type = "button";
      btn.setAttribute("aria-label", th.name);
      btn.setAttribute("title", th.name);
      btn.style.background = "linear-gradient(135deg, " + th.primary + " 55%, " + th.accent + " 55%)";
      btn.setAttribute("aria-pressed", state.primary.toLowerCase() === th.primary.toLowerCase() ? "true" : "false");
      btn.addEventListener("click", function () {
        state.primary = th.primary;
        state.accent = th.accent;
        state.customThemePicked = true;
        syncColorControls();
        renderPreview();
      });
      box.appendChild(btn);
    });

    var custom = document.createElement("input");
    custom.type = "color";
    custom.id = "custom-primary-color";
    custom.className = "color-input-native";
    custom.value = state.primary;
    custom.setAttribute("aria-label", "Custom color");
    custom.addEventListener("input", function () {
      state.primary = custom.value;
      state.customThemePicked = true;
      renderThemeSwatches();
      renderPreview();
    });
    box.appendChild(custom);
  }

  function syncColorControls() {
    renderThemeSwatches();
  }

  function syncFormFromState() {
    var map = {
      "f-biz-name": "businessName",
      "f-owner": "owner",
      "f-mobile": "mobile",
      "f-wa": "whatsapp",
      "f-address": "address",
      "f-town": "town",
      "f-timings": "timings",
      "f-about": "about"
    };
    Object.keys(map).forEach(function (id) {
      var node = document.getElementById(id);
      if (node) node.value = state[map[id]] || "";
    });
    renderServiceRows();
    syncColorControls();
  }

  function renderServiceRows() {
    var wrap = document.getElementById("service-rows");
    if (!wrap) return;
    var ui = getUi();
    wrap.textContent = "";

    state.services.forEach(function (row, idx) {
      var rowEl = el("div", "service-edit-row");

      var nameInp = document.createElement("input");
      nameInp.type = "text";
      nameInp.className = "form-input";
      nameInp.value = row.name;
      nameInp.placeholder = ui.svcNamePh || "सेवा";
      nameInp.setAttribute("aria-label", (ui.svcNamePh || "Service") + " " + (idx + 1));
      nameInp.addEventListener("input", function () {
        state.services[idx].name = nameInp.value;
        renderPreview();
      });

      var rateInp = document.createElement("input");
      rateInp.type = "text";
      rateInp.className = "form-input";
      rateInp.value = row.rate;
      rateInp.placeholder = ui.svcRatePh || "दर";
      rateInp.setAttribute("aria-label", (ui.svcRatePh || "Rate") + " " + (idx + 1));
      rateInp.addEventListener("input", function () {
        state.services[idx].rate = rateInp.value;
        renderPreview();
      });

      var rmBtn = el("button", "btn-remove-row", "×");
      rmBtn.type = "button";
      rmBtn.setAttribute("aria-label", "Remove row " + (idx + 1));
      rmBtn.addEventListener("click", function () {
        state.services.splice(idx, 1);
        renderServiceRows();
        renderPreview();
      });

      rowEl.appendChild(nameInp);
      rowEl.appendChild(rateInp);
      rowEl.appendChild(rmBtn);
      wrap.appendChild(rowEl);
    });
  }

  function renderUploadedThumbs() {
    var logoBox = document.getElementById("logo-thumb-box");
    if (logoBox) {
      logoBox.textContent = "";
      if (state.logoDataUrl) {
        var wrap = el("div", "uploaded-thumb");
        var img = document.createElement("img");
        img.src = state.logoDataUrl;
        img.alt = "Logo preview";
        var del = el("button", "uploaded-del", "×");
        del.type = "button";
        del.setAttribute("aria-label", "Remove logo");
        del.addEventListener("click", function () {
          state.logoDataUrl = "";
          var inp = document.getElementById("f-logo");
          if (inp) inp.value = "";
          renderUploadedThumbs();
          renderPreview();
        });
        wrap.appendChild(img);
        wrap.appendChild(del);
        logoBox.appendChild(wrap);
      }
    }

    var galBox = document.getElementById("gallery-thumb-box");
    var galCount = document.getElementById("gallery-count");
    var ui = getUi();
    if (galCount) {
      galCount.textContent = (ui.galleryCountPrefix || "Photos: ") + state.gallery.length + "/" + MAX_GALLERY;
    }
    if (galBox) {
      galBox.textContent = "";
      state.gallery.forEach(function (src, idx) {
        var wrap = el("div", "uploaded-thumb");
        var img = document.createElement("img");
        img.src = src;
        img.alt = "Gallery photo " + (idx + 1);
        var del = el("button", "uploaded-del", "×");
        del.type = "button";
        del.setAttribute("aria-label", "Remove photo " + (idx + 1));
        del.addEventListener("click", function () {
          if (src.indexOf("blob:") === 0) {
            try { URL.revokeObjectURL(src); } catch (_) { /* ignore */ }
          }
          state.gallery.splice(idx, 1);
          renderUploadedThumbs();
          renderPreview();
        });
        wrap.appendChild(img);
        wrap.appendChild(del);
        galBox.appendChild(wrap);
      });
    }
  }

  function renderPreview() {
    var tpl = getActiveTemplate();
    var ui = getUi();
    var device = document.getElementById("preview-device");
    var stageName = document.getElementById("stage-tpl-name");
    var mount = document.getElementById("preview-mount");
    if (!tpl || !device || !mount) return;

    device.classList.toggle("is-mobile", previewMode === "mobile");
    device.classList.toggle("is-desktop", previewMode === "desktop");

    if (stageName) {
      stageName.textContent = tpl.name + " (" + (tpl.catLabel[currentLang] || tpl.catLabel.mr) + ")";
    }

    var root = el("div", "tpl-render" + (tpl.dark ? " is-dark-theme" : ""));
    root.style.setProperty("--tp", state.primary || tpl.primary);
    root.style.setProperty("--ta", state.accent || tpl.accent);
    root.style.setProperty("--tbg", tpl.bg);
    root.style.setProperty("--tsurf", tpl.surface);
    root.style.setProperty("--tink", tpl.ink);

    // Repeating subtle watermark inside rendered preview
    var wm = el("div", "demo-watermark-overlay");
    wm.setAttribute("aria-hidden", "true");
    for (var w = 0; w < 6; w++) {
      wm.appendChild(el("span", "", ui.demoWatermark || "हा फक्त DEMO आहे"));
    }
    root.appendChild(wm);

    // Header
    var pvHeader = el("div", "pv-header");
    var pvBrand = el("div", "pv-brand");
    if (state.logoDataUrl) {
      var logoImg = document.createElement("img");
      logoImg.src = state.logoDataUrl;
      logoImg.className = "pv-logo";
      logoImg.alt = (state.businessName || tpl.name) + " logo";
      pvBrand.appendChild(logoImg);
    } else {
      var initial = (state.businessName || tpl.name || "C").trim().charAt(0).toUpperCase();
      pvBrand.appendChild(el("div", "pv-logo-fallback", initial));
    }
    var brandCopy = el("div");
    brandCopy.appendChild(el("h3", "pv-biz-title", state.businessName || tpl.sample.businessName));
    brandCopy.appendChild(el("p", "pv-biz-town", state.town || tpl.sample.town));
    pvBrand.appendChild(brandCopy);
    pvHeader.appendChild(pvBrand);
    root.appendChild(pvHeader);

    // Hero block (layout changes per template!)
    var pvHero = el("div", "pv-hero layout-" + tpl.layout);
    var heroMain = el("div");
    heroMain.appendChild(el("span", "pv-tag", tpl.catLabel[currentLang] || tpl.catLabel.mr));
    heroMain.appendChild(el("h3", "", state.businessName || tpl.sample.businessName));
    if (state.owner) {
      var ownerP = el("p", "pv-owner-line", state.owner);
      if (tpl.layout === "split-hero" || tpl.layout === "menu-dark") {
        ownerP.style.color = "#FFFFFF";
      }
      heroMain.appendChild(ownerP);
    }
    if (state.about) {
      heroMain.appendChild(el("p", "pv-about", state.about));
    }

    var actions = el("div", "pv-actions");
    var callBtn = el("button", "pv-btn pv-btn-call", "📞 " + (ui.lblCallBtn || "कॉल करा"));
    callBtn.type = "button";
    callBtn.addEventListener("click", function () {
      showToast(ui.toastDemoBtn || "हा फक्त demo आहे.");
    });

    var waBtn = el("button", "pv-btn pv-btn-wa", "💬 " + (ui.lblWaBtn || "WhatsApp"));
    waBtn.type = "button";
    waBtn.addEventListener("click", function () {
      showToast(ui.toastDemoBtn || "हा फक्त demo आहे.");
    });

    var actBtn = el("button", "pv-btn pv-btn-action", (tpl.actionLabel[currentLang] || tpl.actionLabel.mr));
    actBtn.type = "button";
    actBtn.addEventListener("click", function () {
      showToast(ui.toastDemoBtn || "हा फक्त demo आहे.");
    });

    actions.appendChild(callBtn);
    actions.appendChild(waBtn);
    actions.appendChild(actBtn);
    heroMain.appendChild(actions);
    pvHero.appendChild(heroMain);

    if (tpl.layout === "split-hero") {
      var qb = el("div", "pv-quick-box");
      qb.appendChild(el("strong", "", ui.lblTimingsHeading || "वेळा"));
      qb.appendChild(el("div", "", state.timings || "—"));
      qb.appendChild(document.createElement("br"));
      qb.appendChild(el("strong", "", ui.lblAddressHeading || "पत्ता"));
      qb.appendChild(el("div", "", (state.address || "") + (state.town ? ", " + state.town : "")));
      pvHero.appendChild(qb);
    }

    root.appendChild(pvHero);

    // Content sections
    var content = el("div", "pv-content");

    // Services & Rates card
    var validServices = state.services.filter(function (s) {
      return (s.name && s.name.trim()) || (s.rate && s.rate.trim());
    });
    if (validServices.length) {
      var svcCard = el("div", "pv-card" + (tpl.dark ? " pv-dark-card" : ""));
      svcCard.appendChild(el("h4", "", ui.lblServicesHeading || "सेवा व दरपत्रक"));
      var tbl = el("div", "pv-services-table" + (tpl.asGrid ? " as-grid" : ""));
      validServices.forEach(function (s) {
        var r = el("div", "pv-svc-row");
        r.appendChild(el("span", "pv-svc-name", s.name || "—"));
        r.appendChild(el("span", "pv-svc-rate", s.rate || ""));
        tbl.appendChild(r);
      });
      svcCard.appendChild(tbl);
      content.appendChild(svcCard);
    }

    // Contact & Timings card
    var infoCard = el("div", "pv-card" + (tpl.dark ? " pv-dark-card" : ""));
    var infoGrid = el("div", "pv-info-grid");
    var tItem = el("div", "pv-info-item");
    tItem.appendChild(el("strong", "", ui.lblTimingsHeading || "वेळा"));
    tItem.appendChild(el("span", "", state.timings || "—"));
    infoGrid.appendChild(tItem);

    var aItem = el("div", "pv-info-item");
    aItem.appendChild(el("strong", "", ui.lblAddressHeading || "पत्ता"));
    aItem.appendChild(el("span", "", [state.address, state.town].filter(Boolean).join(", ") || "—"));
    infoGrid.appendChild(aItem);

    var pItem = el("div", "pv-info-item");
    pItem.appendChild(el("strong", "", ui.lblCallBtn || "कॉल"));
    pItem.appendChild(el("span", "", state.mobile || "—"));
    infoGrid.appendChild(pItem);

    var wItem = el("div", "pv-info-item");
    wItem.appendChild(el("strong", "", "WhatsApp"));
    wItem.appendChild(el("span", "", state.whatsapp || state.mobile || "—"));
    infoGrid.appendChild(wItem);

    infoCard.appendChild(infoGrid);
    content.appendChild(infoCard);

    // Local Gallery Photos (if user selected any in their browser)
    if (state.gallery.length) {
      var galCard = el("div", "pv-card" + (tpl.dark ? " pv-dark-card" : ""));
      galCard.appendChild(el("h4", "", ui.lblGalleryHeading || "फोटो गॅलरी"));
      var galGrid = el("div", "pv-gallery");
      state.gallery.forEach(function (src, idx) {
        var img = document.createElement("img");
        img.src = src;
        img.alt = (state.businessName || tpl.name) + " photo " + (idx + 1);
        galGrid.appendChild(img);
      });
      galCard.appendChild(galGrid);
      content.appendChild(galCard);
    }

    root.appendChild(content);

    // Preview Footer with "Demo by ClickGrahak" badge + Click C logo
    var pvFoot = el("div", "pv-footer");
    pvFoot.appendChild(
      el("span", "", (state.businessName || tpl.sample.businessName) + " • " + (ui.demoBanner || "हा फक्त demo आहे"))
    );
    var powered = el("span", "pv-powered-badge");
    var pImg = document.createElement("img");
    var rootPrefix = document.body.getAttribute("data-root") || "";
    pImg.src = rootPrefix + "assets/logo-mark.svg";
    pImg.alt = "";
    pImg.width = 18;
    pImg.height = 18;
    powered.appendChild(pImg);
    powered.appendChild(el("span", "", "Demo by ClickGrahak"));
    pvFoot.appendChild(powered);
    root.appendChild(pvFoot);

    mount.textContent = "";
    mount.appendChild(root);
  }

  function updateWantLinks() {
    var tpl = getActiveTemplate();
    if (!tpl) return;
    var bizName = (state.businessName || tpl.sample.businessName || "").trim();
    var town = (state.town || tpl.sample.town || "").trim();
    var tplName = tpl.name;
    var digits = String(cfg.WHATSAPP_NUMBER || "918698615947").replace(/\D/g, "");

    var msg =
      currentLang === "en"
        ? "Hello ClickGrahak, I want the \"" + tplName + "\" website template for \"" + bizName + "\" (" + town + "). Please share next steps."
        : currentLang === "hi"
          ? "नमस्कार ClickGrahak, मुझे \"" + bizName + "\" (" + town + ") के लिए \"" + tplName + "\" website template चाहिए। कृपया जानकारी दें।"
          : "नमस्कार ClickGrahak, मला \"" + bizName + "\" (" + town + ") साठी \"" + tplName + "\" ही website हवी आहे. कृपया माहिती द्या.";

    var waUrl = "https://wa.me/" + digits + "?text=" + encodeURIComponent(msg);
    var wantBtn = document.getElementById("want-wa-btn");
    if (wantBtn) wantBtn.href = waUrl;
    var stickyWa = document.getElementById("sticky-want-wa");
    if (stickyWa) stickyWa.href = waUrl;

    var enqLink = document.getElementById("want-enquiry-link");
    if (enqLink) {
      var formType =
        tpl.category === "healthcare"
          ? "health"
          : tpl.category === "pharmacy"
            ? "pharmacy"
            : "business";
      enqLink.href =
        "index.html?form=" +
        encodeURIComponent(formType) +
        "&template=" +
        encodeURIComponent(tpl.id) +
        "&source=" +
        encodeURIComponent("template:" + tpl.id) +
        "#enquiry";
    }
  }

  function applyDemoUiLanguage() {
    var ui = getUi();
    document.documentElement.setAttribute("lang", currentLang);
    if (ui.pageTitle) document.title = ui.pageTitle;
    var descTag = document.querySelector('meta[name="description"]');
    if (descTag && ui.pageDesc) descTag.setAttribute("content", ui.pageDesc);

    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang-btn") === currentLang ? "true" : "false");
    });

    document.querySelectorAll("[data-demo-i18n]").forEach(function (node) {
      var k = node.getAttribute("data-demo-i18n");
      if (ui[k]) node.textContent = ui[k];
    });

    // Also keep brand tagline/footer translated from translations.js if present
    var sitePack = (window.CLICKGRAHAK_I18N && window.CLICKGRAHAK_I18N[currentLang]) || {};
    if (sitePack.brand && sitePack.brand.tagline) {
      document.querySelectorAll('[data-i18n="brand.tagline"]').forEach(function (n) {
        n.textContent = sitePack.brand.tagline;
      });
    }
    if (sitePack.nav && sitePack.nav.home) {
      document.querySelectorAll('[data-i18n="nav.home"]').forEach(function (n) {
        n.textContent = sitePack.nav.home;
      });
    }
    if (sitePack.nav && sitePack.nav.blog) {
      document.querySelectorAll('[data-i18n="nav.blog"]').forEach(function (n) {
        n.textContent = sitePack.nav.blog;
      });
    }
    if (sitePack.footer) {
      ["copyright", "privacy", "terms", "refund", "disclaimer"].forEach(function (fk) {
        if (sitePack.footer[fk]) {
          document.querySelectorAll('[data-i18n="footer.' + fk + '"]').forEach(function (n) {
            n.textContent = sitePack.footer[fk];
          });
        }
      });
    }
    if (sitePack.sticky) {
      var sc = document.querySelector(".sticky-call span[data-i18n]");
      if (sc && sitePack.sticky.call) sc.textContent = sitePack.sticky.call;
      var sd = document.querySelector(".sticky-demo span[data-i18n]");
      if (sd && sitePack.nav && sitePack.nav.packages) sd.textContent = sitePack.nav.packages;
    }

    renderFilters();
    renderTemplateGallery();
    renderServiceRows();
    renderUploadedThumbs();
    renderPreview();
    updateWantLinks();
  }

  function bindFormInputs() {
    var bindings = [
      ["f-biz-name", "businessName"],
      ["f-owner", "owner"],
      ["f-mobile", "mobile"],
      ["f-wa", "whatsapp"],
      ["f-address", "address"],
      ["f-town", "town"],
      ["f-timings", "timings"],
      ["f-about", "about"]
    ];
    bindings.forEach(function (pair) {
      var node = document.getElementById(pair[0]);
      if (!node) return;
      node.addEventListener("input", function () {
        var key = pair[1];
        state[key] = node.value;
        if (KEEP_KEYS.indexOf(key) !== -1) {
          dirtyFields[key] = Boolean(node.value.trim());
        }
        renderPreview();
        updateWantLinks();
      });
    });

    var addRow = document.getElementById("add-service-btn");
    if (addRow) {
      addRow.addEventListener("click", function () {
        state.services.push({ name: "", rate: "" });
        renderServiceRows();
        renderPreview();
      });
    }

    var resetBtn = document.getElementById("reset-sample-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        var tpl = getActiveTemplate();
        if (!tpl) return;
        var ui = getUi();
        var msg = ui.confirmReset || "Loading this template sample will overwrite the details you typed. Continue?";
        if (!window.confirm(msg)) return;
        applyTemplateSample(tpl, true);
        syncFormFromState();
        renderPreview();
        updateWantLinks();
      });
    }

    // Logo local browser-only upload (FileReader — zero network upload!)
    var logoInput = document.getElementById("f-logo");
    if (logoInput) {
      logoInput.addEventListener("change", function () {
        var file = logoInput.files && logoInput.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function (ev) {
          state.logoDataUrl = String(ev.target.result || "");
          renderUploadedThumbs();
          renderPreview();
        };
        reader.readAsDataURL(file);
      });
    }

    // Gallery photos local browser-only upload (up to 6 — zero network upload!)
    var galleryInput = document.getElementById("f-gallery");
    if (galleryInput) {
      galleryInput.addEventListener("change", function () {
        var files = Array.prototype.slice.call(galleryInput.files || []);
        var ui = getUi();
        if (!files.length) return;
        var remaining = MAX_GALLERY - state.gallery.length;
        if (remaining <= 0) {
          showToast(ui.maxPhotosMsg || "कमाल 6 gallery फोटो.");
          galleryInput.value = "";
          return;
        }
        var toLoad = files.slice(0, remaining);
        if (files.length > remaining) {
          showToast(ui.maxPhotosMsg || "कमाल 6 gallery फोटो.");
        }
        toLoad.forEach(function (file) {
          var reader = new FileReader();
          reader.onload = function (ev) {
            if (state.gallery.length < MAX_GALLERY) {
              state.gallery.push(String(ev.target.result || ""));
              renderUploadedThumbs();
              renderPreview();
            }
          };
          reader.readAsDataURL(file);
        });
        galleryInput.value = "";
      });
    }

    // Viewport toggle (Mobile / Desktop)
    var vpMobile = document.getElementById("vp-mobile");
    var vpDesktop = document.getElementById("vp-desktop");
    if (vpMobile && vpDesktop) {
      vpMobile.addEventListener("click", function () {
        previewMode = "mobile";
        vpMobile.setAttribute("aria-pressed", "true");
        vpDesktop.setAttribute("aria-pressed", "false");
        renderPreview();
      });
      vpDesktop.addEventListener("click", function () {
        previewMode = "desktop";
        vpMobile.setAttribute("aria-pressed", "false");
        vpDesktop.setAttribute("aria-pressed", "true");
        renderPreview();
      });
    }

    // Language switch links (real SEO URLs) & buttons
    document.querySelectorAll("[data-lang-link]").forEach(function (link) {
      link.addEventListener("click", function () {
        var next = link.getAttribute("data-lang-link");
        if (SUPPORTED_LANGS.indexOf(next) !== -1) saveLang(next);
      });
    });
    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next = btn.getAttribute("data-lang-btn");
        if (SUPPORTED_LANGS.indexOf(next) !== -1 && next !== currentLang) {
          currentLang = next;
          saveLang(currentLang);
          applyDemoUiLanguage();
        }
      });
    });
  }

  // Contact phone links & year
  document.querySelectorAll("[data-tel-link]").forEach(function (n) {
    n.setAttribute("href", "tel:" + (cfg.PHONE_E164 || "+918698615947"));
  });
  var yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Check optional ?template=<id> query param
  var urlTpl = new URLSearchParams(window.location.search).get("template");
  if (urlTpl) {
    templates.forEach(function (t) {
      if (t.id === urlTpl) {
        activeTemplateId = t.id;
        applyTemplateSample(t, true);
      }
    });
  }

  syncFormFromState();
  bindFormInputs();
  applyDemoUiLanguage();
})();
