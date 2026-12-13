/* ============================================================
   case-study.js — shared runtime for every projects/*.html page.

   Owns:
   - PROJECT manifest (single source of truth for slug → metadata)
   - <link rel="prev"> / <link rel="next"> based on manifest order
   - JSON-LD CreativeWork emission per page (auto-detects current slug)
   - Up-next card rendering into [data-up-next]
   - Reading-progress bar into [data-reading-progress]

   Each case-study HTML file:
   - Sets <body data-slug="..."> matching one of the slugs below.
   - Includes <div data-reading-progress></div> right after <body>.
   - Includes <div data-up-next></div> where the next-up cards should go.
   - Loads this file with <script src="case-study.js" defer></script>.
   ============================================================ */

(function () {
  'use strict';

  // ─── manifest ─────────────────────────────────────────────
  // Order matters — drives prev/next + default up-next pairing.
  var SITE_ORIGIN = 'https://wrbell.github.io';

  var PROJECTS = [
    {
      slug: 'stark-translate',
      title: 'stark-translate',
      kicker: 'Personal · 2026',
      blurb: 'Live EN\u2192ES church captions. On-device Parakeet/Whisper + Marian/Gemma 4 on MLX.',
      tagline: 'On-device English-to-Spanish live captions — Parakeet/Whisper speech recognition and Marian/Gemma 4 translation on Apple MLX; median 1.2 s from end of speech to final translation.',
      datePublished: '2026-02-08',
      keywords: ['speech-to-text', 'whisper', 'marianmt', 'translation', 'python']
    },
    {
      slug: 'w26-cobot-axis',
      title: 'w26-cobot-axis',
      kicker: 'ME 472 · W\u201926',
      blurb: 'UR30 7th axis. RTDE \u2194 Klipper bridge on an RP2040.',
      tagline: 'UR30 7th axis for metal paste dispensing — RTDE bridge to Klipper on SKR Pico (RP2040).',
      datePublished: '2026-01-01',
      keywords: ['cobot', 'ur30', 'rtde', 'klipper', 'rp2040', 'mechatronics']
    },
    {
      slug: 'fast-fem',
      title: 'fast-fem',
      kicker: 'Self-study \u00b7 2024\u201325',
      blurb: 'ANSYS \u00d7 analytic parity lab. Every sim validated.',
      tagline: 'Accelerated FEA self-study. Every ANSYS run validated against an analytic hand-calc.',
      datePublished: '2024-09-01',
      keywords: ['fea', 'ansys', 'analytical', 'mechanics-of-materials']
    },
    {
      slug: 'me440-vibrations',
      title: 'me440-vibrations',
      kicker: 'ME 440 \u00b7 W\u201926',
      blurb: 'LS-DYNA phone-drop FEA. Fracture at ~8.3 ft.',
      tagline: 'Chemically-strengthened glass panel drop study — LS-DYNA explicit dynamics with MAT_280 element deletion.',
      datePublished: '2026-03-01',
      keywords: ['ls-dyna', 'explicit-dynamics', 'fea', 'drop-test', 'modal-analysis']
    },
    {
      slug: 'me379-fluids-lab',
      title: 'me379-fluids-lab',
      kicker: 'ME 379 \u00b7 Fluids Lab',
      blurb: 'NACA 0015 VG study. Sting balance + 168-test pipeline.',
      tagline: 'Delta vortex generators on a NACA 0015 — custom sting balance DAQ, 59-run matrix, CL–α polars vs. Tebbiche (2015).',
      datePublished: '2026-04-01',
      keywords: ['fluid-mechanics', 'aerodynamics', 'daq', 'python', 'experimental']
    },
    {
      slug: 'me4301-cfd',
      title: 'me4301-cfd',
      kicker: 'ME 4301 · CFD',
      blurb: '1-D nonlinear PDE solver in Fortran 90. 7-grid convergence study.',
      tagline: 'Nonlinear convection–diffusion solver in Fortran 90 — MacCormack predictor–corrector, second order measured on a smooth window, 25 runs across 7 nested grids.',
      datePublished: '2026-09-18',
      keywords: ['cfd', 'fortran', 'maccormack', 'grid-convergence', 'numerical-methods', 'python']
    },
    {
      slug: 'me4671-senior-design',
      title: 'me4671-senior-design',
      kicker: 'ME 4671 · Senior Design',
      blurb: 'TBD',
      tagline: 'TBD',
      datePublished: '2026-12-08',
      keywords: ['senior-design', 'quadrotor', 'px4', 'controls']
    },

  ];

  function bySlug(slug) {
    for (var i = 0; i < PROJECTS.length; i++) {
      if (PROJECTS[i].slug === slug) return PROJECTS[i];
    }
    return null;
  }

  function indexOfSlug(slug) {
    for (var i = 0; i < PROJECTS.length; i++) {
      if (PROJECTS[i].slug === slug) return i;
    }
    return -1;
  }

  // ─── 1 · prev / next links + canonical neighbors ──────────
  function emitNavLinks(slug) {
    var i = indexOfSlug(slug);
    if (i < 0) return;
    var head = document.head;
    var prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
    var next = PROJECTS[(i + 1) % PROJECTS.length];

    var lp = document.createElement('link');
    lp.rel = 'prev';
    lp.href = SITE_ORIGIN + '/projects/' + prev.slug + '.html';
    head.appendChild(lp);

    var ln = document.createElement('link');
    ln.rel = 'next';
    ln.href = SITE_ORIGIN + '/projects/' + next.slug + '.html';
    head.appendChild(ln);
  }

  // ─── 2 · JSON-LD CreativeWork ─────────────────────────────
  function emitJsonLd(slug) {
    var p = bySlug(slug);
    if (!p) return;
    var data = {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      'name': p.title,
      'headline': p.tagline,
      'description': p.tagline,
      'url': SITE_ORIGIN + '/projects/' + p.slug + '.html',
      'datePublished': p.datePublished,
      'keywords': p.keywords.join(', '),
      'inLanguage': 'en',
      'author': {
        '@type': 'Person',
        'name': 'Willem Bell',
        'url': SITE_ORIGIN + '/'
      },
      'isPartOf': {
        '@type': 'WebSite',
        'name': 'wrbell.eng',
        'url': SITE_ORIGIN + '/'
      }
    };
    var s = document.createElement('script');
    s.type = 'application/ld+json';
    s.textContent = JSON.stringify(data);
    document.head.appendChild(s);
  }

  // ─── 3 · up-next cards ────────────────────────────────────
  function renderUpNext(slug) {
    var mount = document.querySelector('[data-up-next]');
    if (!mount) return;
    var i = indexOfSlug(slug);
    if (i < 0) return;
    // Prefer the next two in manifest order, wrapping around.
    var a = PROJECTS[(i + 1) % PROJECTS.length];
    var b = PROJECTS[(i + 2) % PROJECTS.length];

    function card(p) {
      var el = document.createElement('a');
      el.className = 'nx-card';
      el.href = './' + p.slug + '.html';
      var k = document.createElement('div');
      k.className = 'k';
      k.textContent = p.kicker;
      var h = document.createElement('h3');
      h.textContent = p.title + ' \u2192';
      var pp = document.createElement('p');
      pp.textContent = p.blurb;
      el.appendChild(k);
      el.appendChild(h);
      el.appendChild(pp);
      return el;
    }

    var head = document.createElement('div');
    head.className = 'nx-head';
    head.innerHTML = '// up <b>next</b>';

    var grid = document.createElement('div');
    grid.className = 'nx-grid';
    grid.appendChild(card(a));
    grid.appendChild(card(b));

    mount.appendChild(head);
    mount.appendChild(grid);
  }

  // ─── 4 · reading-progress bar ─────────────────────────────
  function bindProgress() {
    var bar = document.querySelector('[data-reading-progress]');
    if (!bar) return;

    function update() {
      var doc = document.documentElement;
      var scrolled = doc.scrollTop || document.body.scrollTop;
      var max = (doc.scrollHeight - doc.clientHeight);
      var pct = max > 0 ? Math.min(100, Math.max(0, (scrolled / max) * 100)) : 0;
      bar.style.transform = 'scaleX(' + (pct / 100).toFixed(4) + ')';
    }

    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        update();
        ticking = false;
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
  }

  // ─── 5 · play looping figure videos while they are on screen ──
  // Motion is opt-out at the OS level: nothing autoplays unless the user has
  // explicitly expressed *no* preference against motion.
  //
  // Native controls are the pause mechanism (WCAG 2.2.2) and they are attached
  // the moment a clip can move — on first play, when autoplay is refused, or
  // straight away when reduced motion means starting by hand is the only way to
  // see it. They are not in the markup because a parse-time `controls`
  // attribute makes WebKit preload media-control artwork that headless builds
  // ship without, which floods the console with load errors on every
  // high-DPI viewport.
  function armControls(video) {
    if (!video.controls) video.controls = true;
  }

  function bindVideoAutoplay() {
    var videos = document.querySelectorAll('video[data-autoplay]');
    if (!videos.length) return;

    var motionOk = false;
    try {
      motionOk = !!(window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: no-preference)').matches);
    } catch (e) {
      motionOk = false;
    }

    var i;
    if (!motionOk || typeof window.IntersectionObserver !== 'function') {
      for (i = 0; i < videos.length; i++) armControls(videos[i]);
      return;
    }

    for (i = 0; i < videos.length; i++) {
      videos[i].addEventListener('play', function () { armControls(this); });
    }

    function resume(el) {
      var played = el.play();
      // Safari/Firefox reject when playback is blocked; swallow it so the page
      // never logs an unhandled rejection, and hand the user the controls
      // instead so the clip is still reachable.
      if (played && typeof played.catch === 'function') {
        played.catch(function () { armControls(el); });
      }
    }

    var io = new IntersectionObserver(function (entries) {
      for (var k = 0; k < entries.length; k++) {
        var entry = entries[k];
        if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
          resume(entry.target);
        } else if (!entry.target.paused) {
          entry.target.pause();
        }
      }
    }, { threshold: [0, 0.5] });

    for (i = 0; i < videos.length; i++) io.observe(videos[i]);
  }

  // ─── boot ────────────────────────────────────────────────
  function bindKeyboardNav(slug) {
    var i = indexOfSlug(slug);
    if (i < 0) return;
    var prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
    var next = PROJECTS[(i + 1) % PROJECTS.length];

    document.addEventListener('keydown', function (e) {
      // Don't intercept when user is typing or holding modifiers.
      if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
      var t = e.target;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;

      if (e.key === 'ArrowLeft') {
        window.location.href = './' + prev.slug + '.html';
      } else if (e.key === 'ArrowRight') {
        window.location.href = './' + next.slug + '.html';
      }
    });
  }

  function boot() {
    var slug = (document.body && document.body.getAttribute('data-slug')) || '';
    if (!slug) return;
    emitNavLinks(slug);
    emitJsonLd(slug);
    renderUpNext(slug);
    bindProgress();
    bindKeyboardNav(slug);
    bindVideoAutoplay();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
