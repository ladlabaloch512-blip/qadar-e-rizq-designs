// Design 09 - Soft Olive Family
// Bank details are NOT hardcoded in page content: this config ports to a
// WordPress admin setting that Qadar-e-Rizq can view and change himself.
// It is never rendered to the page while empty.
const BANK_DETAILS = { bankName: "", accountTitle: "", accountNumber: "", iban: "" };

// Mobile nav toggle
var toggle = document.querySelector('.nav-toggle');
var nav = document.querySelector('.main-nav');
if (toggle && nav) toggle.addEventListener('click', function () {
  var open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
});

// Gallery filter (work-area categories only)
var filterBtns = document.querySelectorAll('.filters button');
filterBtns.forEach(function (btn) {
  btn.addEventListener('click', function () {
    filterBtns.forEach(function (b) { b.classList.remove('active'); });
    btn.classList.add('active');
    var f = btn.getAttribute('data-filter');
    document.querySelectorAll('.gallery-card').forEach(function (card) {
      card.style.display = (f === 'all' || card.getAttribute('data-cat') === f) ? '' : 'none';
    });
  });
});

// Gallery lightbox with arrow-key navigation (I-05)
var tiles = Array.prototype.slice.call(document.querySelectorAll('.gallery-card'));
var lb = document.getElementById('lightbox');
if (lb && tiles.length) {
  var lbImg = null, lbCap = lb.querySelector('.lb-cap'), current = 0;
  function ensureLbImg() {
    if (!lbImg) {
      lbImg = document.createElement('img');
      lbImg.alt = '';
      // keep the original slot: between the prev and next buttons
      var nx = lb.querySelector('.lb-next');
      nx.parentNode.insertBefore(lbImg, nx);
    }
  }
  function visibleTiles() { return tiles.filter(function (t) { return t.style.display !== 'none'; }); }
  function show(i) {
    var list = visibleTiles(); if (!list.length) return;
    current = (i + list.length) % list.length;
    var img = list[current].querySelector('img');
    ensureLbImg();
    lbImg.src = img.src; lbImg.alt = img.alt;
    lbCap.textContent = list[current].getAttribute('data-caption') || img.alt;
  }
  tiles.forEach(function (t) {
    t.addEventListener('click', function () {
      var list = visibleTiles(); show(list.indexOf(t)); lb.classList.add('open');
    });
  });
  function closeLb() { lb.classList.remove('open'); }
  lb.querySelector('.lb-close').addEventListener('click', closeLb);
  lb.querySelector('.lb-prev').addEventListener('click', function () { show(current - 1); });
  lb.querySelector('.lb-next').addEventListener('click', function () { show(current + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
}

// FAQ accordion
document.querySelectorAll('.faq-q').forEach(function (q) {
  q.addEventListener('click', function () {
    var a = q.parentElement.querySelector('.faq-a');
    if (a) { a.hidden = !a.hidden; q.setAttribute('aria-expanded', a.hidden ? 'false' : 'true'); }
  });
});

// Print bank details (I-10)
var printBtn = document.getElementById('print-details');
if (printBtn) printBtn.addEventListener('click', function () { window.print(); });

// Contact form validation + success message (no backend)
var form = document.getElementById('contact-form');
if (form) form.addEventListener('submit', function (e) {
  e.preventDefault();
  var name = form.querySelector('[name="name"]').value.trim();
  var phone = form.querySelector('[name="phone"]').value.trim();
  var msg = form.querySelector('[name="message"]').value.trim();
  var out = document.getElementById('form-msg');
  if (!name || !phone || !msg) { out.textContent = 'Please fill in your name, phone number and message.'; return; }
  out.textContent = 'Thank you, ' + name + '. Your message has been noted. Please also call us on +92 321 4300144 if your enquiry is urgent.';
  form.reset();
});
