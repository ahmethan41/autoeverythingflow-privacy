// Auto Everything Flow — the three things a reader can play with on feature stories:
// a before-and-after picture, the replay of a real job, and a setup checklist.
// No cookies, no network requests of its own, nothing is stored. Without this file the pages still
// show every picture and every step.
(function () {
  'use strict';
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var all = function (root, selector) { return Array.prototype.slice.call(root.querySelectorAll(selector)); };

  // Calls start once, when enough of the element is on the screen.
  function whenSeen(element, start) {
    if (!('IntersectionObserver' in window)) { start(); return; }
    var seen = new IntersectionObserver(function (entries) {
      if (!entries.some(function (e) { return e.isIntersecting; })) return;
      seen.disconnect();
      start();
    }, { threshold: 0.3 });
    seen.observe(element);
  }

  // ---------- before and after ----------
  all(document, '[data-ba]').forEach(function (root) {
    var stage = root.querySelector('.ba-stage'), range = root.querySelector('.ba-range');
    var before = root.querySelector('.ba-before'), after = root.querySelector('.ba-after'), ask = root.querySelector('.ba-ask');
    var picks = all(root, '.ba-pick'), frame = 0, touched = false;
    // Where the line comes to rest: through the middle of what the picture shows.
    var rest = function () {
      var chosen = picks.filter(function (p) { return p.getAttribute('aria-pressed') === 'true'; })[0];
      return Number(chosen && chosen.getAttribute('data-rest')) || 50;
    };
    var set = function (x) {
      var value = Math.max(0, Math.min(100, x));
      root.style.setProperty('--x', value + '%');
      range.value = String(Math.round(value));
      stage.classList.toggle('at-left', value < 24);
      stage.classList.toggle('at-right', value > 76);
    };
    var follow = function (event) {
      touched = true;
      cancelAnimationFrame(frame);
      var box = stage.getBoundingClientRect();
      set((event.clientX - box.left) / box.width * 100);
    };
    // A mouse only has to pass over the picture; a finger drags.
    stage.addEventListener('pointerdown', function (event) {
      if (event.pointerType !== 'mouse' && stage.setPointerCapture) stage.setPointerCapture(event.pointerId);
      follow(event);
    });
    stage.addEventListener('pointermove', function (event) {
      if (event.pointerType === 'mouse' || event.buttons) follow(event);
    });
    range.addEventListener('input', function () { touched = true; cancelAnimationFrame(frame); set(Number(range.value)); });

    // The line moves once by itself, to show that it can be moved.
    var sweep = function () {
      var middle = rest();
      if (calm) { set(middle); return; }
      touched = false;
      var began = 0;
      var step = function (now) {
        if (touched) return;
        if (!began) began = now;
        var t = Math.min(1, (now - began) / 2600);
        set(middle + 36 * Math.sin(t * Math.PI * 2) * (1 - t * 0.35));
        if (t < 1) frame = requestAnimationFrame(step); else set(middle);
      };
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(step);
    };
    picks.forEach(function (pick) {
      pick.addEventListener('click', function () {
        picks.forEach(function (p) { p.setAttribute('aria-pressed', String(p === pick)); });
        var ready = 0, next = [new Image(), new Image()];
        var show = function () {
          if (++ready < 2 || pick.getAttribute('aria-pressed') !== 'true') return;
          before.src = next[0].src; before.alt = pick.getAttribute('data-before-alt');
          after.src = next[1].src; after.alt = pick.getAttribute('data-after-alt');
          ask.textContent = pick.getAttribute('data-ask');
          range.setAttribute('aria-label', 'Compare: ' + pick.getAttribute('data-ask'));
          sweep();
        };
        next.forEach(function (image) { image.onload = image.onerror = show; });
        next[0].src = pick.getAttribute('data-before');
        next[1].src = pick.getAttribute('data-after');
      });
    });
    whenSeen(stage, sweep);
  });

  // ---------- replay of a real job ----------
  all(document, '[data-replay]').forEach(function (root) {
    var ask = root.querySelector('[data-type]'), text = ask.textContent;
    var screen = root.querySelector('.replay-screen'), shots = all(screen, 'img'), cap = root.querySelector('.replay-cap');
    var thumbs = all(root, '.replay-thumb'), log = all(root, '.replay-log li'), button = root.querySelector('[data-replay-again]');
    var timers = [], playing = false;
    var at = function (ms, run) { timers.push(setTimeout(run, ms)); };
    var fetchAll = function () {
      shots.forEach(function (shot) {
        if (shot.getAttribute('data-src')) { shot.src = shot.getAttribute('data-src'); shot.removeAttribute('data-src'); }
      });
    };
    var show = function (i) {
      fetchAll();
      shots.forEach(function (shot, n) { shot.classList.toggle('is-on', n === i); });
      thumbs.forEach(function (thumb, n) { thumb.setAttribute('aria-pressed', String(n === i)); });
      cap.innerHTML = '';
      var number = document.createElement('b');
      number.textContent = (i + 1) + '/' + shots.length;
      cap.appendChild(number);
      cap.appendChild(document.createTextNode(thumbs[i].getAttribute('data-cap')));
    };
    // The whole sentence stays in the page; only the part not "typed" yet is transparent, so nothing jumps.
    var typed = function (n) {
      ask.textContent = text.slice(0, n);
      if (n >= text.length) return;
      var left = document.createElement('span');
      left.className = 'is-left';
      left.textContent = text.slice(n);
      ask.appendChild(left);
    };
    var end = function () {
      timers.forEach(clearTimeout);
      timers = [];
      playing = false;
      typed(text.length);
      root.classList.remove('is-playing');
      screen.classList.remove('is-drawing');
      button.textContent = 'Play again';
    };
    var play = function () {
      end();
      playing = true;
      fetchAll();
      button.textContent = 'Skip';
      log.concat(thumbs).forEach(function (el) { el.classList.remove('is-in'); });
      thumbs.forEach(function (thumb) { thumb.setAttribute('aria-pressed', 'false'); });
      root.classList.add('is-playing');
      var clock = 300;
      if (!calm) {
        for (var n = 0; n <= text.length; n += 2) at(clock + n * 17, typed.bind(null, n));
        at(clock + text.length * 17 + 20, typed.bind(null, text.length));
        typed(0);
        clock += text.length * 17;
      }
      log.forEach(function (line, i) { at(clock + 350 + i * 620, function () { line.classList.add('is-in'); }); });
      clock += 1150;
      shots.forEach(function (_, i) {
        at(clock + i * 1450, function () { screen.classList.add('is-drawing'); show(i); thumbs[i].classList.add('is-in'); });
      });
      at(clock + shots.length * 1450, end);
    };
    button.addEventListener('click', function () {
      if (!playing) { play(); return; }
      end();
      show(shots.length - 1);
    });
    thumbs.forEach(function (thumb, i) {
      thumb.addEventListener('click', function () { end(); show(i); });
    });
    whenSeen(screen, play);
  });

  // ---------- setup checklist ----------
  all(document, '[data-plug]').forEach(function (root) {
    var items = all(root, '.plug-steps li'), boxes = items.map(function (li) { return li.querySelector('input'); });
    var wires = all(root, '.plug-wire i'), nodes = all(root, '.plug-node'), say = root.querySelector('.plug-say');
    var first = say.innerHTML;
    var update = function () {
      var done = boxes.filter(function (box) { return box.checked; }).length, part = done / boxes.length;
      wires[0].style.setProperty('--fill', String(Math.min(1, part * 2)));
      wires[1].style.setProperty('--fill', String(Math.max(0, part * 2 - 1)));
      nodes[0].classList.toggle('is-on', done > 0);
      nodes[1].classList.toggle('is-on', part >= 0.5);
      nodes[2].classList.toggle('is-on', part === 1);
      var next = boxes.findIndex(function (box) { return !box.checked; });
      items.forEach(function (li, i) { li.classList.toggle('is-next', i === next); });
      root.classList.toggle('is-done', part === 1);
      if (part === 1) say.innerHTML = '<b>Connected.</b> Now give it <a href="#your-first-order">the first order</a>.';
      else if (done) say.textContent = done + ' of ' + boxes.length + ' done';
      else say.innerHTML = first;
    };
    boxes.forEach(function (box) { box.addEventListener('change', update); });
    update();
  });

  // The floating pictures give way a little when the mouse moves, as if nothing held them.
  if (!calm && window.matchMedia && window.matchMedia('(hover: hover)').matches) {
    all(document, '[data-orbit]').forEach(function (root) {
      var hero = root.closest('.ft-hero') || root;
      hero.addEventListener('pointermove', function (event) {
        var box = hero.getBoundingClientRect();
        root.style.setProperty('--mx', String(Math.round((0.5 - (event.clientX - box.left) / box.width) * 22)));
        root.style.setProperty('--my', String(Math.round((0.5 - (event.clientY - box.top) / box.height) * 18)));
      });
    });
  }

  // Short clips play by themselves while they are on the screen, but not for people who asked for calm pages.
  all(document, 'video[data-clip]').forEach(function (clip) {
    if (calm || !('IntersectionObserver' in window)) return;
    new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { var p = clip.play(); if (p && p.catch) p.catch(function () {}); } else clip.pause();
      });
    }, { threshold: 0.5 }).observe(clip);
  });
})();
