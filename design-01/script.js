/* Qadar-e-Rizq - Design 01 "Emerald Dastarkhwan Classic" */

/* BANK_DETAILS config: in the WordPress build the Donate page bank
   details are a single client-editable admin setting, never hardcoded
   in page markup. This object mirrors that setting for the static
   build. It is intentionally NOT rendered anywhere: until the client
   enters real details, the Donate page shows the approved live-safe
   wording and empty value slots. */
var BANK_DETAILS = {
  bankName: "",
  accountTitle: "",
  accountNumber: "",
  iban: ""
};

document.addEventListener("DOMContentLoaded", function () {

  /* Mobile nav toggle */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
  }

  /* FAQ accordion (Donate page) */
  document.querySelectorAll(".faq-item").forEach(function (item) {
    var q = item.querySelector(".faq-q");
    if (!q) return;
    q.addEventListener("click", function () {
      var wasOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach(function (i) {
        i.classList.remove("open");
        var b = i.querySelector(".faq-q");
        if (b) b.setAttribute("aria-expanded", "false");
      });
      if (!wasOpen) {
        item.classList.add("open");
        q.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* Print bank details (Donate page) */
  var printBtn = document.getElementById("print-details");
  if (printBtn) {
    printBtn.addEventListener("click", function () { window.print(); });
  }

  /* Gallery filters + lightbox (Gallery page) */
  var tiles = Array.prototype.slice.call(document.querySelectorAll(".tile"));
  var pills = document.querySelectorAll(".filter-pill");
  pills.forEach(function (pill) {
    pill.addEventListener("click", function () {
      pills.forEach(function (p) { p.classList.remove("active"); });
      pill.classList.add("active");
      var f = pill.getAttribute("data-filter");
      tiles.forEach(function (tile) {
        tile.classList.toggle("hidden", !(f === "all" || tile.getAttribute("data-cat") === f));
      });
    });
  });

  var lightbox = document.getElementById("lightbox");
  if (lightbox && tiles.length) {
    var lbImg = null;
    var lbCap = lightbox.querySelector(".lightbox-cap");
    function ensureLbImg() {
      if (!lbImg) {
        lbImg = document.createElement("img");
        lbImg.alt = "";
        lbCap.parentNode.insertBefore(lbImg, lbCap);
      }
    }
    var current = 0;

    function visibleTiles() {
      return tiles.filter(function (t) { return !t.classList.contains("hidden"); });
    }
    function show(idx) {
      var vis = visibleTiles();
      if (!vis.length) return;
      current = ((idx % vis.length) + vis.length) % vis.length;
      var img = vis[current].querySelector("img");
      var cap = vis[current].querySelector("figcaption");
      ensureLbImg();
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lbCap.textContent = cap ? cap.textContent : "";
      lightbox.classList.add("open");
    }
    function close() { lightbox.classList.remove("open"); }

    tiles.forEach(function (tile) {
      tile.addEventListener("click", function () {
        show(visibleTiles().indexOf(tile));
      });
      tile.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
          e.preventDefault();
          show(visibleTiles().indexOf(tile));
        }
      });
    });
    lightbox.querySelector(".lb-close").addEventListener("click", close);
    lightbox.querySelector(".lb-prev").addEventListener("click", function () { show(current - 1); });
    lightbox.querySelector(".lb-next").addEventListener("click", function () { show(current + 1); });
    lightbox.addEventListener("click", function (e) { if (e.target === lightbox) close(); });
    document.addEventListener("keydown", function (e) {
      if (!lightbox.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(current - 1);
      if (e.key === "ArrowRight") show(current + 1);
    });
  }

  /* Contact form: client-side validation + success message (no backend) */
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("cf-name").value.trim();
      var phone = document.getElementById("cf-phone").value.trim();
      var message = document.getElementById("cf-message").value.trim();
      var error = document.getElementById("form-error");
      var success = document.getElementById("form-success");
      success.style.display = "none";
      if (name.length < 2) {
        error.textContent = "Please enter your name.";
        error.style.display = "block";
        return;
      }
      if (phone.length < 7) {
        error.textContent = "Please enter a phone number so we can reply to you.";
        error.style.display = "block";
        return;
      }
      if (message.length < 5) {
        error.textContent = "Please write a short message.";
        error.style.display = "block";
        return;
      }
      error.style.display = "none";
      success.style.display = "block";
      success.textContent = "Thank you, " + name + ". Your message has been received. We will reply as soon as we can. For anything urgent, please call us on +92 321 4300144.";
      form.reset();
    });
  }
});
