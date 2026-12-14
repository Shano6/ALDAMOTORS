/* ALDAMOTORS website: small page helpers (preview copy of the dev site's assets/site.js; the contact-form and
   long-brand-list parts are left out because no preview page uses them). */
(function () {
  'use strict';
  document.documentElement.classList.add('js');
  function each(list, fn) { Array.prototype.forEach.call(list, fn); }

  /* Phone menu: closes on Escape and after a link is used */
  each(document.querySelectorAll('.mnav'), function (d) {
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && d.open) { d.open = false; d.querySelector('summary').focus(); } });
    each(d.querySelectorAll('a'), function (a) { a.addEventListener('click', function () { d.open = false; }); });
  });

  /* Hero pictures take turns */
  each(document.querySelectorAll('[data-hero]'), function (art) {
    var slides = art.querySelectorAll('[data-slide]'), dots = art.querySelectorAll('.hero__dot');
    if (slides.length < 2) return;
    var at = 0, timer = null, stopped = false;
    var show = function (i) {
      each(slides, function (s, k) { s.classList.toggle('is-on', k === i); });
      each(dots, function (d, k) { d.classList.toggle('is-on', k === i); d.setAttribute('aria-pressed', k === i ? 'true' : 'false'); });
      at = i;
    };
    var pause = function () { if (timer) { window.clearInterval(timer); timer = null; } };
    var play = function () { if (!stopped && !timer) timer = window.setInterval(function () { if (!document.hidden) show((at + 1) % slides.length); }, 4500); };
    each(dots, function (d, k) { d.addEventListener('click', function () { stopped = true; pause(); show(k); }); });
    art.addEventListener('mouseenter', pause); art.addEventListener('mouseleave', play);
    art.addEventListener('focusin', pause); art.addEventListener('focusout', play);
    if (document.readyState === 'complete') play(); else window.addEventListener('load', play);
  });
})();
