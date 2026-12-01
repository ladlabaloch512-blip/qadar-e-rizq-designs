/* Design 02 - Warm Sand Community - Qadar-e-Rizq
   Bank details are a client-editable setting held in the BANK_DETAILS config
   below. It is intentionally NOT rendered on the page: until real details are
   entered, the Donate page shows the approved live-safe wording only. */
var BANK_DETAILS = {
  bankName: "",
  accountTitle: "",
  accountNumber: "",
  iban: ""
};

(function () {
  "use strict";

  /* Mobile navigation */
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("mainNav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* Print the bank details card (Donate) */
  var printBtn = document.getElementById("printDetails");
  if (printBtn) {
    printBtn.addEventListener("click", function () { window.print(); });
  }

  /* FAQ accordion (Donate) */
  var faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach(function (item) {
    var btn = item.querySelector(".faq-q");
    var panel = item.querySelector(".faq-a");
    if (!btn || !panel) return;
    btn.addEventListener("click", function () {
      var isOpen = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      panel.style.maxHeight = isOpen ? panel.scrollHeight + "px" : "0px";
    });
  });

  /* Gallery filters: All / Free Food Distribution (day) / Night Street Food Parcels (night) */
  var filterBtns = document.querySelectorAll(".filter-btn");
  var galleryItems = document.querySelectorAll(".gallery-item");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var f = btn.getAttribute("data-filter");
      filterBtns.forEach(function (b) {
        var active = b === btn;
        b.setAttribute("aria-pressed", active ? "true" : "false");
        b.classList.toggle("light", !active);
      });
      galleryItems.forEach(function (item) {
        var show = f === "all" || item.getAttribute("data-cat") === f;
        item.classList.toggle("hidden", !show);
      });
    });
  });

  /* Gallery lightbox with arrow-key navigation (I-05) */
  var lightbox = document.getElementById("lightbox");
  if (lightbox) {
    var lbImg = null;
    var lbCap = document.getElementById("lbCap");
    function ensureLbImg() {
      if (!lbImg) {
        lbImg = document.createElement("img");
        lbImg.id = "lbImg";
        lbImg.alt = "";
        lbCap.parentNode.insertBefore(lbImg, lbCap);
      }
    }
    var tiles = Array.prototype.slice.call(document.querySelectorAll("[data-lightbox]"));
    var current = 0;

    function visibleTiles() {
      return tiles.filter(function (t) { return !t.closest(".gallery-item").classList.contains("hidden"); });
    }
    function show(tile) {
      ensureLbImg();
      lbImg.src = tile.getAttribute("data-full");
      lbImg.alt = tile.getAttribute("data-caption");
      lbCap.textContent = tile.getAttribute("data-caption");
    }
    function step(dir) {
      var vis = visibleTiles();
      if (!vis.length) return;
      var idx = vis.indexOf(tiles[current]);
      idx = (idx + dir + vis.length) % vis.length;
      current = tiles.indexOf(vis[idx]);
      show(tiles[current]);
    }
    function open(tile) {
      current = tiles.indexOf(tile);
      show(tile);
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      document.getElementById("lbClose").focus();
    }
    function close() {
      lightbox.hidden = true;
      document.body.style.overflow = "";
    }
    tiles.forEach(function (tile) {
      tile.addEventListener("click", function () { open(tile); });
    });
    document.getElementById("lbClose").addEventListener("click", close);
    document.getElementById("lbPrev").addEventListener("click", function () { step(-1); });
    document.getElementById("lbNext").addEventListener("click", function () { step(1); });
    lightbox.addEventListener("click", function (e) { if (e.target === lightbox) close(); });
    document.addEventListener("keydown", function (e) {
      if (lightbox.hidden) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    });
  }

  /* Contact enquiry form: persistent labels, inline validation, success note */
  var form = document.getElementById("enquiryForm");
  if (form) {
    var fields = [
      { input: "fName", error: "eName", msg: "Please tell us your name." },
      { input: "fPhone", error: "ePhone", msg: "Please add a phone number so we can reply." },
      { input: "fSubject", error: "eSubject", msg: "Please add a short subject." },
      { input: "fMessage", error: "eMessage", msg: "Please write your message." }
    ];
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      fields.forEach(function (f) {
        var input = document.getElementById(f.input);
        var error = document.getElementById(f.error);
        if (!input.value.trim()) {
          error.textContent = f.msg;
          ok = false;
        } else {
          error.textContent = "";
        }
      });
      var success = document.getElementById("formSuccess");
      if (ok) {
        success.classList.add("show");
        form.querySelectorAll("input, textarea").forEach(function (el) { el.value = ""; });
      } else {
        success.classList.remove("show");
      }
    });
  }
})();
