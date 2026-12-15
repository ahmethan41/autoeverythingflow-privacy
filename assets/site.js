// Auto Everything Flow — shared site script (9.1 redesign).
// Small on purpose: mobile menu, gentle reveal on scroll, store-link source tags,
// click counts for store and Pro links (through the page's own Google Analytics, if loaded).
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

  // Count clicks on "Add to Chrome" and Pro links in Google Analytics, on pages that load it.
  // Checkout, sign-in, welcome and goodbye pages do not load Analytics, so nothing is sent there.
  function track(name, placement) {
    if (typeof window.gtag !== 'function') return;
    window.gtag('event', name, { placement: placement || 'unknown', page_type: page });
  }
  document.querySelectorAll('a[data-store]').forEach(function (link) {
    link.addEventListener('click', function () { track('store_click', link.getAttribute('data-store')); });
  });
  document.querySelectorAll('a[data-pro]').forEach(function (link) {
    link.addEventListener('click', function () { track('pro_click', link.getAttribute('data-pro')); });
  });

  // Phones cannot run Chrome extensions: "Send this to my computer" shares or copies the link.
  document.querySelectorAll('[data-share]').forEach(function (button) {
    button.addEventListener('click', function () {
      var url = 'https://www.autoeverythingflow.com/';
      var done = function (text) {
        var label = button.querySelector('[data-share-label]') || button;
        var old = label.textContent;
        label.textContent = text;
        setTimeout(function () { label.textContent = old; }, 2200);
      };
      if (navigator.share) {
        navigator.share({ title: 'Auto Everything Flow', text: 'Open this on your computer:', url: url }).catch(function () {});
      } else if (navigator.clipboard) {
        navigator.clipboard.writeText(url).then(function () { done('Link copied'); }, function () { done(url); });
      } else {
        done(url);
      }
    });
  });

  // Copy buttons (for example the connection address on the AI connection page)
  document.querySelectorAll('[data-copy]').forEach(function (button) {
    button.addEventListener('click', function () {
      var value = button.getAttribute('data-copy');
      var label = button.querySelector('[data-copy-label]') || button;
      var old = label.textContent;
      var show = function (text) { label.textContent = text; setTimeout(function () { label.textContent = old; }, 1800); };
      if (navigator.clipboard) navigator.clipboard.writeText(value).then(function () { show('Copied'); }, function () { show('Copy failed'); });
      else show('Copy failed');
    });
  });

  // "What can I say?" examples: one panel visible at a time.
  document.querySelectorAll('[data-tabs]').forEach(function (group) {
    var tabs = group.querySelectorAll('[role="tab"]');
    var select = function (tab) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
      });
    };
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { select(tab); });
      tab.addEventListener('keydown', function (event) {
        var next = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : (event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? -1 : 0);
        if (!next) return;
        event.preventDefault();
        var target = tabs[(i + next + tabs.length) % tabs.length];
        target.focus();
        select(target);
      });
    });
  });

  // Footer year
  var year = document.querySelector('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());
})();
