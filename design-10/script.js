// Qadar-e-Rizq Design 10 - Bold Black Gold Impact
// BANK_DETAILS is a client-editable setting (WordPress admin in production).
// It is kept here as configuration only and is never rendered on the page
// while the values are unconfirmed.
var BANK_DETAILS = {
  bankName: "",
  accountTitle: "",
  accountNumber: "",
  iban: ""
};

document.addEventListener("DOMContentLoaded", function () {
  // Mobile nav toggle
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Gallery filters - work areas only (C-08)
  var filterBtns = document.querySelectorAll(".filter-btn");
  var items = Array.prototype.slice.call(document.querySelectorAll(".g-item"));
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterBtns.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var f = btn.getAttribute("data-filter");
      items.forEach(function (item) {
        var show = f === "all" || item.getAttribute("data-cat") === f;
        item.classList.toggle("hidden", !show);
      });
    });
  });

  // Gallery lightbox with keyboard navigation (I-05)
  var lb = document.getElementById("lightbox");
  if (lb && items.length) {
    var lbImg = null;
    var lbCap = lb.querySelector("p");
    function ensureLbImg() {
      if (!lbImg) {
        lbImg = document.createElement("img");
        lbImg.alt = "";
        lbCap.parentNode.insertBefore(lbImg, lbCap);
      }
    }
    var current = 0;
    function visibleItems() {
      return items.filter(function (i) { return !i.classList.contains("hidden"); });
    }
    function show(item) {
      var img = item.querySelector("img");
      var cap = item.querySelector("figcaption");
      ensureLbImg();
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lbCap.textContent = cap ? cap.textContent.trim() : "";
      current = visibleItems().indexOf(item);
    }
    function step(dir) {
      var vis = visibleItems();
      if (!vis.length) return;
      current = (current + dir + vis.length) % vis.length;
      show(vis[current]);
    }
    items.forEach(function (item) {
      item.addEventListener("click", function () {
        show(item);
        lb.classList.add("open");
      });
    });
    lb.querySelector(".lb-close").addEventListener("click", function () { lb.classList.remove("open"); });
    lb.querySelector(".lb-prev").addEventListener("click", function () { step(-1); });
    lb.querySelector(".lb-next").addEventListener("click", function () { step(1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) lb.classList.remove("open"); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") lb.classList.remove("open");
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    });
  }

  // FAQ accordion (I-09)
  document.querySelectorAll(".faq-q").forEach(function (q) {
    q.addEventListener("click", function () {
      q.parentElement.classList.toggle("open");
    });
  });

  // Print the bank details (I-10)
  var printBtn = document.getElementById("print-details");
  if (printBtn) {
    printBtn.addEventListener("click", function () { window.print(); });
  }

  // Contact form - front-end acknowledgement only (no backend in this build)
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var msg = document.getElementById("form-msg");
      if (msg) {
        msg.textContent = "Thank you. Your message has been noted. For anything urgent, please call us on +92 321 4300144.";
      }
      form.reset();
    });
  }
});
