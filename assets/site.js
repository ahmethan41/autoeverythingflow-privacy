// Auto Everything Flow — shared site script (9.1 redesign).
// Small on purpose: mobile menu, gentle reveal on scroll, store-link source tags.
// No cookies, no storage, no network requests of its own.
(function () {
  'use strict';
  var doc = document.documentElement;
  doc.classList.remove('no-js');

  // Mobile menu
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Reveal on scroll (skipped when the visitor prefers less motion)
  var items = document.querySelectorAll('.reveal');
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!('IntersectionObserver' in window) || calm) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          seen.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { seen.observe(el); });
  }

  // Chrome Web Store links: tag the source page so the store dashboard can split views.
  var page = (doc.getAttribute('data-page') || 'site').replace(/[^a-z0-9-]/gi, '');
  document.querySelectorAll('a[data-store]').forEach(function (link) {
    try {
      var url = new URL(link.href);
      if (url.hostname !== 'chromewebstore.google.com') return;
      url.searchParams.set('utm_source', 'autoeverythingflow.com');
      url.searchParams.set('utm_medium', 'site');
      url.searchParams.set('utm_campaign', page + (link.getAttribute('data-store') ? '-' + link.getAttribute('data-store') : ''));
      link.href = url.toString();
    } catch (_) { /* keep the plain link */ }
  });

  // Footer year
  var year = document.querySelector('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());
})();
