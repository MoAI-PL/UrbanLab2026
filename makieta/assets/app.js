/* PIT STOP Lublin – aplikacja webowa (makieta). Czysty JS, działa offline po dwukliku.
   Dane: dane/moduly.js, dane/miejsca.js, dane/mechanik.js. Wyniki zostają w tej przeglądarce (localStorage).
   Czat Mechanika dokłada assets/mechanik-chat.js (U09b) przez window.MechanikView. */
(function () {
  "use strict";

  var M = window.MODULY, P = window.MIEJSCA, T = window.TELEFONY, MECH = window.MECHANIK;
  var KEY = "pitstop-lublin-v1";
  var ORDER = ["glowa", "paliwo", "podwozie"];

  var S = load() || fresh();
  var quiz = null;          // { modul, i, odp: [] }
  var powered = null;       // moduł, którego kontrolka właśnie się zapaliła
  var prevCount = null;     // do animacji wskazówki

  function fresh() {
    return { wyniki: {}, log: [], przyp: {}, kanal: "push", kontakt: "", zgoda: false, zapisane: null };
  }
  function load() { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* tryb prywatny – trudno */ } }

  var view = document.getElementById("view");

  /* ---------- ikony (jedna grubość kreski) ---------- */
  var ICO = {
    glowa: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M26.5 7C18.5 7 12.5 13 12.5 20.6c0 4 1.6 7.3 4 9.6V41h11v-4.5H32a3 3 0 0 0 3-3V29h3.6l-3.5-7C35 13.4 31.6 7 26.5 7z"/><path d="M19 21.5c2.2-3.2 5.3-3.2 7.4 0s5.3 3.2 7.4 0"/></svg>',
    paliwo: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M10 41V10.5A3.5 3.5 0 0 1 13.5 7h12A3.5 3.5 0 0 1 29 10.5V41"/><path d="M6.5 41h26"/><path d="M14.5 15.5h10"/><path d="M29 19.5h3.5a3 3 0 0 1 3 3V33a2.75 2.75 0 0 0 5.5 0V17.5L36 12"/></svg>',
    podwozie: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="24" r="16.5"/><circle cx="24" cy="24" r="5.5"/><path d="M24 7.5v11M24 29.5v11M7.5 24h11M29.5 24h11"/></svg>',
    back: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
    arrow: '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    phone: '<svg viewBox="0 0 24 24"><path d="M5 4h3.5l1.8 4.6-2.3 1.5a11 11 0 0 0 5.9 5.9l1.5-2.3L20 15.5V19a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4z"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M12 21s-6.5-5.6-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z"/><circle cx="12" cy="9.8" r="2.3"/></svg>',
    bell: '<svg viewBox="0 0 24 24"><path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.6 2H4.4z"/><path d="M10 21a2.1 2.1 0 0 0 4 0"/></svg>',
    wrench: '<svg viewBox="0 0 24 24"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3.6 17.4a1.8 1.8 0 0 0 2.6 2.6l5.7-5.7a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.3-.6-.6-2.3z"/></svg>',
    info: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg>',
    person: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.8"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/></svg>',
    link: '<svg viewBox="0 0 24 24"><path d="M14 5h5v5M19 5l-8 8M17 14v5H5V7h5"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    calendar: '<svg viewBox="0 0 24 24"><rect x="4" y="5.5" width="16" height="14.5" rx="2.5"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/></svg>',
    restart: '<svg viewBox="0 0 24 24"><path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3"/><path d="M4 4.5v4h4"/></svg>',
    lock: '<svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></svg>',
    chat: '<svg viewBox="0 0 24 24"><path d="M5 5h14a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 19 17h-8l-5 3.5V17H5a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 5 5z"/></svg>'
  };

  var KOLOR = {
    zielony: { slowo: "w normie", stamp: "OK" },
    zolty: { slowo: "warto sprawdzić", stamp: "Sprawdź" },
    czerwony: { slowo: "pilne", stamp: "Pilne" }
  };

  /* po wyniku: które miejsca i którą rozmowę Mechanika polecamy */
  var POLEC = {
    glowa: { zielony: [], zolty: ["czp-excordis", "cik"], czerwony: ["czp-viamed", "cik"], rozmowa: "sen" },
    paliwo: { zielony: [], zolty: ["feniks", "owi"], czerwony: ["abramowicka", "owi"], rozmowa: "paliwo-zolta" },
    podwozie: { zielony: [], zolty: ["poz", "cozl"], rozmowa: "guzek" }
  };

  var PRZYP = [
    { id: "samobadanie", tytul: "Samobadanie – co miesiąc", opis: "1. dnia miesiąca, 20:00 · 3 minuty pod prysznicem", stale: true },
    { id: "przeglad", tytul: "Przegląd PIT STOP – co 12 miesięcy", opis: "wszystkie 3 kontrolki od nowa", stale: true },
    { id: "mechanik", tytul: "Wróć do Mechanika – za tydzień", opis: "sprawdzimy, czy krok się udał", stale: true },
    { id: "sroda", tytul: "Rozmowa w FENIKS – sprawdź termin", opis: "ul. Środkowa 13/9 · bez zapisów, za darmo" },
    { id: "jutro", tytul: "Zadzwoń do przychodni – jutro 9:00", opis: "umów wizytę u lekarza rodzinnego" },
    { id: "miesiac", tytul: "Wróć do tematu – za miesiąc", opis: "bez presji, tylko przypomnienie" }
  ];

  /* ---------- pomocnicze ---------- */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function place(id) { for (var i = 0; i < P.length; i++) if (P[i].id === id) return P[i]; return null; }
  function pinned() { return P.filter(function (p) { return p.geo; }); }
  function pinNo(id) { var l = pinned(); for (var i = 0; i < l.length; i++) if (l[i].id === id) return i + 1; return null; }
  function count() { return ORDER.filter(function (k) { return S.wyniki[k]; }).length; }
  function today() { var d = new Date(); return ("0" + d.getDate()).slice(-2) + "." + ("0" + (d.getMonth() + 1)).slice(-2) + "." + d.getFullYear(); }
  function tel(n) { return "tel:" + String(n).replace(/\s/g, ""); }
  function go(h) { if (location.hash === "#" + h) route(); else location.hash = h; }

  /* ---------- router ---------- */
  function route() {
    closeSheet();
    var h = decodeURIComponent(location.hash.replace(/^#/, "")) || "deska";
    var parts = h.split("/"), name = parts[0], arg = parts[1] || null;
    var nav = name === "modul" || name === "wynik" ? "deska" : name === "dane" ? "mechanik" : name;
    document.querySelectorAll("[data-nav]").forEach(function (a) {
      var on = a.getAttribute("data-nav") === nav;
      a.classList.toggle("on", on);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    if (name !== "modul") quiz = null;
    if (name === "modul" && M[arg]) renderModul(arg);
    else if (name === "wynik" && S.wyniki[arg]) renderWynik(arg);
    else if (name === "mapa") renderMapa(parts.slice(1));
    else if (name === "przypomnienia") renderPrzyp(arg);
    else if (name === "mechanik") renderMechanik(arg);
    else if (name === "dane") renderDane();
    else renderDeska();
    window.scrollTo(0, 0);
    view.focus({ preventScroll: true });
  }

  /* ================= 1. DESKA ROZDZIELCZA ================= */
  function dial(value) {
    var cx = 150, cy = 150, r = 116, a0 = -100, a1 = 100;
    function pt(a, rr) { var t = a * Math.PI / 180; return [(cx + rr * Math.sin(t)).toFixed(1), (cy - rr * Math.cos(t)).toFixed(1)]; }
    var s = pt(a0, r), e = pt(a1, r);
    var len = (r * (a1 - a0) * Math.PI / 180);
    var ticks = "";
    for (var i = 0; i <= 12; i++) {
      var a = a0 + (a1 - a0) * i / 12, major = i % 4 === 0;
      var p1 = pt(a, major ? 90 : 97), p2 = pt(a, 105);
      ticks += '<line class="tick' + (major ? " major" : "") + '" x1="' + p1[0] + '" y1="' + p1[1] + '" x2="' + p2[0] + '" y2="' + p2[1] + '"/>';
      if (major) { var pn = pt(a, 136); ticks += '<text class="tick-num" x="' + pn[0] + '" y="' + (+pn[1] + 6) + '">' + (i / 4) + "</text>"; }
    }
    var ang = a0 + (a1 - a0) * value / 3;
    return '<svg class="dial" viewBox="-10 0 320 192" role="img" aria-label="Sprawdzone kontrolki: ' + value + ' z 3">' +
      '<path class="arc" d="M' + s[0] + " " + s[1] + " A" + r + " " + r + " 0 1 1 " + e[0] + " " + e[1] + '"/>' +
      '<path class="arc-fill" id="arcFill" d="M' + s[0] + " " + s[1] + " A" + r + " " + r + " 0 1 1 " + e[0] + " " + e[1] + '" stroke-dasharray="' + len.toFixed(1) + '" stroke-dashoffset="' + (len * (1 - value / 3)).toFixed(1) + '" data-len="' + len.toFixed(1) + '"' + (value ? "" : ' style="opacity:0"') + '/>' +
      ticks +
      '<line class="needle" id="needle" x1="150" y1="150" x2="150" y2="62" style="transform:rotate(' + ang + 'deg)"/>' +
      '<circle class="hub" cx="150" cy="150" r="10"/>' +
      '<text class="dial-val" x="150" y="118">' + value + "/3</text>" +
      '<text class="dial-lbl" x="150" y="188">sprawdzone</text></svg>';
  }
  function setDial(value) {
    var n = document.getElementById("needle"), a = document.getElementById("arcFill");
    if (!n || !a) return;
    n.style.transform = "rotate(" + (-100 + 200 * value / 3) + "deg)";
    var len = +a.getAttribute("data-len");
    a.setAttribute("stroke-dashoffset", (len * (1 - value / 3)).toFixed(1)); a.style.opacity = value ? 1 : 0;
  }

  function lamp(k) {
    var m = M[k], w = S.wyniki[k];
    var stan = w ? KOLOR[w.kolor].slowo : "nie sprawdzono";
    return '<button type="button" class="lamp' + (w ? " s-" + w.kolor : "") + (powered === k ? " power" : "") + '" data-go="' + (w ? "wynik/" : "modul/") + k + '">' +
      '<span class="lamp-ico" aria-hidden="true">' + ICO[k] + "</span>" +
      '<span class="lamp-txt"><span class="lamp-name">' + m.nazwa + '<span class="lamp-time">' + m.czas + '</span></span><span class="lamp-sub">' + m.podtytul + "</span>" +
      '<span class="lamp-state"><i></i>' + stan + "</span></span></button>";
  }

  function renderDeska() {
    var c = count();
    var startFrom = prevCount !== null ? prevCount : c;
    var next = ORDER.filter(function (k) { return !S.wyniki[k]; })[0];
    var cta = next
      ? '<a class="btn primary big" href="#modul/' + next + '">' + (c ? "Dalej: " + M[next].nazwa : "Zacznij przegląd – 10 min") + ICO.arrow + "</a>"
      : '<a class="btn primary big" href="#mechanik">Zapytaj Mechanika, co dalej' + ICO.arrow + "</a>";

    var log = S.log.length ? S.log.slice(-5).reverse().map(function (e) {
      return '<div class="log-row"><span class="when">' + esc(e.data) + '</span><span><b>' + esc(M[e.modul].nazwa) + " – " + esc(e.tytul) + "</b><span>" + esc(e.krok) + '</span></span><span class="stamp ' + e.kolor + '">' + KOLOR[e.kolor].stamp + "</span></div>";
    }).join("") : '<p class="log-empty">Pusto. Pierwszy wpis pojawi się po pierwszej kontrolce.</p>';

    var chips = MECH.rozmowy.filter(function (r) { return !r.kryzys; }).map(function (r) {
      return '<button type="button" class="chip" data-go="mechanik/' + r.id + '">' + esc(r.pytanie) + "</button>";
    }).join("");

    view.innerHTML =
      '<header class="head"><div><h1 class="h1">Przegląd techniczny faceta</h1>' +
      '<p class="lead">Trzy kontrolki: Głowa, Paliwo, Podwozie. Każda pokazuje, czy coś warto sprawdzić – a Mechanik mówi, gdzie w Lublinie to załatwić.</p></div></header>' +
      '<section class="cluster" aria-label="Deska rozdzielcza">' +
        '<div class="cluster-top">' +
          '<div class="cluster-side"><span class="label">Czas przeglądu</span><span class="big">10<small>min</small></span><span class="muted">3 moduły po 2–3 minuty</span></div>' +
          dial(startFrom) +
          '<div class="cluster-side right"><span class="label">Dane osobowe</span><span class="big">Zero</span><span class="muted">bez konta i nazwiska · wyniki tylko tutaj</span></div>' +
        "</div>" +
        '<div class="lamps">' + ORDER.map(lamp).join("") + "</div>" +
      "</section>" +
      '<div class="start">' + cta + (c ? '<button type="button" class="btn big" data-restart>' + ICO.restart + "Nowy przegląd</button>" : "") +
      "<p>Za darmo. To nie diagnoza – to sygnał, czy warto coś sprawdzić.</p></div>" +
      '<div class="below">' +
        '<section><div class="sec-title"><h2 class="h2">Książka serwisowa</h2><span class="label">zostaje w tej przeglądarce</span></div><div class="log">' + log + "</div></section>" +
        '<section class="mech-teaser"><div class="who"><span class="avatar">' + ICO.wrench + '</span><div><h2 class="h2">Mechanik</h2><span class="muted">asystent AI · odpowiada z bazy treści Miasta</span></div></div>' +
          '<p class="muted">Zapytaj, co zrobić z wynikiem. Dostaniesz jeden konkretny krok w Lublinie.</p><div class="chips">' + chips + "</div></section>" +
      "</div>";

    if (startFrom !== c) requestAnimationFrame(function () { requestAnimationFrame(function () { setDial(c); }); });
    powered = null; prevCount = null;
  }

  /* ================= 2. MODUŁ ================= */
  function renderModul(k) {
    var m = M[k];
    if (m.typ === "instrukcja") return renderPodwozie(k);
    if (!quiz || quiz.modul !== k) quiz = { modul: k, i: 0, odp: [] };
    var q = m.pytania[quiz.i], opts = q.odpowiedzi || m.odpowiedzi, n = m.pytania.length;

    var bars = m.pytania.map(function (_, i) { return "<i class=\"" + (i < quiz.i ? "done" : i === quiz.i ? "now" : "") + "\"></i>"; }).join("");
    var steps = m.pytania.map(function (p, i) { return '<li class="' + (i < quiz.i ? "done" : i === quiz.i ? "now" : "") + '">' + esc(p.tekst) + "</li>"; }).join("");

    view.innerHTML =
      '<a class="crumb" href="#deska" data-back>' + ICO.back + (quiz.i ? "Poprzednie pytanie" : "Deska rozdzielcza") + "</a>" +
      '<div class="module"><section>' +
        '<span class="label">' + m.nazwa + " · pytanie <span class=\"q-count\">" + (quiz.i + 1) + " z " + n + "</span></span>" +
        '<div class="progress" aria-hidden="true">' + bars + "</div>" +
        '<p class="q-intro">' + esc(m.wstep) + "</p>" +
        '<h1 class="q-text" id="qText">' + esc(q.tekst) + "</h1>" +
        (q.bezPunktow ? '<p class="muted">To pytanie nie wpływa na kolor kontrolki. Pomaga Mechanikowi dobrać rozmowę.</p>' : "") +
        '<div class="answers" role="radiogroup" aria-labelledby="qText">' + opts.map(function (o, i) {
          return '<button type="button" class="ans' + (quiz.odp[quiz.i] === i ? " sel" : "") + '" role="radio" aria-checked="' + (quiz.odp[quiz.i] === i) + '" data-ans="' + i + '"><kbd>' + (i + 1) + "</kbd><span>" + esc(o) + "</span></button>";
        }).join("") + "</div>" +
      "</section>" +
      '<aside class="side">' +
        '<div class="side-box"><span class="label">Narzędzie</span><p style="color:var(--text);margin-top:6px">' + esc(m.narzedzie) + '</p><ol class="steps-list">' + steps + "</ol></div>" +
        '<div class="note">' + ICO.info.replace("<svg", '<svg aria-hidden="true"') + "<span><b>To nie diagnoza.</b> Kolor kontrolki mówi tylko, czy warto coś sprawdzić. Odpowiedzi nie wychodzą z tej przeglądarki.</span></div>" +
        '<p class="muted" style="font-size:.9rem">Skrót: naciśnij cyfrę 1–' + opts.length + ".</p>" +
      "</aside></div>";
  }

  var answering = false;
  function answer(i) {
    if (answering || !quiz) return;
    answering = true;
    var m = M[quiz.modul];
    quiz.odp[quiz.i] = i;
    var btns = view.querySelectorAll(".ans");
    btns.forEach(function (b, j) { b.classList.toggle("sel", j === i); b.setAttribute("aria-checked", j === i); });
    setTimeout(function () {
      answering = false;
      if (!quiz) return;
      if (quiz.i < m.pytania.length - 1) { quiz.i++; renderModul(quiz.modul); view.focus({ preventScroll: true }); }
      else finishTest();
    }, 240);
  }

  function finishTest() {
    var k = quiz.modul, m = M[k], score = 0, max = 0;
    m.pytania.forEach(function (q, i) {
      if (q.bezPunktow) return;
      var opts = q.odpowiedzi || m.odpowiedzi;
      max += opts.length - 1; score += quiz.odp[i] || 0;
    });
    var prog = m.progi.filter(function (p) { return score <= p.do; })[0];
    setWynik(k, { kolor: prog.kolor, tytul: prog.tytul, opis: prog.opis, kryzys: !!prog.kryzys, score: score, max: max });
  }

  function setWynik(k, w) {
    prevCount = count() - (S.wyniki[k] ? 1 : 0);
    w.data = today();
    S.wyniki[k] = w;
    var polec = (POLEC[k][w.kolor] || []).map(place).filter(Boolean)[0];
    S.log.push({ modul: k, kolor: w.kolor, tytul: w.tytul, data: w.data, krok: polec ? "Krok: " + polec.nazwa : "Krok: przypomnienie o kolejnym przeglądzie" });
    save();
    powered = k; quiz = null;
    go("wynik/" + k);
  }

  function renderPodwozie(k) {
    var m = M[k];
    view.innerHTML =
      '<a class="crumb" href="#deska">' + ICO.back + "Deska rozdzielcza</a>" +
      '<div class="module"><section>' +
        '<span class="label">' + m.nazwa + " · " + m.czas + "</span>" +
        '<h1 class="q-text">Samobadanie jąder: 4 kroki, raz w miesiącu</h1>' +
        '<p class="q-intro">' + esc(m.wstep) + "</p>" +
        '<div class="howto">' + m.kroki.map(function (s, i) {
          return '<div class="howto-row"><span class="n">' + (i + 1) + "</span><div><b>" + esc(s.tytul) + "</b><p>" + esc(s.opis) + "</p></div></div>";
        }).join("") + "</div>" +
        '<div class="flags"><b>Z tym idź do lekarza:</b><ul>' + m.objawy.map(function (o) { return "<li>" + esc(o) + "</li>"; }).join("") + "</ul>" +
        '<p class="urgent">' + esc(m.pilne) + "</p></div>" +
        '<h2 class="h2" style="margin-top:34px">Jak poszło?</h2>' +
        '<div class="row" style="margin-top:14px"><button type="button" class="btn primary big" data-pod="ok">Wszystko jak zwykle</button>' +
        '<button type="button" class="btn big" data-pod="niepokoi">Coś mnie niepokoi</button></div>' +
      "</section>" +
      '<aside class="side"><div class="side-box"><span class="label">Dlaczego</span><p style="color:var(--text)">' + esc(m.narzedzie) + '</p><p>Moduł uczy i mówi, kiedy iść do lekarza. Nie ocenia, co wyczułeś.</p></div>' +
      '<div class="note">' + ICO.info + "<span><b>To nie diagnoza.</b> Nic, co tu zaznaczysz, nie wychodzi z tej przeglądarki.</span></div></aside></div>";
  }

  /* ================= 3. WYNIK ================= */
  function renderWynik(k) {
    var m = M[k], w = S.wyniki[k];
    var ids = (POLEC[k][w.kolor] || []);
    var places = ids.map(place).filter(Boolean);
    var rozmowa = POLEC[k].rozmowa;

    var crisis = w.kryzys ? '<section class="crisis" aria-label="Pomoc teraz"><h2 class="h2">Porozmawiaj z kimś jeszcze dziś</h2><p class="muted">Psycholog odbiera całą dobę, za darmo, bez nazwiska.</p><div class="phones">' +
      T.slice(0, 3).map(function (t) { return '<a class="btn ' + (t.numer === "112" ? "danger" : "call") + '" href="' + tel(t.numer) + '" data-call="' + esc(t.numer) + '" data-label="' + esc(t.opis) + '">' + ICO.phone + esc(t.numer) + " · " + esc(t.opis) + "</a>"; }).join("") +
      '<button type="button" class="btn" data-human>' + ICO.person + "Porozmawiaj z człowiekiem</button></div></section>" : "";

    var next = places.length
      ? places.map(function (p) {
          return '<div class="place-mini"><b>' + esc(p.nazwa) + '</b><p class="meta">' + esc(p.adres) + " · " + esc(p.godziny) + (p.darmowe ? " · za darmo" : "") + "</p>" +
            '<div class="row">' + (p.telefon ? '<a class="btn call" href="' + tel(p.telefon) + '" data-call="' + esc(p.telefon) + '" data-label="' + esc(p.nazwa) + '">' + ICO.phone + "Zadzwoń</a>" : "") +
            '<a class="btn" href="#mapa/' + p.id + '">' + ICO.pin + "Na mapie</a></div></div>";
        }).join("")
      : '<div class="place-mini"><b>Nic nie trzeba załatwiać.</b><p class="meta">Ustaw przypomnienie – wrócisz na przegląd, zanim zapomnisz.</p><div class="row"><a class="btn" href="#przypomnienia/' + (k === "podwozie" ? "samobadanie" : "przeglad") + '">' + ICO.bell + "Ustaw przypomnienie</a></div></div>";

    view.innerHTML =
      '<a class="crumb" href="#deska">' + ICO.back + "Deska rozdzielcza</a>" +
      '<div class="result">' +
        '<section class="result-main" aria-live="polite">' +
          '<div class="result-head"><span class="big-lamp ' + w.kolor + (powered === k ? " power" : "") + '" aria-hidden="true">' + ICO[k] + "</span>" +
          "<div><span class=\"verdict " + w.kolor + "\">" + m.nazwa + " · " + KOLOR[w.kolor].slowo + "</span>" +
          "<h1>" + esc(w.tytul) + "</h1></div></div>" +
          '<div><p class="lead">' + esc(w.opis) + "</p>" +
          (w.max ? '<p class="score num">Wynik: ' + w.score + " z " + w.max + " pkt · " + esc(m.narzedzie.split(" – ")[0]) + "</p>" : "") +
          '<div class="note">' + ICO.info + "<span><b>To nie diagnoza.</b> Kolor mówi tylko, czy warto coś sprawdzić. Diagnozę stawia lekarz albo psycholog.</span></div>" +
          '<div class="row"><a class="btn primary big" href="#mechanik/' + rozmowa + '">' + ICO.wrench + "Zapytaj Mechanika, co dalej</a>" +
          '<a class="btn big" href="#mapa/' + k + '">' + ICO.pin + "Pomoc na mapie</a></div>" +
          '<p class="again"><button type="button" class="linklike" data-again="' + k + '">' + ICO.restart + "Zrób ten moduł jeszcze raz</button></p></div>" +
        "</section>" +
        "<aside>" + crisis + '<section class="next"><span class="label">Następny krok w Lublinie</span>' + next + "</section></aside>" +
      "</div>";
    powered = null;
  }

  /* ================= 4. MAPA POMOCY ================= */
  /* Mapa: prawdziwy Lublin z OpenStreetMap (assets/mapa-lublin.svg, parametry w dane/mapa.js).
     Pinezki liczymy z lat/lon; widok (viewBox) można przybliżać i przesuwać. */
  var MAPA = window.MAPA;
  var mapView = null;          // aktualny widok { x, y, w, h } w jednostkach mapy
  /* tryb „Wokół Kuby”: przykładowe miejsce zamieszkania persony (ilustracja, nie prawdziwa osoba) */
  var KUBA = { geo: [51.2275, 22.5310], gdzie: "Czuby" };
  var KLINIKI = window.PRZYCHODNIE || [];
  var kubaMode = false;
  function unitsPerKm() { return MAPA.kx / (111.32 * Math.cos(MAPA.latMid * Math.PI / 180)); }
  var mapAnim = null;
  function geoXY(p) { return [(p.geo[1] - MAPA.bbox[1]) * MAPA.kx, (MAPA.bbox[2] - p.geo[0]) * MAPA.ky]; }
  function fitView(list) {
    var xs = [], ys = [];
    list.forEach(function (p) { var q = geoXY(p); xs.push(q[0]); ys.push(q[1]); });
    var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
    var w = Math.max(x1 - x0, 260) * 1.35, h = Math.max(y1 - y0, 200) * 1.3;
    var ratio = mapRatio();
    if (w / h < ratio) w = h * ratio; else h = w / ratio;   // widok w proporcjach okna mapy
    return clampView({ x: (x0 + x1) / 2 - w / 2, y: (y0 + y1) / 2 - h / 2, w: w, h: h });
  }
  function mapRatio() {
    var svg = document.getElementById("mapSvg"), r = svg && svg.getBoundingClientRect();
    return r && r.width && r.height ? r.width / r.height : 1.3;
  }
  function clampView(v) {
    var ratio = v.w / v.h;
    var w = Math.min(Math.max(v.w, 320), MAPA.szer), h = w / ratio;
    if (h > MAPA.wys) { h = MAPA.wys; w = h * ratio; }
    var cx = v.x + v.w / 2, cy = v.y + v.h / 2;
    var x = Math.min(Math.max(cx - w / 2, 0), MAPA.szer - w), y = Math.min(Math.max(cy - h / 2, 0), MAPA.wys - h);
    return { x: x, y: y, w: w, h: h };
  }
  function mapSvg(filter, sel, kuba) {
    var pins = pinned().map(function (p, i) {
      var q = geoXY(p);
      var dim = filter && filter !== "wszystkie" && p.modul.indexOf(filter) < 0;
      var on = sel === p.id;
      return '<g class="pin' + (dim ? " dim" : "") + (on ? " sel" : "") + '" data-pin="' + p.id + '" data-x="' + q[0].toFixed(1) + '" data-y="' + q[1].toFixed(1) + '" tabindex="0" role="button" aria-label="' + esc(p.nazwa + ", " + p.adres) + '">' +
        '<g class="pin-in" transform="translate(0 -31)">' + (on ? '<circle class="ring" r="20"/>' : "") +
        '<path class="pin-tail" d="M-7 12 L0 31 L7 12 Z"/><circle r="17"/><text>' + (i + 1) + "</text></g></g>";
    }).join("");
    return '<svg id="mapSvg" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Mapa Lublina z punktami pomocy">' +
      '<image href="' + MAPA.plik + '" x="0" y="0" width="' + MAPA.szer + '" height="' + MAPA.wys + '"/>' +
      (kuba ? kubaLayer() : "") +
      '<g id="mapPins">' + pins + "</g>" +
      (kuba ? '<g class="kuba-pin" id="kubaPin" data-x="' + geoXY(KUBA)[0].toFixed(1) + '" data-y="' + geoXY(KUBA)[1].toFixed(1) + '"><circle r="22"/><text>K</text></g>' : "") +
      "</svg>";
  }
  function kubaLayer() {
    var k = geoXY(KUBA);
    var dots = KLINIKI.map(function (c) {
      var q = geoXY({ geo: c });
      return '<circle class="clinic" cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="4"/>';
    }).join("");
    return '<circle class="kuba-ring" id="kubaRing" cx="' + k[0].toFixed(1) + '" cy="' + k[1].toFixed(1) + '" r="10"/><g id="mapClinics">' + dots + "</g>";
  }
  function updateKuba(v, upp, rect) {
    var ring = document.getElementById("kubaRing");
    if (!ring) return;
    var k = geoXY(KUBA);
    var visW = rect.width * upp, visH = rect.height * upp;
    var r = Math.min(visW, visH) * 0.42;
    ring.setAttribute("r", r.toFixed(1));
    ring.style.strokeWidth = (2.5 * upp).toFixed(2);
    ring.style.strokeDasharray = (10 * upp).toFixed(1) + " " + (8 * upp).toFixed(1);
    var n = 0;
    document.querySelectorAll("#mapClinics .clinic").forEach(function (c) {
      var dx = c.cx.baseVal.value - k[0], dy = c.cy.baseVal.value - k[1], inside = dx * dx + dy * dy <= r * r;
      c.setAttribute("r", (inside ? 6 : 4.5) * upp);
      c.classList.toggle("in", inside);
      if (inside) n++;
    });
    var nPit = pinned().filter(function (p) { var q = geoXY(p); return (q[0] - k[0]) * (q[0] - k[0]) + (q[1] - k[1]) * (q[1] - k[1]) <= r * r; }).length;
    var km = r / unitsPerKm();
    var a = document.getElementById("kubaN"), b = document.getElementById("kubaR"), c2 = document.getElementById("kubaP");
    if (a) a.textContent = n;
    if (b) b.textContent = km.toLocaleString("pl-PL", { maximumFractionDigits: km < 10 ? 1 : 0, minimumFractionDigits: km < 10 ? 1 : 0 });
    if (c2) c2.textContent = nPit;
  }
  function applyView(v) {
    var svg = document.getElementById("mapSvg");
    if (!svg) return;
    mapView = v;
    svg.setAttribute("viewBox", v.x.toFixed(1) + " " + v.y.toFixed(1) + " " + v.w.toFixed(1) + " " + v.h.toFixed(1));
    var r = svg.getBoundingClientRect();
    var unitsPerPx = Math.min(v.w / (r.width || 1), v.h / (r.height || 1));   // „slice” = mniejsza skala
    svg.querySelectorAll(".pin, .kuba-pin").forEach(function (g) {
      g.setAttribute("transform", "translate(" + g.getAttribute("data-x") + " " + g.getAttribute("data-y") + ") scale(" + unitsPerPx.toFixed(3) + ")");
    });
    if (kubaMode) updateKuba(v, unitsPerPx, r);
  }
  function animateView(to, ms, ease) {
    cancelAnimationFrame(mapAnim);
    var from = mapView || to, t0 = performance.now();
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !ms) { applyView(to); return; }
    (function step(now) {
      var k = Math.min((now - t0) / ms, 1), e = ease === "inout" ? (k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2) : 1 - Math.pow(1 - k, 4);
      applyView({ x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e, w: from.w + (to.w - from.w) * e, h: from.h + (to.h - from.h) * e });
      if (k < 1) mapAnim = requestAnimationFrame(step);
    })(t0);
  }
  function zoomBy(f, cx, cy) {
    var v = mapView; if (!v) return;
    if (cx == null) { cx = v.x + v.w / 2; cy = v.y + v.h / 2; }
    var w = v.w * f, h = v.h * f;
    animateView(clampView({ x: cx - (cx - v.x) * f, y: cy - (cy - v.y) * f, w: w, h: h }), 220);
  }
  function svgPoint(svg, clientX, clientY) {
    var r = svg.getBoundingClientRect(), v = mapView;
    var upp = Math.min(v.w / r.width, v.h / r.height);
    var vx = v.x + v.w / 2 - (r.width * upp) / 2, vy = v.y + v.h / 2 - (r.height * upp) / 2;   // widoczny obszar przy „slice”
    return { x: vx + (clientX - r.left) * upp, y: vy + (clientY - r.top) * upp, upp: upp };
  }
  function kubaReveal() {
    var k = geoXY(KUBA), ratio = mapRatio();
    var w0 = 340, h0 = w0 / ratio;
    cancelAnimationFrame(mapAnim);
    applyView({ x: k[0] - w0 / 2, y: k[1] - h0 / 2, w: w0, h: h0 });
    var w1 = MAPA.szer * 0.82, h1 = w1 / ratio;
    clearTimeout(kubaReveal.t);
    kubaReveal.t = setTimeout(function () { animateView({ x: k[0] - w1 / 2, y: k[1] - h1 / 2, w: w1, h: h1 }, 6500, "inout"); }, 1200);
  }
  function initMap(sel, list, kuba) {
    var svg = document.getElementById("mapSvg");
    if (!svg) return;
    var start = mapView || fitView(pinned());
    applyView(start);
    if (kuba) { kubaReveal(); }
    if (sel) {
      var p = place(sel);
      if (p && p.geo) {
        var q = geoXY(p), w = Math.min(start.w, 520), h = w * start.h / start.w;   // ok. 4 km szerokości
        animateView(clampView({ x: q[0] - w / 2, y: q[1] - h / 2, w: w, h: h }), 500);
      }
    }
    /* przeciąganie myszą / palcem */
    var drag = null;
    svg.addEventListener("pointerdown", function (e) {
      if (e.button !== 0) return;
      cancelAnimationFrame(mapAnim);
      drag = { x: e.clientX, y: e.clientY, v: mapView, moved: false, id: e.pointerId };
    });
    svg.addEventListener("pointermove", function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.moved && Math.abs(dx) + Math.abs(dy) < 5) return;
      if (!drag.moved) { drag.moved = true; svg.setPointerCapture(drag.id); svg.classList.add("dragging"); }
      var upp = svgPoint(svg, 0, 0).upp;
      applyView(clampView({ x: drag.v.x - dx * upp, y: drag.v.y - dy * upp, w: drag.v.w, h: drag.v.h }));
    });
    function endDrag(e) {
      if (!drag) return;
      if (drag.moved) { svg.classList.remove("dragging"); svg.addEventListener("click", stopOnce, true); }
      drag = null;
    }
    function stopOnce(e) { e.stopPropagation(); e.preventDefault(); svg.removeEventListener("click", stopOnce, true); }
    svg.addEventListener("pointerup", endDrag);
    svg.addEventListener("pointercancel", endDrag);
    svg.addEventListener("wheel", function (e) {
      e.preventDefault();
      var pt = svgPoint(svg, e.clientX, e.clientY);
      zoomBy(e.deltaY < 0 ? 0.8 : 1.25, pt.x, pt.y);
    }, { passive: false });
    window.addEventListener("resize", function onR() {
      if (!document.getElementById("mapSvg")) { window.removeEventListener("resize", onR); return; }
      applyView(mapView);
    });
  }

  var mapFilter = "wszystkie";
  function mapHash(filter, id) { return "mapa" + (filter && filter !== "wszystkie" ? "/" + filter : "") + (id ? "/" + id : ""); }
  function renderMapa(args) {
    var filter = null, sel = null;
    var kuba = (args || []).indexOf("kuba") >= 0;
    kubaMode = kuba;
    clearTimeout(kubaReveal.t);   // nie dokańczaj animacji Kuby po zmianie widoku
    if (kuba) mapView = null;
    (args || []).forEach(function (a) { if (M[a]) filter = a; else if (a && place(a)) sel = a; });
    if (!filter) filter = sel ? mapFilter : "wszystkie";
    /* wybrane miejsce spoza filtra: pokaż je, przełączając na „Wszystkie” */
    if (sel && filter !== "wszystkie" && place(sel).modul.indexOf(filter) < 0) filter = "wszystkie";
    mapFilter = filter;
    var list = P.filter(function (p) { return filter === "wszystkie" || p.modul.indexOf(filter) >= 0; });

    var filters = [["wszystkie", "Wszystkie"]].concat(ORDER.map(function (k) { return [k, M[k].nazwa]; })).map(function (f) {
      var on = !kuba && filter === f[0];
      return '<button type="button" class="filter' + (on ? " on" : "") + '" aria-pressed="' + on + '" data-go="' + mapHash(f[0], null) + '">' + f[1] + "</button>";
    }).join("") + '<button type="button" class="filter' + (kuba ? " on" : "") + '" aria-pressed="' + kuba + '" data-go="mapa/kuba">Pomoc wokół Kuby</button>';

    var cards = list.map(function (p) {
      var no = pinNo(p.id);
      return '<article class="place' + (sel === p.id ? " sel" : "") + '" id="p-' + p.id + '" data-place="' + p.id + '" aria-current="' + (sel === p.id) + '">' +
        '<div class="place-top"><span class="pno' + (no ? "" : " none") + '" aria-hidden="true">' + (no || "–") + "</span><div>" +
        "<h3>" + esc(p.nazwa) + "</h3><p>" + esc(p.opis) + "</p>" +
        '<dl class="facts"><dt>Adres</dt><dd>' + esc(p.adres) + "</dd><dt>Kiedy</dt><dd>" + esc(p.godziny) + "</dd>" + (p.telefon ? "<dt>Telefon</dt><dd class=\"num\">" + esc(p.telefon) + "</dd>" : "") + "</dl>" +
        '<div class="row">' + (p.darmowe ? '<span class="tag free">za darmo</span>' : "") +
        (p.telefon ? '<a class="btn call" href="' + tel(p.telefon) + '" data-call="' + esc(p.telefon) + '" data-label="' + esc(p.nazwa) + '">' + ICO.phone + "Zadzwoń</a>" : "") +
        '<a class="btn" href="' + esc(p.link) + '" target="_blank" rel="noopener">' + ICO.link + "Źródło</a>" +
        (p.id === "feniks" ? '<a class="btn" href="#przypomnienia/sroda">' + ICO.bell + "Przypomnij o spotkaniu</a>" : "") +
        "</div></div></div></article>";
    }).join("");

    view.innerHTML =
      '<header class="head"><div><h1 class="h1">Mapa pomocy w Lublinie</h1><p class="lead">' +
        (kuba ? "Kuba mieszka na Czubach (przykład). Pomoc jest bliżej, niż myśli – trzeba tylko wiedzieć, gdzie." : "Miejsca, w których zrobisz następny krok. Większość bez skierowania i za darmo.") + "</p></div></header>" +
      '<div class="filters" role="group" aria-label="Filtr modułu">' + filters + "</div>" +
      '<div class="map-wrap"><div class="map">' + mapSvg(filter, sel, kuba) +
        (kuba ? '<div class="kuba-stat" aria-live="polite"><b id="kubaN" class="num">0</b><span>przychodni, poradni i szpitali w promieniu <b id="kubaR" class="num">1,0</b> km od Kuby</span>' +
          '<small>w tym <b id="kubaP" class="num">0</b> miejsc z mapy PIT STOP · dane: OpenStreetMap</small>' +
          '<button type="button" class="kuba-replay" data-kuba-replay>Odtwórz jeszcze raz</button></div>' : "") +
        '<div class="map-ctrl" role="group" aria-label="Przybliżenie mapy">' +
          '<button type="button" data-zoom="in" aria-label="Przybliż">+</button><button type="button" data-zoom="out" aria-label="Oddal">−</button>' +
          '<button type="button" data-zoom="fit" class="fit">Wszystkie miejsca</button></div>' +
        '<span class="map-note">Przeciągnij, żeby przesunąć · kółko myszy lub +/− przybliża</span>' +
        '<span class="map-attr">Mapa: © autorzy <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a></span></div>' +
      '<div class="places">' + cards + "</div></div>";
    initMap(sel, list, kuba);
    if (sel) {
      var el = document.getElementById("p-" + sel);
      if (el) requestAnimationFrame(function () { el.scrollIntoView({ block: "nearest", behavior: "smooth" }); });
    }
  }

  /* ================= 5. PRZYPOMNIENIA ================= */
  function renderPrzyp(arg) {
    if (arg && PRZYP.some(function (p) { return p.id === arg; })) {
      S.przyp[arg] = true; S.zapisane = null; save();
      try { window.history.replaceState(null, "", "#przypomnienia"); } catch (e) { /* bez znaczenia */ }
    }
    var items = PRZYP.filter(function (p) { return p.stale || S.przyp[p.id]; });
    var on = items.filter(function (p) { return S.przyp[p.id]; });

    var toggles = items.map(function (p) {
      return '<button type="button" class="tog" role="switch" aria-checked="' + !!S.przyp[p.id] + '" data-tog="' + p.id + '">' +
        '<span class="ti">' + (p.id === "samobadanie" ? ICO.calendar : p.id === "mechanik" ? ICO.wrench : ICO.bell) + "</span>" +
        "<span><b>" + esc(p.tytul) + "</b><span>" + esc(p.opis) + '</span></span><span class="switch" aria-hidden="true"></span></button>';
    }).join("");

    var right;
    if (S.zapisane) {
      right = '<section class="saved" aria-live="polite"><span class="stamp zielony">Zapisane</span><h2 class="h2">Przypomnimy Ci</h2><p class="muted">' +
        (S.kanal === "push" ? "Powiadomieniem w tej przeglądarce." : S.kanal === "sms" ? "SMS-em." : "E-mailem.") + "</p><ul>" +
        on.map(function (p) { return "<li>" + esc(p.tytul) + "</li>"; }).join("") +
        '</ul><div class="row" style="margin-top:20px"><button type="button" class="btn" data-edit>Zmień</button><a class="btn" href="#deska">Wróć do deski</a></div></section>';
    } else {
      var needContact = S.kanal !== "push";
      var ok = on.length && S.zgoda && (!needContact || S.kontakt.trim().length > 4);
      right = '<section class="form-box"><h2 class="h2">Jak mamy przypominać?</h2>' +
        '<div class="seg" role="group" aria-label="Kanał">' + [["push", "Przeglądarka"], ["sms", "SMS"], ["email", "E-mail"]].map(function (c) {
          return '<button type="button" aria-pressed="' + (S.kanal === c[0]) + '" data-kanal="' + c[0] + '">' + c[1] + "</button>";
        }).join("") + "</div>" +
        (needContact ? '<div class="field"><label for="kontakt">' + (S.kanal === "sms" ? "Numer telefonu" : "Adres e-mail") + '</label><input id="kontakt" autocomplete="off" value="' + esc(S.kontakt) + '" placeholder="' + (S.kanal === "sms" ? "np. 600 000 000 (fikcyjny na pokaz)" : "np. kuba@example.com (fikcyjny na pokaz)") + '"><small>Tylko do przypomnień. Bez imienia i nazwiska.</small></div>' : "") +
        '<div class="sms-preview"><b>Tak wygląda przypomnienie</b>PIT STOP: czas na przegląd. Szczegóły w aplikacji.</div>' +
        '<button type="button" class="consent" role="checkbox" aria-checked="' + S.zgoda + '" data-zgoda><span class="box">' + ICO.check.replace("<svg", '<svg aria-hidden="true"') + "</span>" +
        "<span><b>Zgadzam się na przypomnienia.</b> W pilotażu na serwer trafi tylko kontakt i termin, bez wyników; to, czego dotyczy przypomnienie, zostaje w przeglądarce. Treść wiadomości też tego nie zdradza. Zgodę wycofasz jednym kliknięciem. Administrator: Miasto Lublin (do potwierdzenia w DPIA).</span></button>" +
        '<button type="button" class="btn primary big" data-save' + (ok ? "" : " disabled") + ">Zapisz przypomnienia</button>" +
        (on.length ? "" : '<p class="muted" style="font-size:.9rem">Włącz co najmniej jedno przypomnienie po lewej.</p>') +
        "</section>";
    }

    view.innerHTML =
      '<header class="head"><div><h1 class="h1">Przypomnienia</h1><p class="lead">Jak przegląd auta: ktoś musi przypomnieć. Wybierz, o czym, i jak.</p></div></header>' +
      '<div class="rem"><section><div class="toggles">' + toggles + "</div></section>" + right + "</div>";
  }

  /* ================= 6. MECHANIK ================= */
  function renderMechanik(arg) {
    if (window.MechanikView) return window.MechanikView.render(view, arg, api);
    view.innerHTML = '<header class="head"><div><h1 class="h1">Mechanik</h1><p class="lead">Czat z asystentem AI – w budowie (zadanie U09b).</p></div></header>' +
      '<div class="placeholder"><p class="muted">Tu pojawi się czat. Rozmowy są już przygotowane w <code>dane/mechanik.js</code>.</p><div class="chips">' +
      MECH.rozmowy.map(function (r) { return '<span class="chip">' + esc(r.pytanie) + "</span>"; }).join("") + "</div></div>";
  }

  /* ================= 7. JAK DZIAŁA MECHANIK I CO Z DANYMI (U20) ================= */
  function renderDane() {
    var cards = [
      [ICO.wrench, "Wskazuje drogę, nie leczy", "Dziś to prototyp ze scenariuszami, a w pilotażu Twoje pytania przeczyta model AI (być może zewnętrznego dostawcy) i odpowie tylko z zatwierdzonej bazy treści."],
      [ICO.lock, "Wyniki zostają u Ciebie", "Bez konta i nazwiska; do liczenia powrotów przeglądarka dostanie w pilotażu losowy numer, który skasujesz razem z danymi."],
      [ICO.bell, "Przypomnienia za zgodą", "Na serwer ma trafić tylko kontakt i termin, a to, czego dotyczy przypomnienie, zostaje w przeglądarce."]
    ].map(function (c) {
      return '<section class="side-box info-card"><span class="info-ico" aria-hidden="true">' + c[0] + '</span><h2 class="h2">' + c[1] + "</h2><p>" + c[2] + "</p></section>";
    }).join("");

    view.innerHTML =
      '<header class="head"><div><h1 class="h1">Jak działa Mechanik</h1><p class="lead">I co dzieje się z Twoimi danymi.</p></div></header>' +
      '<div class="info-grid">' + cards + "</div>" +
      '<p class="muted" style="margin-top:24px">Czat może nie rozpoznać kryzysu. Nie czekaj na odpowiedź, zadzwoń:</p>' +
      '<div class="row" style="margin-top:12px"><a class="btn call" href="tel:800702222" data-call="800 70 2222" data-label="Centrum Wsparcia, całą dobę">' + ICO.phone + '800 70 2222</a><a class="btn danger" href="tel:112" data-call="112" data-label="Numer alarmowy">' + ICO.phone + "112</a></div>" +
      '<div class="row" style="margin-top:24px"><a class="btn primary big" href="#mechanik">Wróć do Mechanika</a><button type="button" class="btn" data-reset>Wyczyść moje dane</button></div>';
  }

  /* ---------- arkusz: zadzwoń / człowiek ---------- */
  var sheet = document.getElementById("sheet"), card = document.getElementById("sheetCard"), lastFocus = null;
  function openSheet(html) {
    lastFocus = document.activeElement;
    card.innerHTML = html; sheet.hidden = false;
    var f = card.querySelector("a,button"); if (f) f.focus();
  }
  function closeSheet() { if (sheet.hidden) return; sheet.hidden = true; if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  function openCall(num, label) {
    openSheet('<h2 id="sheetTitle">Zadzwoń</h2><p>' + esc(label || "") + '</p><p class="number">' + esc(num) + "</p>" +
      '<p>Na komputerze? Wybierz ten numer na telefonie. ' + (/^(112|800)/.test(String(num).replace(/\s/g, "")) ? "Połączenie jest bezpłatne." : "Połączenie w cenie zwykłej rozmowy.") + "</p>" +
      '<div class="row"><a class="btn call big" href="' + tel(num) + '">' + ICO.phone + "Połącz</a><button type=\"button\" class=\"btn big\" data-close>Zamknij</button></div>");
  }
  function openHuman() {
    var c = MECH.czlowiek;
    openSheet('<h2 id="sheetTitle">' + esc(c.tytul) + "</h2><p>" + esc(c.opis) + '</p><p class="muted" style="margin-top:12px"><b style="color:var(--text)">Dyżur:</b> ' + esc(c.dyzur) + "</p>" +
      '<div class="row"><a class="btn call big" href="tel:800702222">' + ICO.phone + "800 70 2222 (24/7)</a>" +
      '<button type="button" class="btn big" data-callback>Poproś o kontakt</button></div>');
  }
  var toastEl = document.getElementById("toast"), toastT;
  function toast(msg) { toastEl.textContent = msg; toastEl.hidden = false; clearTimeout(toastT); toastT = setTimeout(function () { toastEl.hidden = true; }, 3200); }

  var api = { go: go, openCall: openCall, openHuman: openHuman, toast: toast, place: place, icons: ICO, esc: esc, state: S, save: save };

  /* ---------- zdarzenia ---------- */
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-go],[data-call],[data-human],[data-close],[data-reset],[data-ans],[data-pod],[data-pin],[data-tog],[data-kanal],[data-zgoda],[data-save],[data-edit],[data-callback],[data-back],[data-restart],[data-again],[data-place],[data-zoom],[data-kuba-replay]");
    if (!t) return;
    if (t.hasAttribute("data-call")) { e.preventDefault(); openCall(t.getAttribute("data-call"), t.getAttribute("data-label")); return; }
    if (t.hasAttribute("data-back") && quiz && quiz.i > 0) { e.preventDefault(); quiz.i--; renderModul(quiz.modul); return; }
    if (t.hasAttribute("data-go")) { e.preventDefault(); go(t.getAttribute("data-go")); return; }
    if (t.hasAttribute("data-human")) { openHuman(); return; }
    if (t.hasAttribute("data-close")) { closeSheet(); return; }
    if (t.hasAttribute("data-callback")) { closeSheet(); toast("Prośba wysłana (prototyp). Konsultant oddzwoni w godzinach dyżuru."); return; }
    if (t.hasAttribute("data-reset") && !t.dataset.sure) {
      var label = t.textContent; t.dataset.sure = "1"; t.textContent = "Na pewno? Kliknij jeszcze raz";
      setTimeout(function () { delete t.dataset.sure; t.textContent = label; }, 4000);
      return;
    }
    if (t.hasAttribute("data-reset")) { delete t.dataset.sure; if (t.closest(".rail")) t.textContent = "Wyczyść moje dane"; try { localStorage.removeItem(KEY); } catch (err) { /* brak dostępu do pamięci */ } S = fresh(); api.state = S; quiz = null; if (window.MechanikView && window.MechanikView.reset) window.MechanikView.reset(); toast("Wyczyszczone. Na tym urządzeniu nie ma już żadnych Twoich danych."); go("deska"); return; }
    if (t.hasAttribute("data-restart")) { prevCount = count(); S.wyniki = {}; save(); quiz = null; if (window.MechanikView && window.MechanikView.reset) window.MechanikView.reset(); toast("Kontrolki wyzerowane. Książka serwisowa zostaje."); go("deska"); return; }
    if (t.hasAttribute("data-again")) { quiz = null; go("modul/" + t.getAttribute("data-again")); return; }
    if (t.hasAttribute("data-ans")) { answer(+t.getAttribute("data-ans")); return; }
    if (t.hasAttribute("data-pod")) { var r = M.podwozie.wyniki[t.getAttribute("data-pod")]; setWynik("podwozie", { kolor: r.kolor, tytul: r.tytul, opis: r.opis, score: 0, max: 0 }); return; }
    if (t.hasAttribute("data-kuba-replay")) { kubaReveal(); return; }
    if (t.hasAttribute("data-zoom")) {
      var z = t.getAttribute("data-zoom");
      if (z === "in") zoomBy(0.66); else if (z === "out") zoomBy(1.5); else animateView(fitView(pinned()), 450);
      return;
    }
    if (t.hasAttribute("data-pin")) { go(mapHash(mapFilter, t.getAttribute("data-pin"))); return; }
    if (t.hasAttribute("data-place")) { if (e.target.closest("a,button")) return; go(mapHash(mapFilter, t.getAttribute("data-place"))); return; }
    if (t.hasAttribute("data-tog")) { var id = t.getAttribute("data-tog"); S.przyp[id] = !S.przyp[id]; S.zapisane = null; save(); renderPrzyp(); focusSel('[data-tog="' + id + '"]'); return; }
    if (t.hasAttribute("data-kanal")) { S.kanal = t.getAttribute("data-kanal"); save(); renderPrzyp(); focusSel('[data-kanal="' + S.kanal + '"]'); return; }
    if (t.hasAttribute("data-zgoda")) { S.zgoda = !S.zgoda; save(); renderPrzyp(); focusSel("[data-zgoda]"); return; }
    if (t.hasAttribute("data-save")) { S.zapisane = Date.now(); save(); renderPrzyp(); toast("Przypomnienia zapisane."); return; }
    if (t.hasAttribute("data-edit")) { S.zapisane = null; save(); renderPrzyp(); return; }
  });
  function focusSel(sel) { var el = view.querySelector(sel); if (el) el.focus(); }

  document.addEventListener("input", function (e) {
    if (e.target.id === "kontakt") {
      S.kontakt = e.target.value; save();
      var b = view.querySelector("[data-save]");
      if (b) b.disabled = !(PRZYP.some(function (p) { return S.przyp[p.id]; }) && S.zgoda && S.kontakt.trim().length > 4);
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closeSheet(); return; }
    if (quiz && sheet.hidden && /^[1-9]$/.test(e.key) && !e.target.closest("input,textarea")) {
      var n = +e.key - 1, m = M[quiz.modul], q = m.pytania[quiz.i], opts = q.odpowiedzi || m.odpowiedzi;
      if (n < opts.length) answer(n);
    }
    if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches("[data-pin]")) { e.preventDefault(); go(mapHash(mapFilter, e.target.getAttribute("data-pin"))); }
  });

  window.addEventListener("hashchange", route);
  route();
})();
