/* Baner książki na stronie głównej czystakarma.pl (przez GTM). Pod hero (.ck-hero2), nad paskiem liczb i kaflami karm.
   Do 28.12.2026 pokazuje „Wysyłka od poniedziałku, 28 grudnia”, potem sam zmienia się na „Wysyłka w 24 h”. */
(function () {
  if (window.__ckKsBaner || location.pathname !== '/') return; window.__ckKsBaner = 1;
  var src = (document.currentScript && document.currentScript.src) || (Array.prototype.slice.call(document.scripts).map(function (s) { return s.src; }).filter(function (s) { return /ksiazka-3d\/baner\.js/.test(s); })[0]) || '';
  var baza = src.replace(/baner\.js.*$/, ''), przed = Date.now() < new Date('2026-12-28T12:00:00+01:00').getTime();
  var css = '.ckkb{position:relative;display:grid;grid-template-columns:minmax(0,46fr) minmax(0,54fr);align-items:center;min-height:360px;margin:28px 0 0;border-radius:24px;overflow:hidden;background:#4b369e;color:#fff!important;text-decoration:none!important}' +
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
  function wstaw() {
    var h = document.querySelector('.ck-hero2'); if (!h || document.querySelector('.ckkb')) return !!h;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var a = document.createElement('a'); a.className = 'ckkb'; a.href = '/ukryta-prawda-o-karmach-ksiazka';
    a.innerHTML = '<img class="ckkb__i" src="' + baza + 'baner.webp" alt="Książka Ukryta prawda o karmach, okładka i otwarty rozdział" width="1760" height="960" decoding="async">' +
      '<span class="ckkb__t"><span class="ckkb__n">Nowość: nasza książka</span><span class="ckkb__h">Ukryta prawda o karmach</span>' +
      '<span class="ckkb__p">Już dostępna w sklepie. Nauczy Cię czytać skład karmy i podpowie, co dołożyć do miski psa i kota.</span>' +
      '<span class="ckkb__w">' + (przed ? 'Wysyłka od poniedziałku, 28 grudnia' : 'Wysyłka w 24 h') + '</span>' +
      '<span class="ckkb__d"><span class="ckkb__b">Zobacz książkę →</span><span class="ckkb__c">79 zł</span></span></span>';
    h.parentNode.insertBefore(a, h.nextSibling);
    var rowno = function () { a.style.width = ''; a.style.width = h.offsetWidth + 'px'; }; rowno(); window.addEventListener('resize', rowno); return true;
  }
  if (!wstaw()) { var n = 0, iv = setInterval(function () { if (wstaw() || ++n > 40) clearInterval(iv); }, 150); }
  /* hero bywa odtwarzane przez skrypt sklepu */ [800, 2000, 4000].forEach(function (t) { setTimeout(wstaw, t); });
})();
