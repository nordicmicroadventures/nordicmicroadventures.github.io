// Nordic Micro Adventures – mobile menu
document.addEventListener('DOMContentLoaded', function () {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      nav.classList.toggle('open');
    });
  }
});

/* ==== Foto-lightbox (automatisch voor alle foto's op de pagina) ==== */
(function () {
  'use strict';
  if (window.__sblbLoaded) return;
  window.__sblbLoaded = true;

  var T = {
    nl: { dialog: 'Foto op groot formaat', close: 'Sluiten', prev: 'Vorige foto', next: 'Volgende foto', open: 'Vergroot foto' },
    en: { dialog: 'Enlarged photo', close: 'Close', prev: 'Previous photo', next: 'Next photo', open: 'Enlarge photo' },
    de: { dialog: 'Foto in Großformat', close: 'Schließen', prev: 'Vorheriges Foto', next: 'Nächstes Foto', open: 'Foto vergrößern' },
    da: { dialog: 'Foto i stort format', close: 'Luk', prev: 'Forrige foto', next: 'Næste foto', open: 'Forstør foto' },
    fr: { dialog: 'Photo en grand format', close: 'Fermer', prev: 'Photo précédente', next: 'Photo suivante', open: 'Agrandir la photo' },
    sv: { dialog: 'Foto i stort format', close: 'Stäng', prev: 'Föregående foto', next: 'Nästa foto', open: 'Förstora foto' },
    no: { dialog: 'Foto i stort format', close: 'Lukk', prev: 'Forrige bilde', next: 'Neste bilde', open: 'Forstørr bilde' }
  };
  var lang = (document.documentElement.getAttribute('lang') || 'nl').toLowerCase().slice(0, 2);
  var L = T[lang] || T.nl;

  var CSS = [
    '.sblb-zoom{cursor:zoom-in}',
    '.sblb-zoom:focus-visible{outline:3px solid rgba(200,122,75,.9);outline-offset:3px}',
    '.sblb{position:fixed;inset:0;z-index:5000;display:flex;align-items:center;justify-content:center;',
    'background:rgba(15,18,16,0.92);opacity:0;visibility:hidden;transition:opacity .22s ease,visibility 0s linear .22s;',
    'padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);',
    '-webkit-tap-highlight-color:transparent;overscroll-behavior:contain;touch-action:none}',
    '.sblb.is-open{opacity:1;visibility:visible;transition:opacity .22s ease,visibility 0s}',
    '.sblb[hidden]{display:none}',
    '.sblb-stage{display:flex;flex-direction:column;align-items:center;justify-content:center;max-width:100%;max-height:100%;pointer-events:none}',
    '.sblb-img{display:block;max-width:min(92vw,1400px);max-height:calc(100vh - 150px);max-height:calc(100dvh - 150px);width:auto;height:auto;',
    'border-radius:10px;box-shadow:0 24px 70px rgba(0,0,0,.55);pointer-events:auto;user-select:none;-webkit-user-drag:none;',
    'opacity:0;transform:scale(.985);transition:opacity .2s ease,transform .25s ease;background:rgba(255,255,255,.04)}',
    '.sblb-img.is-ready{opacity:1;transform:none}',
    '.sblb-img.is-switching{opacity:.35;transition:opacity .12s ease}',
    '.sblb-meta{pointer-events:none;margin-top:14px;max-width:min(92vw,900px);text-align:center;color:rgba(255,255,255,.92);',
    'font-size:.95rem;line-height:1.45;padding:0 8px}',
    '.sblb-caption{margin:0}',
    '.sblb-caption:empty{display:none}',
    '.sblb-count{margin-top:4px;font-size:.8rem;letter-spacing:.08em;color:rgba(255,255,255,.6);font-variant-numeric:tabular-nums}',
    '.sblb-btn{position:absolute;width:46px;height:46px;border-radius:50%;border:1px solid rgba(255,255,255,.22);',
    'background:rgba(255,255,255,.12);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;',
    'transition:background .15s ease,transform .15s ease;backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px)}',
    '.sblb-btn:hover{background:rgba(255,255,255,.26)}',
    '.sblb-btn:focus-visible{outline:2px solid #fff;outline-offset:2px}',
    '.sblb-btn[hidden]{display:none}',
    '.sblb-btn svg{width:22px;height:22px;display:block;pointer-events:none}',
    '.sblb-close{top:max(16px,env(safe-area-inset-top));right:max(16px,env(safe-area-inset-right))}',
    '.sblb-prev{left:max(14px,env(safe-area-inset-left));top:50%;margin-top:-23px}',
    '.sblb-next{right:max(14px,env(safe-area-inset-right));top:50%;margin-top:-23px}',
    'body.sblb-locked{overflow:hidden!important}',
    'body.sblb-locked .wa-float{display:none!important}',
    '@media (max-width:760px){',
    '.sblb-img{max-width:96vw;max-height:calc(100vh - 210px);max-height:calc(100dvh - 210px);border-radius:8px}',
    '.sblb-btn{width:42px;height:42px}',
    '.sblb-prev,.sblb-next{top:auto;bottom:max(18px,env(safe-area-inset-bottom));margin-top:0}',
    '.sblb-prev{left:calc(50% - 58px)}',
    '.sblb-next{right:calc(50% - 58px)}',
    '.sblb-meta{margin-top:12px;font-size:.9rem;padding:0 14px}',
    '}',
    '@media (prefers-reduced-motion:reduce){.sblb,.sblb-img{transition:none!important}}'
  ].join('');

  var ICON = {
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>'
  };

  var SKIP_CLOSEST = '.sblb, .lightbox, #lightbox, .route-photo-btn, .leaflet-container, .leaflet-pane, header, .site-header, .nav, footer, .logo, .wa-float, [data-no-lightbox]';
  var MIN_SIDE = 80;
  var BG_SELECTOR = '.gallery-item, .model-card-img, .tip-card-img';

  var items = [];      // { el, src, caption }
  var index = 0;
  var overlay, imgEl, capEl, countEl, btnClose, btnPrev, btnNext;
  var lastFocus = null;
  var isOpen = false;
  var scrollY = 0;
  var hideTimer = null;

  function injectStyle() {
    if (document.getElementById('sblb-style')) return;
    var st = document.createElement('style');
    st.id = 'sblb-style';
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  function clean(s) { return (s || '').replace(/\s+/g, ' ').trim(); }

  function captionFor(el) {
    var fig = el.closest('figure');
    if (fig) {
      var fc = fig.querySelector('figcaption');
      if (fc && clean(fc.textContent)) return clean(fc.textContent);
    }
    var cap = el.querySelector && el.querySelector('.gallery-caption');
    if (cap && clean(cap.textContent)) return clean(cap.textContent);
    if (el.tagName === 'IMG') {
      var alt = clean(el.getAttribute('alt'));
      if (alt.length > 2 && !/\.(jpe?g|png|webp|gif)$/i.test(alt)) return alt;
    }
    if (el.getAttribute('data-sblb-label') === '1') return '';
    return clean(el.getAttribute('aria-label'));
  }

  function bgUrl(el) {
    var bg = el.style.backgroundImage || getComputedStyle(el).backgroundImage || '';
    var m = bg.match(/url\((['"]?)(.*?)\1\)/);
    return m ? m[2] : '';
  }

  function bigEnough(el) {
    var r = el.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) return true; // hidden (e.g. tab/filter); size checked on click
    return Math.min(r.width, r.height) >= MIN_SIDE;
  }

  function eligibleImg(img) {
    if (img.closest(SKIP_CLOSEST)) return false;
    var src = img.currentSrc || img.getAttribute('src') || '';
    if (!src || /\.svg(\?|#|$)/i.test(src) || /^data:image\/svg/i.test(src)) return false;
    if (/logo|icon|favicon/i.test(src) || /logo|icon/i.test(img.className || '')) return false;
    var a = img.closest('a[href]');
    if (a && !/\.(jpe?g|png|webp|gif|avif)(\?|#|$)/i.test(a.getAttribute('href') || '')) return false;
    if (img.getAttribute('aria-hidden') === 'true') return false;
    return bigEnough(img);
  }

  function eligibleBg(el) {
    if (el.closest(SKIP_CLOSEST) || el.closest('a[href]')) return false;
    if (!bgUrl(el)) return false;
    return bigEnough(el);
  }

  function mark(el) {
    if (el.classList.contains('sblb-zoom')) return;
    el.classList.add('sblb-zoom');
    if (!el.hasAttribute('tabindex') && el.tagName !== 'BUTTON' && el.tagName !== 'A') el.setAttribute('tabindex', '0');
    if (!el.hasAttribute('role') && el.tagName !== 'BUTTON' && el.tagName !== 'A') el.setAttribute('role', 'button');
    if (!el.hasAttribute('aria-label')) {
      var c = captionFor(el);
      el.setAttribute('aria-label', c ? L.open + ': ' + c : L.open);
      el.setAttribute('data-sblb-label', '1');
    }
  }

  function unmark(el) {
    if (!el.classList.contains('sblb-zoom')) return;
    el.classList.remove('sblb-zoom');
  }

  function scan() {
    var imgs = document.querySelectorAll('img');
    for (var i = 0; i < imgs.length; i++) {
      if (eligibleImg(imgs[i])) mark(imgs[i]); else unmark(imgs[i]);
    }
    var bgs = document.querySelectorAll(BG_SELECTOR);
    for (var j = 0; j < bgs.length; j++) {
      if (eligibleBg(bgs[j])) mark(bgs[j]); else unmark(bgs[j]);
    }
  }

  function collect() {
    items = [];
    var els = document.querySelectorAll('.sblb-zoom');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      var src = el.tagName === 'IMG' ? (el.currentSrc || el.src) : bgUrl(el);
      if (!src) continue;
      items.push({ el: el, src: src, caption: captionFor(el) });
    }
  }

  function build() {
    if (overlay) return;
    overlay = document.createElement('div');
    overlay.className = 'sblb';
    overlay.id = 'sblb';
    overlay.hidden = true;
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', L.dialog);
    overlay.innerHTML =
      '<button type="button" class="sblb-btn sblb-close" aria-label="' + L.close + '">' + ICON.close + '</button>' +
      '<button type="button" class="sblb-btn sblb-prev" aria-label="' + L.prev + '">' + ICON.prev + '</button>' +
      '<div class="sblb-stage">' +
        '<img class="sblb-img" alt="" draggable="false">' +
        '<div class="sblb-meta" aria-live="polite"><p class="sblb-caption"></p><div class="sblb-count"></div></div>' +
      '</div>' +
      '<button type="button" class="sblb-btn sblb-next" aria-label="' + L.next + '">' + ICON.next + '</button>';
    document.body.appendChild(overlay);
    imgEl = overlay.querySelector('.sblb-img');
    capEl = overlay.querySelector('.sblb-caption');
    countEl = overlay.querySelector('.sblb-count');
    btnClose = overlay.querySelector('.sblb-close');
    btnPrev = overlay.querySelector('.sblb-prev');
    btnNext = overlay.querySelector('.sblb-next');

    btnClose.addEventListener('click', close);
    btnPrev.addEventListener('click', function (e) { e.stopPropagation(); go(-1); });
    btnNext.addEventListener('click', function (e) { e.stopPropagation(); go(1); });
    overlay.addEventListener('click', function (e) {
      if (e.target === imgEl || e.target.closest('.sblb-btn')) return;
      close();
    });

    var tx = 0, ty = 0, tt = 0, tracking = false;
    overlay.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1) { tracking = false; return; }
      tracking = true; tx = e.touches[0].clientX; ty = e.touches[0].clientY; tt = Date.now();
    }, { passive: true });
    overlay.addEventListener('touchend', function (e) {
      if (!tracking) return;
      tracking = false;
      var t = e.changedTouches[0];
      var dx = t.clientX - tx, dy = t.clientY - ty;
      if (Date.now() - tt > 800) return;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) {
        swiped = true;
        setTimeout(function () { swiped = false; }, 400);
        go(dx < 0 ? 1 : -1);
      } else if (dy > 90 && Math.abs(dy) > Math.abs(dx) * 1.5) {
        swiped = true;
        setTimeout(function () { swiped = false; }, 400);
        close();
      }
    }, { passive: true });
  }
  var swiped = false;

  function render(dir) {
    var it = items[index];
    if (!it) return;
    var many = items.length > 1;
    btnPrev.hidden = !many;
    btnNext.hidden = !many;
    countEl.textContent = many ? (index + 1) + ' / ' + items.length : '';
    countEl.hidden = !many;
    capEl.textContent = it.caption || '';
    imgEl.alt = it.caption || '';
    var src = it.src;
    if (imgEl.getAttribute('src') === src && imgEl.complete) {
      imgEl.classList.remove('is-switching');
      imgEl.classList.add('is-ready');
    } else {
      if (imgEl.classList.contains('is-ready')) imgEl.classList.add('is-switching');
      var pre = new Image();
      pre.onload = pre.onerror = function () {
        if (items[index] !== it) return;
        imgEl.src = src;
        imgEl.classList.remove('is-switching');
        imgEl.classList.add('is-ready');
      };
      pre.src = src;
    }
    if (many) {
      [1, -1].forEach(function (d) {
        var n = items[(index + d + items.length) % items.length];
        if (n) { var p = new Image(); p.src = n.src; }
      });
    }
  }

  function go(step) {
    if (items.length < 2) return;
    index = (index + step + items.length) % items.length;
    render(step);
  }

  function lockScroll() {
    scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
    var sbw = window.innerWidth - document.documentElement.clientWidth;
    document.body.classList.add('sblb-locked');
    if (sbw > 0) document.body.style.paddingRight = sbw + 'px';
  }
  function unlockScroll() {
    document.body.classList.remove('sblb-locked');
    document.body.style.paddingRight = '';
  }

  function open(el) {
    scan();
    collect();
    index = -1;
    for (var i = 0; i < items.length; i++) if (items[i].el === el) { index = i; break; }
    if (index < 0) {
      var src = el.tagName === 'IMG' ? (el.currentSrc || el.src) : bgUrl(el);
      if (!src) return;
      items.push({ el: el, src: src, caption: captionFor(el) });
      index = items.length - 1;
    }
    build();
    if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; }
    lastFocus = el;
    imgEl.classList.remove('is-ready', 'is-switching');
    overlay.hidden = false;
    lockScroll();
    render(0);
    void overlay.offsetWidth;
    overlay.classList.add('is-open');
    isOpen = true;
    btnClose.focus({ preventScroll: true });
  }

  function close() {
    if (!isOpen) return;
    isOpen = false;
    overlay.classList.remove('is-open');
    unlockScroll();
    hideTimer = setTimeout(function () { overlay.hidden = true; hideTimer = null; }, 240);
    if (lastFocus && typeof lastFocus.focus === 'function') {
      try { lastFocus.focus({ preventScroll: true }); } catch (e) { lastFocus.focus(); }
    }
  }

  document.addEventListener('keydown', function (e) {
    if (!isOpen) return;
    if (e.key === 'Escape' || e.key === 'Esc') { e.preventDefault(); close(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    else if (e.key === 'Tab') {
      var f = [btnClose, btnPrev, btnNext].filter(function (b) { return !b.hidden; });
      var i = f.indexOf(document.activeElement);
      e.preventDefault();
      var n = e.shiftKey ? (i <= 0 ? f.length - 1 : i - 1) : (i === f.length - 1 || i < 0 ? 0 : i + 1);
      f[n].focus();
    }
  });

  document.addEventListener('click', function (e) {
    if (isOpen || swiped) return;
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var t = e.target;
    if (!t || !t.closest) return;
    var el = t.closest('.sblb-zoom');
    if (!el && t.tagName === 'IMG') {
      // Lazily-sized image that became eligible after load
      if (eligibleImg(t)) { mark(t); el = t; }
    }
    if (!el) return;
    var a = el.closest('a[href]');
    if (a && !/\.(jpe?g|png|webp|gif|avif)(\?|#|$)/i.test(a.getAttribute('href') || '')) return;
    e.preventDefault();
    open(el);
  });

  document.addEventListener('keydown', function (e) {
    if (isOpen) return;
    if (e.key !== 'Enter' && e.key !== ' ' && e.key !== 'Spacebar') return;
    var el = e.target;
    if (!el || !el.classList || !el.classList.contains('sblb-zoom')) return;
    if (el.tagName === 'A' || el.tagName === 'BUTTON') return;
    e.preventDefault();
    open(el);
  });

  function init() {
    injectStyle();
    scan();
    // Images that load later or are inserted dynamically (e.g. route cards)
    document.addEventListener('load', function (e) { if (e.target && e.target.tagName === 'IMG') scan(); }, true);
    var pending = null;
    if (window.MutationObserver) {
      new MutationObserver(function () {
        if (pending) return;
        pending = setTimeout(function () { pending = null; scan(); }, 150);
      }).observe(document.body, { childList: true, subtree: true });
    }
    var rt = null;
    window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(scan, 200); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
