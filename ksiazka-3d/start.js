/* Książka „Ukryta prawda o karmach” na czystakarma.pl (przez GTM, na wszystkich stronach):
   1) karta książki: układ opisu (Shoper wycina flex, gap, max-width) i obrót 360° w .ck-ksiazka3d (klatki k/00–35.webp),
   2) strona główna: baner pod hero i paskiem liczb (.ck-trust-wrap), nad kategoriami. Od 28.12.2026 12:00 sam zmienia „Wysyłka od…” na „Wysyłka w 24 h”.
   Sklep używa Turbo: po kliknięciu strona się nie przeładowuje, a style dodane do <head> znikają, dlatego wszystko rusza od nowa przy turbo:load. */
(function () {
  if (window.__ckKsiazka) return; window.__ckKsiazka = 1;
  var src = (document.currentScript && document.currentScript.src) || (Array.prototype.slice.call(document.scripts).map(function (s) { return s.src; }).filter(function (s) { return /ksiazka-3d\/start\.js/.test(s); })[0]) || '';
  var baza = src.replace(/start\.js.*$/, ''), N = 36;
  function styl(id, css) { if (document.getElementById(id)) return; var s = document.createElement('style'); s.id = id; s.textContent = css; document.head.appendChild(s); }
  var CSS_K = '.ck-ksiazka3d{max-width:560px;margin:26px auto 8px!important;border-radius:20px;overflow:hidden;background:#4b36a0}.ck-ksiazka3d img{width:100%!important;height:auto!important;display:block}.ckk-wys{border-radius:12px}.ckk-rzad{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:40px;align-items:center;margin:36px 0!important}.ckk-rzad img{width:100%!important;height:auto!important;border-radius:16px}.ckk-rzad h2{margin-top:0!important}.ckk-odwrot>div:first-child{order:2}@media(max-width:760px){.ckk-rzad{grid-template-columns:minmax(0,1fr);gap:18px}.ckk-odwrot>div:first-child{order:0}}';
  var CSS_B = '.ck-hero-text:has(.ckkb){margin-bottom:40px!important}' + '.ckkb{position:relative;display:grid;grid-template-columns:minmax(0,46fr) minmax(0,54fr);align-items:center;min-height:360px;margin:28px 0 0;border-radius:24px;overflow:hidden;background:#4b369e;color:#fff!important;text-decoration:none!important}' +
    '.ckkb,.ckkb *{box-sizing:border-box}.ckkb{font-family:NeulisAlt,sans-serif}.ckkb__t{display:block;position:relative;z-index:1;padding:36px 0 36px 56px}' +
    '.ckkb__n{display:inline-block;background:#ffce3a;color:#2a1c5e;font-size:14px;line-height:1;font-weight:700;padding:8px 14px;border-radius:999px;margin:0 0 16px}' +
    '.ckkb__h{display:block;font-family:NeulisAlt,sans-serif;font-size:40px;line-height:1.1;font-weight:600;color:#fff;margin:0 0 12px}' +
    '.ckkb__p{display:block;font-size:17px;line-height:1.5;color:#e9e0ff;margin:0 0 10px;max-width:440px}' +
    '.ckkb__w{display:block;font-size:17px;line-height:1.4;font-weight:700;color:#ffce3a;margin:0 0 22px}' +
    '.ckkb__d{display:flex;flex-wrap:wrap;align-items:center;gap:14px 22px}.ckkb__b{display:inline-block;background:#fff;color:#401f58;font-weight:600;font-size:16px;line-height:1.2;padding:15px 26px;border-radius:999px;transition:background .15s}.ckkb:hover .ckkb__b{background:#ffce3a}' +
    '.ckkb__c{font-size:26px;font-weight:700;color:#fff;white-space:nowrap}' +
    '.ckkb__i{position:absolute;right:0;top:0;height:100%;width:60%;object-fit:cover;object-position:60% 50%;-webkit-mask-image:linear-gradient(90deg,transparent,#000 22%);mask-image:linear-gradient(90deg,transparent,#000 22%)}' +
    '.ckkb:focus-visible{outline:3px solid #ffce3a;outline-offset:3px}' +
    '@media(max-width:1100px){.ckkb__t{padding-left:32px}.ckkb__h{font-size:32px}}' +
    '@media(max-width:767px){.ckkb{display:block;min-height:0;margin-top:20px}.ckkb__i{position:static;display:block;width:100%;height:auto;aspect-ratio:16/10;object-position:70% 50%;-webkit-mask-image:linear-gradient(0deg,transparent,#000 14%);mask-image:linear-gradient(0deg,transparent,#000 14%)}.ckkb__t{padding:4px 22px 26px}.ckkb__h{font-size:29px}.ckkb__p,.ckkb__w{font-size:16px}}';

  function obrot(o) {
    if (o.__ckOk) return; o.__ckOk = 1;
    var img = o.querySelector('img'); if (!img) return;
    var F = [], gotowe = 0, a = 0, d = null, auto = false, t = 0, start = false, spokoj = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    o.style.cursor = 'grab'; o.style.touchAction = 'pan-y'; o.style.userSelect = 'none'; o.style.webkitUserSelect = 'none'; img.draggable = false; img.style.pointerEvents = 'none';
    function rysuj() { var f = F[((Math.round(a) % N) + N) % N]; if (f && f.complete && f.naturalWidth) img.src = f.src; }
    function petla(x) { if (!auto || !o.isConnected) return; if (x - t > 110) { t = x; a++; rysuj(); } requestAnimationFrame(petla); }
    function wczytaj() {
      if (start) return; start = true;
      for (var i = 0; i < N; i++) { var f = new Image(); f.onload = function () { if (++gotowe === N) { img.removeAttribute('srcset'); rysuj(); if (!spokoj && !d) { auto = true; requestAnimationFrame(petla); } } }; f.src = baza + 'k/' + (i < 10 ? '0' : '') + i + '.webp'; F.push(f); }
    }
    o.addEventListener('pointerdown', function (e) { auto = false; d = [e.clientX, a]; o.style.cursor = 'grabbing'; try { o.setPointerCapture(e.pointerId); } catch (x) {} });
    o.addEventListener('pointermove', function (e) { if (d) { a = d[1] - (e.clientX - d[0]) / o.clientWidth * N * 0.9; rysuj(); } });
    ['pointerup', 'pointercancel'].forEach(function (z) { o.addEventListener(z, function () { d = null; o.style.cursor = 'grab'; }); });
    if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (w) { if (w[0].isIntersecting) { io.disconnect(); wczytaj(); } }, { rootMargin: '200px' }); io.observe(o); } else wczytaj();
  }
  function szerokosc() { var a = document.querySelector('.ckkb'), h = document.querySelector('.ck-hero2'); if (a && h) { a.style.width = ''; a.style.width = h.offsetWidth + 'px'; } }
  function baner() {
    var h = document.querySelector('.ck-hero2'); if (!h || location.pathname !== '/') return;
    styl('ckkb-css', CSS_B);
    if (!document.querySelector('.ckkb')) {
      var przed = Date.now() < new Date('2026-12-28T12:00:00+01:00').getTime();
      var a = document.createElement('a'); a.className = 'ckkb'; a.href = '/ukryta-prawda-o-karmach-ksiazka';
      a.innerHTML = '<img class="ckkb__i" src="' + baza + 'baner.webp" alt="Książka Ukryta prawda o karmach, okładka i otwarty rozdział" width="1760" height="960" decoding="async">' +
      '<span class="ckkb__t"><span class="ckkb__n">Nowość: nasza książka</span><span class="ckkb__h">Ukryta prawda o karmach</span>' +
      '<span class="ckkb__p">Już dostępna w sklepie. Nauczy Cię czytać skład karmy i podpowie, co dołożyć do miski psa i kota.</span>' +
      '<span class="ckkb__w">' + (przed ? 'Wysyłka od poniedziałku, 28 grudnia' : 'Wysyłka w 24 h') + '</span>' +
      '<span class="ckkb__d"><span class="ckkb__b">Zobacz książkę →</span><span class="ckkb__c">79 zł</span></span></span>';
      var l = document.querySelector('.ck-trust-wrap'), po = l && l.parentNode === h.parentNode ? l : h; /* liczby zostają przy słoikach, książka pod nimi */
      po.parentNode.insertBefore(a, po.nextSibling);
    }
    szerokosc();
  }
  function wszystko() {
    var o = document.querySelectorAll('.ck-ksiazka3d');
    if (o.length) { styl('ckk-css', CSS_K); Array.prototype.forEach.call(o, obrot); }
    baner();
  }
  function rusz() { wszystko(); [150, 500, 1200, 2500, 5000].forEach(function (t) { setTimeout(wszystko, t); }); }
  rusz(); document.addEventListener('DOMContentLoaded', rusz); document.addEventListener('turbo:load', rusz); document.addEventListener('turbo:render', wszystko);
  window.addEventListener('resize', szerokosc);
})();
