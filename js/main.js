/* ============================================================
   Subodh Kumar — Portfolio interactions (vanilla + GSAP)
   Real media from /work · lightbox · hover-play · parallax
   ============================================================ */
(function () {
  'use strict';

  var CAL_URL = 'https://calendly.com/subodhkumar/discovery-call';
  var M = window.MEDIA || { tiles: [], heroReels: [] };
  var REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var url = function (p) { return encodeURI(p); };

  /* ============================================================
     NAV
     ============================================================ */
  var nav = document.getElementById('nav');
  var navOn = false;
  function onScroll() {
    var s = window.scrollY > 30;
    if (s !== navOn) { navOn = s; nav.classList.toggle('scrolled', s); }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var burger = document.getElementById('burger');
  if (burger) {
    function setMenu(open) {
      nav.classList.toggle('open', open);
      document.body.classList.toggle('no-scroll', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    burger.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
    document.querySelectorAll('#navMobile a').forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
    window.addEventListener('resize', function () { if (window.innerWidth > 900) setMenu(false); });
  }

  /* ============================================================
     SCROLL PROGRESS BAR
     ============================================================ */
  (function () {
    var bar = document.getElementById('progress');
    if (!bar) return;
    var h = 0, queued = false;
    function measure() { h = document.documentElement.scrollHeight - window.innerHeight; }
    function paint() { queued = false; bar.style.transform = 'scaleX(' + (h > 0 ? window.scrollY / h : 0) + ')'; }
    function onScrollP() { if (!queued) { queued = true; requestAnimationFrame(paint); } }
    window.addEventListener('scroll', onScrollP, { passive: true });
    window.addEventListener('resize', function () { measure(); onScrollP(); });
    window.addEventListener('load', measure);
    measure(); paint();
  })();

  /* ============================================================
     VIDEO HOVER-PLAY  (lazy: src only attaches on hover)
     ============================================================ */
  function attachHoverPlay(box, src) {
    var vid = null, raf = null;
    function play() {
      if (REDUCED) return;
      if (!vid) {
        vid = document.createElement('video');
        vid.src = url(src);
        vid.muted = true; vid.loop = true; vid.playsInline = true;
        vid.setAttribute('playsinline', '');
        vid.className = 'hoverplay';
        box.appendChild(vid);
      }
      box.classList.add('is-playing');
      raf = setTimeout(function () { var p = vid.play(); if (p) p.catch(function () {}); }, 60);
    }
    function stop() {
      clearTimeout(raf);
      box.classList.remove('is-playing');
      if (vid) { vid.pause(); }
    }
    box.addEventListener('mouseenter', play);
    box.addEventListener('mouseleave', stop);
  }

  /* ============================================================
     LIGHTBOX  (video · image · gallery swiper)
     ============================================================ */
  var LB = (function () {
    var el = document.getElementById('lb');
    if (!el) return { open: function () {} };
    var stage = document.getElementById('lbStage');
    var counter = document.getElementById('lbCounter');
    var prevBtn = el.querySelector('.lb__prev');
    var nextBtn = el.querySelector('.lb__next');
    var closeBtn = el.querySelector('.lb__close');
    var mode = null, imgs = [], idx = 0;

    function clear() { while (stage.firstChild) stage.removeChild(stage.firstChild); }

    function renderImage() {
      clear();
      var fig = document.createElement('div');
      fig.className = 'lb__imgwrap';
      var im = document.createElement('img');
      im.className = 'lb__img';
      im.src = url(imgs[idx]);
      fig.appendChild(im);
      stage.appendChild(fig);
      counter.textContent = imgs.length > 1 ? (idx + 1) + ' / ' + imgs.length : '';
      var multi = imgs.length > 1;
      prevBtn.style.display = nextBtn.style.display = multi ? '' : 'none';
    }

    function go(d) { idx = (idx + d + imgs.length) % imgs.length; renderImage(); }

    function openVideo(src, title) {
      mode = 'video'; clear();
      prevBtn.style.display = nextBtn.style.display = 'none';
      counter.textContent = title || '';
      var v = document.createElement('video');
      v.src = url(src);
      v.controls = true; v.autoplay = true; v.loop = true; v.playsInline = true;
      v.setAttribute('playsinline', '');
      v.className = 'lb__video';
      stage.appendChild(v);
      show();
    }
    function openGallery(list, start) {
      mode = 'gallery'; imgs = list; idx = start || 0; renderImage(); show();
    }
    function openImage(src) { mode = 'image'; imgs = [src]; idx = 0; renderImage(); show(); }

    function show() {
      el.classList.add('open');
      el.setAttribute('aria-hidden', 'false');
      document.body.classList.add('no-scroll');
    }
    function close() {
      el.classList.remove('open');
      el.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('no-scroll');
      setTimeout(clear, 250);
    }

    closeBtn.addEventListener('click', close);
    prevBtn.addEventListener('click', function () { go(-1); });
    nextBtn.addEventListener('click', function () { go(1); });
    el.addEventListener('click', function (e) { if (e.target === el || e.target === stage) close(); });
    document.addEventListener('keydown', function (e) {
      if (!el.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      else if (mode === 'gallery') { if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowRight') go(1); }
    });
    /* touch swipe */
    var sx = 0;
    stage.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener('touchend', function (e) {
      if (mode !== 'gallery') return;
      var dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1);
    }, { passive: true });

    return { openVideo: openVideo, openGallery: openGallery, openImage: openImage };
  })();

  /* ============================================================
     RENDER: WORK GRID from manifest
     ============================================================ */
  (function () {
    var grid = document.getElementById('workGrid');
    if (!grid || !M.tiles.length) return;
    var CAT_LABEL = { video: 'VIDEO', saas: 'SAAS', motion: 'MOTION', social: 'DESIGN', carousel: 'CAROUSEL', fashion: 'FASHION' };

    M.tiles.forEach(function (t, i) {
      var fig = document.createElement('figure');
      fig.className = 'wtile reveal' + (t.type === 'gallery' ? ' wtile--gallery' : '');
      fig.setAttribute('data-cat', t.cat);
      fig.style.setProperty('--d', (i % 6) * 0.04 + 's');

      var media = document.createElement('div');
      media.className = 'wtile__media ' + (t.ratio === '16x9' ? 'r16x9' : 'r9x16');

      var img = document.createElement('img');
      img.className = 'wtile__img';
      img.loading = 'lazy';
      img.decoding = 'async';
      img.alt = t.title;
      img.src = url(t.type === 'video' ? t.poster : (t.type === 'gallery' ? t.cover : t.src));
      media.appendChild(img);

      var tag = document.createElement('span');
      tag.className = 'wtile__tag';
      tag.textContent = CAT_LABEL[t.cat] || t.cat.toUpperCase();
      media.appendChild(tag);

      if (t.type === 'video') {
        var play = document.createElement('span');
        play.className = 'wtile__play'; play.innerHTML = '&#9654;';
        media.appendChild(play);
        attachHoverPlay(media, t.src);
        fig.addEventListener('click', function () { LB.openVideo(t.src, t.title); });
      } else if (t.type === 'gallery') {
        var cnt = document.createElement('span');
        cnt.className = 'wtile__count'; cnt.innerHTML = '&#9783; ' + t.count;
        media.appendChild(cnt);
        fig.addEventListener('click', function () { LB.openGallery(t.images, 0); });
      } else {
        var z = document.createElement('span');
        z.className = 'wtile__zoom'; z.innerHTML = '&#43;';
        media.appendChild(z);
        fig.addEventListener('click', function () { LB.openImage(t.src); });
      }

      var cap = document.createElement('figcaption');
      cap.textContent = t.title;
      fig.appendChild(media);
      fig.appendChild(cap);
      grid.appendChild(fig);
    });

    /* filter */
    var btns = document.querySelectorAll('.wcat');
    var tiles = grid.querySelectorAll('.wtile');
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        btns.forEach(function (x) { x.classList.remove('is-active'); });
        b.classList.add('is-active');
        var cat = b.getAttribute('data-cat');
        tiles.forEach(function (t) {
          var show = cat === 'all' || t.getAttribute('data-cat') === cat;
          t.classList.toggle('is-hidden', !show);
        });
        if (window.ScrollTrigger) ScrollTrigger.refresh();
      });
    });
  })();

  /* ============================================================
     RENDER: HERO REEL WALL (real posters, hover-play, marquee)
     ============================================================ */
  (function () {
    var colA = document.getElementById('reelColA');
    var colB = document.getElementById('reelColB');
    if (!colA || !M.heroReels.length) return;
    var reels = M.heroReels;
    var half = Math.ceil(reels.length / 2);
    function fill(col, list) {
      list.concat(list).forEach(function (r) {
        var cell = document.createElement('div');
        cell.className = 'reel';
        var img = document.createElement('img');
        img.loading = 'lazy'; img.decoding = 'async'; img.src = url(r.poster); img.alt = r.title;
        cell.appendChild(img);
        var pl = document.createElement('span');
        pl.className = 'reel__play'; pl.innerHTML = '&#9654;';
        cell.appendChild(pl);
        attachHoverPlay(cell, r.src);
        cell.addEventListener('click', function () { LB.openVideo(r.src, r.title); });
        col.appendChild(cell);
      });
    }
    fill(colA, reels.slice(0, half));
    fill(colB, reels.slice(half));
  })();

  /* ============================================================
     RENDER: PROCESS "FINAL OUTPUT" tiles (real videos)
     ============================================================ */
  (function () {
    var wrap = document.getElementById('outputGrid');
    if (!wrap) return;
    var picks = [
      { src: 'work/starbucks.mp4', poster: 'assets/posters/starbucks.jpg', cap: 'Short Form Reel' },
      { src: 'work/Brand intro.mp4', poster: 'assets/posters/brand-intro.jpg', cap: 'Motion Graphics' },
      { src: 'work/fashion brand project/fashion brand reels.mp4', poster: 'assets/posters/fashion-reels.jpg', cap: 'Brand Story' }
    ];
    picks.forEach(function (p) {
      var fig = document.createElement('figure');
      fig.className = 'output__card';
      var box = document.createElement('div');
      box.className = 'wtile__media r9x16';
      var img = document.createElement('img');
      img.className = 'wtile__img'; img.loading = 'lazy'; img.decoding = 'async'; img.src = url(p.poster); img.alt = p.cap;
      box.appendChild(img);
      var play = document.createElement('span'); play.className = 'wtile__play'; play.innerHTML = '&#9654;';
      box.appendChild(play);
      attachHoverPlay(box, p.src);
      fig.addEventListener('click', function () { LB.openVideo(p.src, p.cap); });
      var cap = document.createElement('figcaption'); cap.textContent = p.cap;
      fig.appendChild(box); fig.appendChild(cap);
      wrap.appendChild(fig);
    });
  })();

  /* ============================================================
     HERO service pills auto-cycle
     ============================================================ */
  (function () {
    var pills = document.querySelectorAll('#heroServices .hsvc');
    if (!pills.length) return;
    var i = 0, timer;
    function set(n) { pills.forEach(function (p, k) { p.classList.toggle('is-active', k === n); }); i = n; }
    function loop() { timer = setInterval(function () { set((i + 1) % pills.length); }, 2600); }
    pills.forEach(function (p, k) {
      p.addEventListener('click', function () { clearInterval(timer); set(k); loop(); });
    });
    loop();
  })();

  /* ============================================================
     FAQ accordion
     ============================================================ */
  document.querySelectorAll('.faqitem').forEach(function (item) {
    var q = item.querySelector('.faqitem__q');
    var a = item.querySelector('.faqitem__a');
    q.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');
      document.querySelectorAll('.faqitem').forEach(function (other) {
        other.classList.remove('open');
        other.querySelector('.faqitem__q').setAttribute('aria-expanded', 'false');
        other.querySelector('.faqitem__a').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        q.setAttribute('aria-expanded', 'true');
        a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });

  /* ============================================================
     TESTIMONIAL carousel
     ============================================================ */
  (function () {
    var track = document.getElementById('tTrack');
    if (!track) return;
    var cards = track.children, dotsWrap = document.getElementById('tDots');
    var idx = 0, n = cards.length, timer;
    for (var i = 0; i < n; i++) (function (i) {
      var d = document.createElement('button');
      d.addEventListener('click', function () { go(i); rearm(); });
      dotsWrap.appendChild(d);
    })(i);
    var dots = dotsWrap.children;
    function render() {
      track.style.transform = 'translateX(' + (-idx * 100) + '%)';
      for (var i = 0; i < n; i++) dots[i].classList.toggle('active', i === idx);
    }
    function go(i) { idx = (i + n) % n; render(); }
    function rearm() { clearInterval(timer); timer = setInterval(function () { go(idx + 1); }, 6000); }
    document.getElementById('tPrev').addEventListener('click', function () { go(idx - 1); rearm(); });
    document.getElementById('tNext').addEventListener('click', function () { go(idx + 1); rearm(); });
    render(); rearm();
  })();

  /* ============================================================
     smooth-scroll anchors
     ============================================================ */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var y = target.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top: y, behavior: 'smooth' });
    });
  });

  /* ============================================================
     scrollspy
     ============================================================ */
  (function () {
    var links = [].slice.call(document.querySelectorAll('.nav__links a'));
    var map = links.map(function (l) {
      var t = document.querySelector(l.getAttribute('href'));
      return t ? { link: l, sec: t } : null;
    }).filter(Boolean);
    if (!map.length) return;
    var queued = false, last = null;
    function measure() {
      map.forEach(function (m) { m.top = m.sec.getBoundingClientRect().top + window.scrollY; });
    }
    function paint() {
      queued = false;
      var pos = window.scrollY + 120, cur = null;
      map.forEach(function (m) { if (m.top <= pos) cur = m; });
      if (cur === last) return;
      last = cur;
      links.forEach(function (l) { l.classList.remove('active'); });
      if (cur) cur.link.classList.add('active');
    }
    function spy() { if (!queued) { queued = true; requestAnimationFrame(paint); } }
    window.addEventListener('scroll', spy, { passive: true });
    window.addEventListener('resize', function () { measure(); spy(); });
    window.addEventListener('load', function () { measure(); spy(); });
    measure(); paint();
  })();

  /* ============================================================
     Calendly triggers
     ============================================================ */
  document.querySelectorAll('[data-calendly]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      if (window.Calendly && window.Calendly.initPopupWidget) window.Calendly.initPopupWidget({ url: CAL_URL });
      else window.open(CAL_URL, '_blank');
    });
  });

  /* ============================================================
     CUSTOM CURSOR (desktop, pointer-fine only)
     ============================================================ */
  (function () {
    if (REDUCED || !window.matchMedia('(pointer:fine)').matches) return;
    var dot = document.getElementById('cursorDot');
    var ring = document.getElementById('cursorRing');
    if (!dot || !ring) return;
    var mx = 0, my = 0, rx = 0, ry = 0, seen = false;
    document.addEventListener('mousemove', function (e) {
      mx = e.clientX; my = e.clientY;
      if (!seen) { seen = true; rx = mx; ry = my; document.body.classList.add('has-cursor'); } // reveal on first move, no fly-in from 0,0
    }, { passive: true });
    (function raf() {
      dot.style.transform = 'translate(' + mx + 'px,' + my + 'px)';
      rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
      ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px)';
      requestAnimationFrame(raf);
    })();
    document.addEventListener('mouseover', function (e) {
      if (e.target.closest('a,button,.wtile,.svc,.ptier,.reel,.hsvc,.faqitem__q')) ring.classList.add('grow');
    });
    document.addEventListener('mouseout', function (e) {
      if (e.target.closest('a,button,.wtile,.svc,.ptier,.reel,.hsvc,.faqitem__q')) ring.classList.remove('grow');
    });
  })();

  /* ============================================================
     3D TILT on cards
     ============================================================ */
  (function () {
    if (REDUCED || !window.matchMedia('(pointer:fine)').matches) return;
    document.querySelectorAll('[data-tilt]').forEach(function (card) {
      var max = 8, r = null, queued = false, lx = 0, ly = 0;
      card.style.willChange = 'transform';
      card.addEventListener('mouseenter', function () { r = card.getBoundingClientRect(); });
      card.addEventListener('mousemove', function (e) {
        if (!r) r = card.getBoundingClientRect();
        lx = e.clientX; ly = e.clientY;
        if (queued) return;
        queued = true;
        requestAnimationFrame(function () {
          queued = false;
          var px = (lx - r.left) / r.width - 0.5;
          var py = (ly - r.top) / r.height - 0.5;
          card.style.transform = 'perspective(800px) rotateY(' + (px * max) + 'deg) rotateX(' + (-py * max) + 'deg) translateY(-4px)';
        });
      });
      card.addEventListener('mouseleave', function () { r = null; card.style.transform = ''; });
    });
  })();

  /* ============================================================
     MAGNETIC buttons
     ============================================================ */
  (function () {
    if (REDUCED || !window.matchMedia('(pointer:fine)').matches) return;
    document.querySelectorAll('[data-magnetic]').forEach(function (btn) {
      var r = null, queued = false, lx = 0, ly = 0;
      btn.addEventListener('mouseenter', function () { r = btn.getBoundingClientRect(); });
      btn.addEventListener('mousemove', function (e) {
        if (!r) r = btn.getBoundingClientRect();
        lx = e.clientX; ly = e.clientY;
        if (queued) return;
        queued = true;
        requestAnimationFrame(function () {
          queued = false;
          btn.style.transform = 'translate(' + ((lx - r.left - r.width / 2) * 0.25) + 'px,' + ((ly - r.top - r.height / 2) * 0.35) + 'px)';
        });
      });
      btn.addEventListener('mouseleave', function () { r = null; btn.style.transform = ''; });
    });
  })();

  /* ============================================================
     GSAP : scroll reveal, parallax, char reveal, count-up
     Falls back to CSS .reveal if GSAP absent.
     ============================================================ */
  function fallbackReveal() {
    var els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) { els.forEach(function (el) { el.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (el) { io.observe(el); });
  }

  function initGSAP() {
    if (!window.gsap || REDUCED) { fallbackReveal(); return; }
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    /* hero intro */
    var heroBits = ['.hero__badge', '.hero__title', '.hero__sub', '.hero__services', '.hero__cta', '.hero__stats']
      .map(function (s) { return document.querySelector(s); }).filter(Boolean);
    gsap.set(heroBits, { y: 28, opacity: 0 });
    gsap.to(heroBits, { y: 0, opacity: 1, duration: 0.9, stagger: 0.1, ease: 'power3.out', delay: 0.15 });
    var rwIn = document.getElementById('reelwall');
    if (rwIn) { gsap.set(rwIn, { opacity: 0, x: 40 }); gsap.to(rwIn, { opacity: 1, x: 0, duration: 1.1, ease: 'power3.out', delay: 0.4 }); }

    /* reveal (batch, staggered) — fires entering from EITHER direction so
       scrolling up into not-yet-revealed content (e.g. page restored at bottom)
       still animates in instead of staying invisible. */
    gsap.set('.reveal', { y: 40, opacity: 0 });
    function showReveal(els) {
      gsap.to(els, { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: 'power3.out', overwrite: true });
    }
    ScrollTrigger.batch('.reveal', {
      start: 'top 88%',
      onEnter: showReveal,
      onEnterBack: showReveal,
      once: true
    });
    /* anything already in/above the viewport on load reveals immediately */
    var vh = window.innerHeight;
    document.querySelectorAll('.reveal').forEach(function (el) {
      if (el.getBoundingClientRect().top < vh * 0.88) gsap.set(el, { y: 0, opacity: 1 });
    });

    /* char-split reveal on headings */
    document.querySelectorAll('[data-split]').forEach(function (h) {
      var words = h.textContent.trim().split(' ');
      h.innerHTML = words.map(function (w) {
        return '<span class="word"><span class="word__i">' + w + '</span></span>';
      }).join(' ');
      var inner = h.querySelectorAll('.word__i');
      gsap.set(inner, { yPercent: 110 });
      gsap.to(inner, {
        yPercent: 0, duration: 0.9, ease: 'power4.out', stagger: 0.06,
        scrollTrigger: { trigger: h, start: 'top 85%', once: true }
      });
    });

    /* parallax layers */
    document.querySelectorAll('[data-parallax]').forEach(function (el) {
      var speed = parseFloat(el.getAttribute('data-parallax')) || 0.2;
      gsap.fromTo(el,
        { yPercent: -speed * 50 },
        {
          yPercent: speed * 50, ease: 'none',
          scrollTrigger: {
            trigger: el.closest('section') || el,
            start: 'top bottom', end: 'bottom top',
            scrub: 0.6, invalidateOnRefresh: true
          }
        });
    });

    /* hero reel wall drifts on scroll */
    var rw = document.getElementById('reelwall');
    if (rw) gsap.to(rw, { yPercent: -10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.6 } });

    /* count-up stats */
    document.querySelectorAll('[data-count]').forEach(function (el) {
      var end = parseFloat(el.getAttribute('data-count'));
      var suf = el.getAttribute('data-suffix') || '';
      var pre = el.getAttribute('data-prefix') || '';
      var obj = { v: 0 };
      gsap.to(obj, {
        v: end, duration: 1.6, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        onUpdate: function () { el.textContent = pre + Math.round(obj.v) + suf; }
      });
    });

    /* pricing featured subtle float */
    ScrollTrigger.refresh();
  }

  /* ============================================================
     INTERACTIVE HOVER LIST — cursor-following image, swaps per row,
     hides when cursor leaves the whole container.
     ============================================================ */
  (function () {
    var list = document.getElementById('ilist');
    var follow = document.getElementById('ifollow');
    var img = document.getElementById('ifollowImg');
    if (!list || !follow || !img) return;
    if (!matchMedia('(pointer:fine)').matches) return; // skip on touch

    var rows = [].slice.call(list.querySelectorAll('.irow'));
    var tx = 0, ty = 0, cx = 0, cy = 0, raf = null, active = false;

    // preload images for instant swap
    rows.forEach(function (r) {
      var s = r.getAttribute('data-img');
      if (s) { var p = new Image(); p.src = url(s); }
    });

    function loop() {
      cx += (tx - cx) * 0.16;
      cy += (ty - cy) * 0.16;
      follow.style.left = cx + 'px';
      follow.style.top = cy + 'px';
      raf = active ? requestAnimationFrame(loop) : null;
    }

    list.addEventListener('mousemove', function (e) {
      tx = e.clientX; ty = e.clientY;
      if (!raf) { cx = tx; cy = ty; loop(); }
    });

    rows.forEach(function (row) {
      row.addEventListener('mouseenter', function () {
        var src = row.getAttribute('data-img');
        if (src) {
          img.src = url(src);
          img.classList.remove('ifollow__pop'); void img.offsetWidth; img.classList.add('ifollow__pop');
        }
        follow.classList.add('show');
        rows.forEach(function (r) { if (r !== row) r.classList.add('dim'); });
      });
      // click → jump to work + activate matching filter
      row.addEventListener('click', function () {
        var cat = row.getAttribute('data-cat');
        var btn = cat && document.querySelector('.wcat[data-cat="' + cat + '"]');
        if (btn) setTimeout(function () { btn.click(); }, 350);
      });
    });

    list.addEventListener('mouseenter', function () { active = true; if (!raf) loop(); });
    list.addEventListener('mouseleave', function () {
      active = false;
      follow.classList.remove('show');
      rows.forEach(function (r) { r.classList.remove('dim'); });
    });
  })();

  /* keep .ifollow scale transform working alongside JS translate:
     translate handled inline; show/pop handled by CSS classes on parent/img */

  if (document.readyState === 'complete') initGSAP();
  else window.addEventListener('load', initGSAP);

})();
