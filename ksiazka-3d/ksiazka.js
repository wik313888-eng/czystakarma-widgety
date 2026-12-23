/* Obracana książka 360° (karta produktu CzystaKarma). Element: .ck-ksiazka3d z obrazkiem w środku. Klatki k/00–35.webp. */
(function () {
  if (window.__ckKsiazka3d) return; window.__ckKsiazka3d = 1;
  /* Shoper wycina z opisu flex, gap, max-width i border-radius, dlatego układ jest tutaj. */
  var st = document.createElement('style'); st.textContent = '.ck-ksiazka3d{max-width:560px;margin:26px auto 8px!important;border-radius:20px;overflow:hidden;background:#4b36a0}.ck-ksiazka3d img{width:100%!important;height:auto!important;display:block}.ckk-wys{border-radius:12px}.ckk-rzad{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:40px;align-items:center;margin:36px 0!important}.ckk-rzad img{width:100%!important;height:auto!important;border-radius:16px}.ckk-rzad h2{margin-top:0!important}.ckk-odwrot>div:first-child{order:2}@media(max-width:760px){.ckk-rzad{grid-template-columns:minmax(0,1fr);gap:18px}.ckk-odwrot>div:first-child{order:0}}'; document.head.appendChild(st);
  var src = (document.currentScript && document.currentScript.src) || (Array.prototype.slice.call(document.scripts).map(function (s) { return s.src; }).filter(function (s) { return /ksiazka-3d\/ksiazka\.js/.test(s); })[0]) || '';
  var baza = src.replace(/ksiazka\.js.*$/, 'k/'), N = 36;
  function start(o) {
    if (o.getAttribute('data-ok')) return; o.setAttribute('data-ok', '1');
    var img = o.querySelector('img'); if (!img) return;
    var F = [], gotowe = 0, a = 0, d = null, auto = false, t = 0, spokoj = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    o.style.cursor = 'grab'; o.style.touchAction = 'pan-y'; o.style.userSelect = 'none'; o.style.webkitUserSelect = 'none'; img.draggable = false; img.style.pointerEvents = 'none';
    function rysuj() { var f = F[((Math.round(a) % N) + N) % N]; if (f && f.complete && f.naturalWidth) img.src = f.src; }
    function petla(x) { if (!auto) return; if (x - t > 110) { t = x; a++; rysuj(); } requestAnimationFrame(petla); }
    function wczytaj() {
      for (var i = 0; i < N; i++) { var f = new Image(); f.onload = function () { if (++gotowe === N) { img.removeAttribute('srcset'); rysuj(); if (!spokoj && !d) { auto = true; requestAnimationFrame(petla); } } }; f.src = baza + (i < 10 ? '0' : '') + i + '.webp'; F.push(f); }
    }
    o.addEventListener('pointerdown', function (e) { auto = false; d = [e.clientX, a]; o.style.cursor = 'grabbing'; try { o.setPointerCapture(e.pointerId); } catch (x) {} });
    o.addEventListener('pointermove', function (e) { if (d) { a = d[1] - (e.clientX - d[0]) / o.clientWidth * N * 0.9; rysuj(); } });
    ['pointerup', 'pointercancel'].forEach(function (z) { o.addEventListener(z, function () { d = null; o.style.cursor = 'grab'; }); });
    if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (w) { if (w[0].isIntersecting) { io.disconnect(); wczytaj(); } }, { rootMargin: '200px' }); io.observe(o); } else wczytaj();
  }
  function szukaj() { Array.prototype.forEach.call(document.querySelectorAll('.ck-ksiazka3d'), start); }
  szukaj(); document.addEventListener('DOMContentLoaded', szukaj); var n = 0, iv = setInterval(function () { szukaj(); if (++n > 20) clearInterval(iv); }, 500);
})();
