(function () {
  "use strict";

  var searchInput = document.getElementById("blog-search");
  var filterButtons = Array.prototype.slice.call(document.querySelectorAll(".blog-filter-btn"));
  var langButtons = Array.prototype.slice.call(document.querySelectorAll(".blog-lang-btn"));
  var countEl = document.getElementById("blog-count");
  var emptyEl = document.getElementById("blog-empty");
  var grids = {
    mr: document.querySelector('.blog-grid[data-lang="mr"]'),
    en: document.querySelector('.blog-grid[data-lang="en"]'),
  };

  var activeLang = "mr";
  var activeCategory = "all";
  var query = "";

  var UI_COPY = {
    mr: {
      docTitle: "ClickGrahak ब्लॉग — मराठी व इंग्रजी मार्गदर्शन लेख (Website, SEO, GEO, WhatsApp)",
      eyebrow: "ClickGrahak ज्ञानकोश • मराठी / English",
      heroTitle: "व्यवसाय ऑनलाईन वाढवण्यासाठी सोपी, खरी माहिती",
      heroSub: "हॉस्पिटल नियम व दरपत्रक, क्लिनिक, फार्मसी, डेअरी, दुकाने, Google Maps, Local SEO, GEO आणि WhatsApp API यावरील व्यावहारिक लेख — कोणतीही खोटी हमी न देता.",
      searchPlaceholder: "लेख शोधा (उदा. दरपत्रक, क्लिनिक, फार्मसी)...",
      searchAria: "लेख शोधा",
      emptyText: "या शोधासाठी कोणताही लेख सापडला नाही. कृपया वेगळा शब्द किंवा श्रेणी निवडा.",
      allPrefix: "सर्व",
      countFmt: function (v, t) {
        return "दाखवत आहोत: " + v + " / " + t + " लेख";
      },
      filterAria: "श्रेणीनुसार लेख निवडा",
    },
    en: {
      docTitle: "ClickGrahak Blog — Marathi & English Guides (Website, SEO, GEO, WhatsApp)",
      eyebrow: "ClickGrahak Knowledge Hub • Marathi / English",
      heroTitle: "Practical, Honest Guides to Grow Your Business Online",
      heroSub: "Simple articles on hospital rules and rate charts, clinics, pharmacies, dairies, shops, Google Maps, Local SEO, GEO, and WhatsApp utility API — with zero fake guarantees.",
      searchPlaceholder: "Search (e.g. rate chart, clinic)...",
      searchAria: "Search articles",
      emptyText: "No articles matched your search. Please try another keyword or category.",
      allPrefix: "All",
      countFmt: function (v, t) {
        return "Showing: " + v + " / " + t + " articles";
      },
      filterAria: "Filter articles by category",
    },
  };

  function getActiveCards() {
    var grid = grids[activeLang];
    if (!grid) return Array.prototype.slice.call(document.querySelectorAll(".blog-card"));
    return Array.prototype.slice.call(grid.querySelectorAll(".blog-card"));
  }

  function applyLangUI() {
    if (!grids.mr && !grids.en) return;
    var copy = UI_COPY[activeLang] || UI_COPY.mr;
    document.documentElement.lang = activeLang;
    document.title = copy.docTitle;

    var eye = document.getElementById("blog-hero-eyebrow");
    var ht = document.getElementById("blog-hero-title");
    var hs = document.getElementById("blog-hero-sub");
    var sl = document.getElementById("blog-search-label");
    var fb = document.querySelector(".blog-filter-bar");

    if (eye) eye.textContent = copy.eyebrow;
    if (ht) ht.textContent = copy.heroTitle;
    if (hs) hs.textContent = copy.heroSub;
    if (sl) sl.textContent = copy.searchAria;
    if (fb) fb.setAttribute("aria-label", copy.filterAria);
    if (searchInput) searchInput.setAttribute("placeholder", copy.searchPlaceholder);
    if (emptyEl) emptyEl.textContent = copy.emptyText;

    // Toggle language views (header/footer/lang-specific copy if marked)
    document.querySelectorAll("[data-lang-view]").forEach(function (el) {
      el.hidden = el.getAttribute("data-lang-view") !== activeLang;
    });

    // Show active language grid only
    if (grids.mr) grids.mr.hidden = activeLang !== "mr";
    if (grids.en) grids.en.hidden = activeLang !== "en";

    langButtons.forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang-switch") === activeLang ? "true" : "false");
    });

    var cards = getActiveCards();
    var allBtn = document.querySelector('.blog-filter-btn[data-filter="all"]');
    if (allBtn) allBtn.textContent = copy.allPrefix + " (" + cards.length + ")";
  }

  function applyFilters() {
    var cards = getActiveCards();
    if (!cards.length) return;
    var copy = UI_COPY[activeLang] || UI_COPY.mr;
    var q = query.trim().toLowerCase();
    var visible = 0;

    cards.forEach(function (card) {
      var cat = card.getAttribute("data-category") || "";
      var haystack = (card.getAttribute("data-search") || card.textContent || "").toLowerCase();
      var catMatch = activeCategory === "all" || cat === activeCategory;
      var qMatch = !q || haystack.indexOf(q) !== -1;
      var show = catMatch && qMatch;
      card.hidden = !show;
      if (show) visible += 1;
    });

    if (countEl) {
      countEl.textContent = copy.countFmt(visible, cards.length);
    }
    if (emptyEl) {
      emptyEl.hidden = visible !== 0;
    }
  }

  function setLang(lang, persistUrl) {
    activeLang = lang === "en" ? "en" : "mr";
    try {
      localStorage.setItem("cg_blog_lang", activeLang);
    } catch (e) {}
    if (persistUrl && window.history && window.history.replaceState) {
      try {
        var url = new URL(window.location.href);
        if (activeLang === "en") url.searchParams.set("lang", "en");
        else url.searchParams.delete("lang");
        window.history.replaceState({}, "", url.pathname + url.search + url.hash);
      } catch (e) {}
    }
    applyLangUI();
    applyFilters();
  }

  langButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      setLang(btn.getAttribute("data-lang-switch"), true);
    });
  });

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeCategory = btn.getAttribute("data-filter") || "all";
      filterButtons.forEach(function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      query = searchInput.value || "";
      applyFilters();
    });
  }

  // Mobile drawer toggle for blog pages
  var toggle = document.getElementById("menu-toggle");
  var menu = document.getElementById("mobile-menu");
  if (toggle && menu) {
    function setOpen(open) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      menu.hidden = !open;
      menu.classList.toggle("is-open", open);
    }
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    menu.addEventListener("click", function (ev) {
      if (ev.target === menu) setOpen(false);
    });
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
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

  // Dynamic footer year
  document.querySelectorAll("[data-current-year], #current-year").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  // Initial state on blog index
  if (grids.mr || grids.en) {
    var initLang = "mr";
    try {
      var params = new URLSearchParams(window.location.search);
      var qp = params.get("lang");
      if (qp === "en" || qp === "mr") initLang = qp;
      else {
        var saved = localStorage.getItem("cg_blog_lang");
        if (saved === "en" || saved === "mr") initLang = saved;
      }
    } catch (e) {}
    setLang(initLang, false);
  }
})();
