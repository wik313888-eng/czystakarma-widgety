/* Wysyłka przed Świętami 2026 — czystakarma.pl (GTM), sklepklaczek.pl (snippet), psialergik.pl (motyw).
   <script src=".../wysylka.js" data-sklep="ck|sk|pa" async></script>
   Etap A (do pon. 21.12 23:59): „zamów do 21.12 23:59, wysyłka wt. 22.12” + odliczanie.
   Etap B (22.12–27.12): „zamówienia złożone teraz wyślemy w pon. 28.12”.
   Od 28.12 00:00 skrypt nic nie robi (sam wygasa).
   Pasek na górze każdej strony + karta z Bezą na stronie głównej. Podgląd etapu: ?wysylka=a|b */
(function () {
  if (window.__ckSwieta) return;
  window.__ckSwieta = 1;
  var me = document.currentScript || document.querySelector('script[src*="wysylka.js"]');
  var sklep = (me && me.getAttribute("data-sklep")) || window.__ckSklep || "ck";
  var baza = me && me.src ? me.src.replace(/[^\/]*$/, "") : "";

  var KONIEC_A = new Date("2026-12-21T23:59:59+01:00").getTime();
  var KONIEC_B = new Date("2026-12-27T23:59:59+01:00").getTime();
  var teraz = Date.now();
  var wym = (location.search.match(/[?&]wysylka=([ab])/) || [])[1];
  var etap = wym || (teraz <= KONIEC_A ? "a" : teraz <= KONIEC_B ? "b" : "");
  if (!etap) return;

  var ZLOTO = "#f3d27a", CIEMNY = "#1b130d";

  var css = "" +
    ".cksw-pas{display:flex;width:100%;box-sizing:border-box;justify-content:center;align-items:center;gap:6px 14px;flex-wrap:wrap;" +
    "padding:10px 14px;background:linear-gradient(100deg,#8e1118,#b81d27 55%,#1b6d3d);color:#fff!important;font:600 15px/1.35 Inter,system-ui,sans-serif;" +
    "text-align:center;text-decoration:none!important;position:relative;z-index:1}" +
    ".cksw-pas b{color:" + ZLOTO + ";font-weight:800}" +
    ".cksw-pas i{font-style:normal;background:" + ZLOTO + ";color:" + CIEMNY + ";border-radius:999px;padding:3px 11px;font-size:12.5px;font-weight:800;white-space:nowrap}" +
    "@media(max-width:700px){.cksw-pas{font-size:13px;padding:9px 10px}}" +

    ".cksw{position:relative;overflow:hidden;box-sizing:border-box;width:91.666%;max-width:1440px;margin:26px auto 34px;border-radius:24px;" +
    "background:#8e1118;color:#fff;font-family:Inter,system-ui,sans-serif;min-height:360px;display:flex;align-items:center}" +
    ".cksw *{box-sizing:border-box}" +
    ".cksw-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:100% 88%}" +
    ".cksw:before{content:'';position:absolute;inset:0;z-index:1;background:linear-gradient(90deg,rgba(110,10,18,.97) 0%,rgba(130,14,22,.88) 40%,rgba(150,20,30,0) 62%)}" +
    ".cksw-t{position:relative;z-index:2;padding:34px 40px;max-width:640px;font-family:Inter,system-ui,sans-serif}" +
    ".cksw-k1{font-size:clamp(22px,2.4vw,30px);font-weight:900;line-height:1.1;text-transform:uppercase;color:#fff;margin:0 0 14px}" +
    ".cksw-k1 em{font-style:normal;color:" + ZLOTO + "}" +
    ".cksw-big{background:#fff;color:#2a0a0d;border-radius:20px;padding:14px 22px 18px;text-align:center;box-shadow:0 14px 30px rgba(0,0,0,.3)}" +
    ".cksw-big small{display:block;font-size:15px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#555}" +
    ".cksw-big b{display:block;font-size:clamp(46px,5.6vw,76px);font-weight:900;line-height:1.02;letter-spacing:-.03em;color:#c62a33;margin:2px 0 8px}" +
    ".cksw-big b span{font-size:.6em;color:#2a0a0d}" +
    ".cksw-big i{display:inline-block;font-style:normal;background:" + ZLOTO + ";border-radius:999px;padding:3px 24px 6px;font-size:clamp(30px,3.4vw,44px);font-weight:900;line-height:1.1}" +
    ".cksw-band{display:block;margin:16px -6px 12px;background:#1b6d3d;border-top:3px dashed " + ZLOTO + ";border-bottom:3px dashed " + ZLOTO + ";color:#fff;text-align:center;font-size:clamp(20px,2.3vw,28px);font-weight:900;padding:9px 14px 11px;transform:rotate(-1.5deg)}" +
    ".cksw-band b{color:" + ZLOTO + "}" +
    ".cksw p{margin:0;font-size:13.5px;line-height:1.45;color:rgba(255,255,255,.85)}.cksw p b{color:" + ZLOTO + "}" +
    "@media(max-width:760px){.cksw{width:auto;margin:16px 12px 24px;border-radius:18px;display:block;min-height:0}" +
    ".cksw-img{position:relative;height:200px;object-position:92% 92%}.cksw:before{display:none}" +
    ".cksw-t{padding:18px 16px 22px}}";

  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);


  function zostalo() {
    var ms = KONIEC_A - Date.now();
    if (ms <= 0) return "";
    var h = Math.floor(ms / 3600000);
    if (h < 24) return h < 1 ? "zostało mniej niż godzinę" : "zostało " + h + (h === 1 ? " godzinę" : h % 10 >= 2 && h % 10 <= 4 && (h < 10 || h > 20) ? " godziny" : " godzin");
    var d = Math.ceil(ms / 86400000);
    return (d >= 2 && d <= 4 ? "zostały " : "zostało ") + d + " dni";
  }

  var sciezka = location.pathname.replace(/\/+$/, "") || "/";
  /* uwaga: sciezka i glowna są liczone raz; na CK karta na głównej jest wyłączona, więc pasek może zostać na każdej stronie */
  var glowna = sciezka === "/" || sciezka === "/pl" || !!window.__ckGlowna;

  function tekstPaska() {
    if (etap === "a") {
      var z = zostalo();
      return "<span>🎄 Ostatnia wysyłka przed Świętami: <b>zamów do pon. 21.12, 23:59</b> · następna wysyłka: <b>28.12</b></span>" + (z ? "<i>" + z + "</i>" : "");
    }
    return "<span>🎄 Przerwa świąteczna: zamówienia złożone teraz wyślemy <b>w pon. 28.12</b>. Wesołych Świąt!</span>";
  }

  function miejscePaska() {
    if (sklep === "ck") {
      var mn = document.querySelector("main");
      return mn ? [mn, mn.firstChild] : null;
    }
    var h = document.querySelector("body > header, header.site-header, #masthead, .site-header, header");
    if (h && h.parentElement) return [h.parentElement, h.nextSibling];
    return [document.body, document.body.firstChild];
  }

  function pasek() {
    if (document.querySelector(".cksw-pas")) return;
    var m = miejscePaska();
    if (!m) return;
    var a = document.createElement(glowna || sklep === "ck" ? "div" : "a");
    a.className = "cksw-pas";
    if (a.tagName === "A") a.href = "/#wysylka-swieta";
    a.innerHTML = tekstPaska();
    m[0].insertBefore(a, m[1]);
  }

  function karta() {
    if (sklep === "ck" || !glowna || document.querySelector(".cksw")) return; /* CK: od 23.12 bez dużej karty na głównej (decyzja Wiktora), zostaje sam pasek */
    var sec = document.createElement("section");
    sec.className = "cksw";
    sec.id = "wysylka-swieta";
    var z = etap === "a" ? zostalo() : "";
    var t = etap === "a"
      ? '<div class="cksw-k1">Ostatnia wysyłka <em>przed Świętami</em></div>' +
        '<div class="cksw-big"><small>zamów do</small><b><span>pon.</span> 21.12</b><i>23:59</i></div>' +
        '<div class="cksw-band">Następna wysyłka: <b>pon. 28.12</b></div>' +
        "<p>" + (z ? "Do końca: <b>" + z + "</b>. " : "") + "Zamówienia do poniedziałku wyślemy we wtorek 22.12. Kurier zwykle dowozi w 1–2 dni, ale doręczenia przed Wigilią nie możemy zagwarantować.</p>"
      : '<div class="cksw-k1">Przerwa świąteczna <em>23–27.12</em></div>' +
        '<div class="cksw-big"><small>zamówienia wyślemy</small><b><span>pon.</span> 28.12</b><i>Wesołych Świąt!</i></div>' +
        '<div class="cksw-band">Zamówienia przyjmujemy <b>cały czas</b></div>' +
        "<p>Wysyłamy w kolejności zamówień.</p>";
    sec.innerHTML = '<img class="cksw-img" src="' + baza + 'beza-swieta.webp" alt="Kłaczek Menu Gęsina, Konina i Kaczka oraz przysmaki Dental i Air Dried" width="1600" height="900">' +
      '<div class="cksw-t">' + t + "</div>";

    var mn = document.querySelector("main") || document.body;
    var ref = null;
    if (sklep === "ck") {
      ref = document.querySelector(".ck-hero-text");
      while (ref && ref.parentElement && ref.parentElement !== mn) ref = ref.parentElement;
    } else {
      /* pierwsza sekcja strony głównej (hero) */
      ref = mn.querySelector(":scope > section, :scope > div > section");
      while (ref && ref.parentElement && ref.parentElement !== mn) ref = ref.parentElement;
    }
    if (ref && ref.parentElement === mn) mn.insertBefore(sec, ref.nextSibling);
    else mn.insertBefore(sec, mn.firstChild);
    if (location.hash === "#wysylka-swieta") setTimeout(function () { sec.scrollIntoView({ block: "start" }); }, 300);
  }

  /* „Wysyłka w 24 h” w nagłówkach sklepów → termin świąteczny */
  function naglowek() {
    var nowy = etap === "a" ? "Zamów do 21.12, 23:59" : "Wysyłka od pon. 28.12";
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var n, lista = [];
    var re = /Wysyłka w (24|48)\s*(h|godz\.?|godziny)\b/i;
    while ((n = w.nextNode())) if (n.nodeValue.length < 80 && re.test(n.nodeValue)) lista.push(n);
    lista.forEach(function (x) { x.nodeValue = x.nodeValue.replace(re, nowy); });
  }

  /* „Czas wysyłki: 24 godziny” na karcie, w koszyku i w kroku 2 (napis i wartość są w osobnych elementach) */
  function czas() {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n, ogon = "", przed = null, lista = [];
    while ((n = w.nextNode())) {
      var t = n.nodeValue.trim();
      if (!t) continue;
      if (/(Czas wysyłki:?|Wysyłka w)$/i.test(ogon) && /^(24|48)\s*(h|godz\.?|godziny)$/i.test(t)) lista.push([n, przed]);
      przed = n;
      ogon = (ogon + t).slice(-20); /* w koszyku „Czas wysyłki” i „:” to dwa osobne kawałki tekstu */
    }
    lista.forEach(function (x) { x[0].nodeValue = "od pon. 28.12"; x[1].nodeValue = x[1].nodeValue.replace(/Wysyłka w\s*$/i, "Wysyłka "); });
  }
  function start() { pasek(); karta(); naglowek(); if (etap === "b") czas(); }
  /* sklep przechodzi między stronami bez przeładowania, a koszyk dorysowuje się później: poprawiamy po każdej zmianie strony */
  var czeka = 0;
  function pilnuj() {
    start();
    new MutationObserver(function () {
      if (czeka) return;
      czeka = setTimeout(function () { czeka = 0; start(); }, 250);
    }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", pilnuj);
  else pilnuj();
})();
