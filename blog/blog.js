(function () {
  "use strict";

  var searchInput = document.getElementById("blog-search");
  var filterButtons = Array.prototype.slice.call(document.querySelectorAll(".blog-filter-btn"));
  var countEl = document.getElementById("blog-count");
  var emptyEl = document.getElementById("blog-empty");
  var grid = document.querySelector(".blog-grid[data-lang]") || document.querySelector(".blog-grid");
  var pageLang = (document.documentElement.lang || "en").toLowerCase().indexOf("mr") === 0 ? "mr" : "en";

  var activeCategory = "all";
  var query = "";

  var UI_COPY = {
    mr: {
      countFmt: function (v, t) {
        return "दाखवत आहोत: " + v + " / " + t + " लेख";
      },
    },
    en: {
      countFmt: function (v, t) {
        return "Showing: " + v + " / " + t + " articles";
      },
    },
  };

  function getCards() {
    if (!grid) return [];
    return Array.prototype.slice.call(grid.querySelectorAll(".blog-card"));
  }

  function applyFilters() {
    var cards = getCards();
    if (!cards.length) return;
    var copy = UI_COPY[pageLang] || UI_COPY.en;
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

  // Remember language preference when clicking language switcher links
  document.querySelectorAll("a[hreflang]").forEach(function (a) {
    if (a.classList.contains("lang-btn") || a.classList.contains("article-lang-switch")) {
      a.addEventListener("click", function () {
        var code = (a.getAttribute("hreflang") || "").toLowerCase();
        if (code === "en" || code === "mr" || code === "hi") {
          try {
            localStorage.setItem("clickgrahak_lang", code);
          } catch (e) {}
        }
      });
    }
  });

  // Dynamic footer year
  document.querySelectorAll("[data-current-year], #current-year").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  if (grid && filterButtons.length) {
    applyFilters();
  }
})();
