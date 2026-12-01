/* Qadar-e-Rizq - Design 03 "Midnight Lahore" */

/* ------------------------------------------------------------------
   BANK_DETAILS config
   In the WordPress build these values come from a single admin
   setting that Qadar-e-Rizq can view and change itself from the
   WordPress admin panel. This config is kept in script.js only and
   is never rendered onto any page: while the values are unconfirmed,
   the Donate page shows clean empty value slots instead.
------------------------------------------------------------------- */
var BANK_DETAILS = {
  bankName: "",
  accountTitle: "",
  accountNumber: "",
  iban: ""
};

document.addEventListener("DOMContentLoaded", function () {

  /* Mobile navigation toggle */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* Gallery filter: work areas only (free food / night street) */
  var filterBtns = document.querySelectorAll(".filter-btn");
  var items = document.querySelectorAll(".gallery-item");
  if (filterBtns.length && items.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        filterBtns.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        var cat = btn.getAttribute("data-filter");
        items.forEach(function (item) {
          var show = cat === "all" || item.getAttribute("data-category") === cat;
          item.hidden = !show;
        });
      });
    });
  }

  /* Gallery lightbox: click to open large, arrows + keyboard, Esc closes */
  var lightbox = document.getElementById("lightbox");
  if (lightbox && items.length) {
    var lbImg = null;
    var lbCaption = lightbox.querySelector(".lb-caption");
    function ensureLbImg() {
      if (!lbImg) {
        lbImg = document.createElement("img");
        lbImg.alt = "";
        lbCaption.parentNode.insertBefore(lbImg, lbCaption);
      }
    }
    var visible = function () {
      return Array.prototype.filter.call(items, function (i) { return !i.hidden; });
    };
    var current = 0;
    function show(idx) {
      var list = visible();
      if (!list.length) { return; }
      current = ((idx % list.length) + list.length) % list.length;
      var img = list[current].querySelector("img");
      var cap = list[current].querySelector("figcaption");
      ensureLbImg();
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lbCaption.textContent = cap ? cap.textContent.trim() : "";
    }
    function openLb(item) {
      var list = visible();
      lightbox.classList.add("open");
      show(list.indexOf(item));
      document.body.style.overflow = "hidden";
    }
    function closeLb() {
      lightbox.classList.remove("open");
      document.body.style.overflow = "";
    }
    items.forEach(function (item) {
      item.addEventListener("click", function () { openLb(item); });
    });
    lightbox.querySelector(".lb-close").addEventListener("click", closeLb);
    lightbox.querySelector(".lb-prev").addEventListener("click", function () { show(current - 1); });
    lightbox.querySelector(".lb-next").addEventListener("click", function () { show(current + 1); });
    lightbox.addEventListener("click", function (e) { if (e.target === lightbox) { closeLb(); } });
    document.addEventListener("keydown", function (e) {
      if (!lightbox.classList.contains("open")) { return; }
      if (e.key === "Escape") { closeLb(); }
      if (e.key === "ArrowLeft") { show(current - 1); }
      if (e.key === "ArrowRight") { show(current + 1); }
    });
  }

  /* FAQ accordion (Donate + Contact) */
  document.querySelectorAll(".faq-q").forEach(function (q) {
    q.addEventListener("click", function () {
      var item = q.closest(".faq-item");
      var open = item.classList.toggle("open");
      q.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });

  /* Print the bank details (Donate page) */
  var printBtn = document.getElementById("print-details");
  if (printBtn) {
    printBtn.addEventListener("click", function () { window.print(); });
  }

  /* Contact form: client-side validation + success message (no backend) */
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var valid = true;

      function check(id, errorId, test) {
        var field = document.getElementById(id);
        var err = document.getElementById(errorId);
        var ok = test(field.value.trim());
        field.classList.toggle("field-error", !ok);
        if (err) { err.style.display = ok ? "none" : "block"; }
        if (!ok) { valid = false; }
        return field;
      }

      check("cf-name", "err-name", function (v) { return v.length >= 2; });
      check("cf-phone", "err-phone", function (v) { return /^[+0-9][0-9\s-]{6,}$/.test(v); });
      check("cf-message", "err-message", function (v) { return v.length >= 5; });

      var success = document.getElementById("form-success");
      if (valid) {
        if (success) { success.style.display = "block"; }
        form.reset();
      } else if (success) {
        success.style.display = "none";
      }
    });
  }
});
