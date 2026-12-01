// Design 06 Teal Compassion - Qadar-e-Rizq
// BANK_DETAILS ports to a WordPress admin setting: the client edits these values
// in the admin panel (Snow's decision, 27 Nov 2026). Values are intentionally
// empty here and are NEVER rendered into the page by this script; the Donate
// page shows the live-safe "details will be added here soon" presentation
// until the client enters real details in the admin setting.
const BANK_DETAILS = {
  bankName: "",
  accountTitle: "",
  accountNumber: "",
  iban: ""
};

// Mobile nav toggle
var toggle = document.querySelector(".nav-toggle");
var nav = document.querySelector(".main-nav");
if (toggle && nav) {
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
}

// Gallery filter (work-area pills)
var filterBtns = document.querySelectorAll(".filter-btn");
var items = document.querySelectorAll(".g-item");
filterBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    filterBtns.forEach(function (b) { b.classList.remove("active"); });
    btn.classList.add("active");
    var f = btn.getAttribute("data-filter");
    items.forEach(function (it) {
      var show = f === "all" || it.getAttribute("data-cat") === f;
      it.classList.toggle("hidden", !show);
    });
  });
});

// Gallery lightbox (I-05): click a tile to open it large; arrow keys, Esc, close button
var lightbox = document.getElementById("lightbox");
if (lightbox && items.length) {
  var lbImg = null;
  var lbCap = lightbox.querySelector("p");
  function ensureLbImg() {
    if (!lbImg) {
      lbImg = document.createElement("img");
      lbImg.alt = "Gallery photo enlarged";
      lbCap.parentNode.insertBefore(lbImg, lbCap);
    }
  }
  var visible = [];
  var current = 0;
  function refreshVisible() {
    visible = Array.prototype.filter.call(items, function (it) {
      return !it.classList.contains("hidden");
    });
  }
  function show(idx) {
    if (!visible.length) return;
    current = (idx + visible.length) % visible.length;
    var img = visible[current].querySelector("img");
    var cap = visible[current].querySelector("figcaption");
    ensureLbImg();
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbCap.textContent = cap ? cap.textContent : "";
  }
  function openLb(item) {
    refreshVisible();
    lightbox.classList.add("open");
    show(visible.indexOf(item));
    document.addEventListener("keydown", lbKeys);
  }
  function closeLb() {
    lightbox.classList.remove("open");
    document.removeEventListener("keydown", lbKeys);
  }
  function lbKeys(e) {
    if (e.key === "Escape") closeLb();
    else if (e.key === "ArrowRight") show(current + 1);
    else if (e.key === "ArrowLeft") show(current - 1);
  }
  items.forEach(function (it) {
    it.addEventListener("click", function () { openLb(it); });
  });
  lightbox.querySelector(".lb-close").addEventListener("click", closeLb);
  lightbox.querySelector(".lb-next").addEventListener("click", function () { show(current + 1); });
  lightbox.querySelector(".lb-prev").addEventListener("click", function () { show(current - 1); });
  lightbox.addEventListener("click", function (e) { if (e.target === lightbox) closeLb(); });
}

// FAQ accordion (Donate page)
document.querySelectorAll(".faq-q").forEach(function (q) {
  q.addEventListener("click", function () {
    var item = q.parentElement;
    item.classList.toggle("open");
    q.setAttribute("aria-expanded", item.classList.contains("open") ? "true" : "false");
  });
});

// Print the bank details (Donate page)
var printBtn = document.getElementById("print-details");
if (printBtn) {
  printBtn.addEventListener("click", function () { window.print(); });
}

// Contact form validation + success (no backend)
var form = document.getElementById("contact-form");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("cf-name").value.trim();
    var phone = document.getElementById("cf-phone").value.trim();
    var msg = document.getElementById("cf-message").value.trim();
    var out = document.getElementById("form-msg");
    if (!name || !phone || !msg) {
      out.textContent = "Please fill in your name, phone and message before sending.";
      out.classList.add("show");
      return;
    }
    out.textContent = "Thank you, " + name + ". Your message has been received. We will reply soon. For anything urgent, please call us on +92 321 4300144.";
    out.classList.add("show");
    form.reset();
  });
}
