/* PIT STOP Lublin – czat Mechanika (U09b). Prototyp: odpowiedzi ze skryptu dane/mechanik.js,
   z efektem „Mechanik myśli…” i pisaniem na żywo. To NIE jest model AI – mówimy to jury wprost. */
(function () {
  "use strict";
  var MECH = window.MECHANIK;
  var history = [];          // { kto: "me"|"bot", tekst|akapity, akcje, kryzys }
  var crisis = false;
  var busy = false;
  var api, root;

  /* małe litery, bez polskich znaków i interpunkcji: „Chcę się zabić!” = „chce sie zabic” */
  function norm(s) {
    return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ł/g, "l").replace(/[^a-z0-9]+/g, " ").trim();
  }

  function match(text) {
    var t = norm(text);
    var kryzys = MECH.rozmowy.filter(function (r) { return r.kryzys; });
    for (var i = 0; i < kryzys.length; i++) if (kryzys[i].slowa.some(function (w) { return t.indexOf(norm(w)) >= 0; })) return kryzys[i];
    var best = null, bestN = 0;
    MECH.rozmowy.forEach(function (r) {
      if (r.kryzys) return;
      /* liczymy unikalne słowa po normalizacji: „boję” i „boje” to jedno trafienie, nie dwa */
      var seen = {}, n = 0;
      r.slowa.forEach(function (w) { var k = norm(w); if (!seen[k] && t.indexOf(k) >= 0) { seen[k] = 1; n++; } });
      if (n > bestN) { best = r; bestN = n; }
    });
    return best || { id: "zastepcza", odpowiedz: MECH.zastepcza.odpowiedz, akcje: MECH.zastepcza.akcje };
  }

  var ACT_ICO = { call: "phone", map: "pin", human: "person", reminder: "bell", screen: "arrow" };

  function actsHtml(akcje, isCrisis) {
    var esc = api.esc, I = api.icons;
    return '<div class="acts">' + akcje.map(function (a, i) {
      var cls = "act act-" + a.typ + (isCrisis && a.typ === "call" && i === 0 ? " urgent" : "");
      return '<button type="button" class="' + cls + '" data-act="' + a.typ + '" data-cel="' + esc(a.cel) + '" data-lbl="' + esc(a.etykieta) + '">' + I[ACT_ICO[a.typ]] + esc(a.etykieta) + "</button>";
    }).join("") + "</div>";
  }

  function botHtml(m, akapity) {
    var esc = api.esc;
    return '<div class="msg bot' + (m.kryzys ? " crisis-msg" : "") + '">' +
      (m.kryzys ? '<span class="crisis-label">Tryb kryzysowy</span>' : "") +
      (akapity || m.akapity).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</div>";
  }

  function renderLog() {
    var esc = api.esc;
    return history.map(function (m) {
      if (m.kto === "me") return '<div class="msg me">' + esc(m.tekst) + "</div>";
      return botHtml(m) + (m.akcje && m.akcje.length ? actsHtml(m.akcje, m.kryzys) : "") +
        (m.kryzys ? '<p class="halt">Zwykła rozmowa wstrzymana. Najpierw porozmawiaj z człowiekiem.</p>' : "");
    }).join("");
  }

  function suggestions() {
    var esc = api.esc;
    /* w kryzysie nie podsuwamy innych tematów; telefony są w odpowiedzi i w stopce */
    if (crisis) return "";
    var asked = history.filter(function (m) { return m.kto === "me"; }).map(function (m) { return m.tekst; });
    var list = MECH.rozmowy.filter(function (r) { return asked.indexOf(r.pytanie) < 0; });
    if (!list.length) return "";
    return '<div class="suggest" role="group" aria-label="Podpowiedzi pytań">' + list.map(function (r) {
      return '<button type="button" class="chip' + (r.kryzys ? " chip-quiet" : "") + '" data-ask="' + esc(r.pytanie) + '">' + (r.kryzys ? "Pokaz: rozmowa kryzysowa" : esc(r.pytanie)) + "</button>";
    }).join("") + "</div>";
  }

  function scrollDown() { var log = root.querySelector("#chatLog"); if (log) log.scrollTop = log.scrollHeight; }
  function refreshSuggest() { var s = root.querySelector("#chatSuggest"); if (s) s.innerHTML = suggestions(); }

  function ask(text) {
    text = String(text || "").trim();
    if (!text || busy) return;
    busy = true;
    var r = match(text);
    history.push({ kto: "me", tekst: text });
    var log = root.querySelector("#chatLog");
    log.insertAdjacentHTML("beforeend", '<div class="msg me">' + api.esc(text) + "</div>");
    log.insertAdjacentHTML("beforeend", '<div class="msg bot typing" id="typing" aria-label="Mechanik myśli"><i></i><i></i><i></i><span>Mechanik myśli…</span></div>');
    root.querySelector("#chatSuggest").innerHTML = "";
    scrollDown();

    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(function () {
      var tEl = document.getElementById("typing"); if (tEl) tEl.remove();
      var m = { kto: "bot", akapity: r.odpowiedz, akcje: r.akcje, kryzys: !!r.kryzys };
      if (m.kryzys) crisis = true;
      var holder = document.createElement("div");
      holder.innerHTML = botHtml(m, m.akapity.map(function () { return ""; }));
      var bubble = holder.firstChild;
      log.appendChild(bubble);
      var ps = bubble.querySelectorAll("p");
      typeOut(ps, m.akapity, reduce || m.kryzys ? 0 : 11, function () {
        history.push(m);
        if (m.akcje && m.akcje.length) log.insertAdjacentHTML("beforeend", actsHtml(m.akcje, m.kryzys));
        if (m.kryzys) log.insertAdjacentHTML("beforeend", '<p class="halt">Zwykła rozmowa wstrzymana. Najpierw porozmawiaj z człowiekiem.</p>');
        busy = false;
        refreshSuggest();
        root.querySelector(".chat-panel").classList.toggle("in-crisis", crisis);
        scrollDown();
      });
    }, reduce ? 200 : 1000);
  }

  function typeOut(nodes, texts, speed, done) {
    var i = 0, j = 0;
    if (!speed) { texts.forEach(function (t, k) { nodes[k].textContent = t; }); done(); return; }
    (function step() {
      if (i >= texts.length) { done(); return; }
      j += 3;
      nodes[i].textContent = texts[i].slice(0, j);
      nodes[i].classList.add("caret");
      scrollDown();
      if (j >= texts[i].length) { nodes[i].classList.remove("caret"); i++; j = 0; setTimeout(step, 160); }
      else setTimeout(step, speed);
    })();
  }

  function onAct(btn) {
    var typ = btn.getAttribute("data-act"), cel = btn.getAttribute("data-cel"), lbl = btn.getAttribute("data-lbl");
    if (typ === "call") api.openCall(cel, lbl);
    else if (typ === "human") api.openHuman();
    else if (typ === "map") api.go("mapa/" + cel);
    else if (typ === "reminder") api.go("przypomnienia/" + cel);
    else if (typ === "screen") api.go(cel === "mapa" ? "mapa" : "modul/" + cel);
  }

  function render(view, arg, a) {
    api = a; root = view;
    var esc = api.esc, I = api.icons;
    if (!history.length) history.push({ kto: "bot", akapity: MECH.powitanie, akcje: [] });

    view.innerHTML =
      '<header class="head"><div><h1 class="h1">Mechanik</h1><p class="lead">Asystent, który zamienia wynik przeglądu w jeden konkretny krok w Lublinie.</p></div></header>' +
      '<div class="chat-wrap">' +
        '<section class="chat-panel' + (crisis ? " in-crisis" : "") + '" aria-label="Rozmowa z Mechanikiem">' +
          '<div class="chat-head"><span class="avatar">' + I.wrench + '</span><div><b>Mechanik</b><span><i class="live"></i>asystent AI · odpowiada z bazy treści Miasta</span></div></div>' +
          '<div class="chat-log" id="chatLog" aria-live="polite">' + renderLog() + "</div>" +
          '<div id="chatSuggest">' + suggestions() + "</div>" +
          '<form class="chat-input" id="chatForm" autocomplete="off"><label class="sr" for="chatText">Wiadomość do Mechanika</label>' +
            '<input id="chatText" type="text" placeholder="Napisz, co Cię gryzie…" maxlength="300">' +
            '<button type="submit" class="send" aria-label="Wyślij"><svg viewBox="0 0 24 24"><path d="M4 12l16-8-6 16-2.2-6.2z"/></svg></button></form>' +
          '<p class="chat-foot">' + esc(MECH.stopka.split(" W kryzysie:")[0]) + ' W kryzysie: <a href="tel:800702222" data-call="800 70 2222" data-label="Centrum Wsparcia, całą dobę">800 70 2222</a> (24/7) · <a href="tel:112" data-call="112" data-label="Numer alarmowy">112</a> · <a href="#dane">Jak działam i co z Twoimi danymi?</a></p>' +
        "</section>" +
        '<aside class="chat-side">' +
          '<section class="side-box"><span class="label">Co robi Mechanik</span><ul class="rules">' +
            "<li><b>Wskazuje drogę, nie leczy.</b> Nie diagnozuje, nie dobiera leków, nie ocenia objawów.</li>" +
            "<li><b>Mówi tylko to, co sprawdzone.</b> Odpowiada z bazy treści zatwierdzonej przez specjalistów.</li>" +
            "<li><b>W kryzysie oddaje człowiekowi.</b> Przerywa rozmowę, daje telefony i 112.</li>" +
            "<li><b>Nie wie, kim jesteś.</b> Bez konta i nazwiska; rozmowa nie jest zapisywana z danymi osobowymi.</li>" +
          "</ul></section>" +
          '<div class="note">' + I.info + "<span><b>Prototyp ze scenariuszami.</b> W pilotażu podłączamy model językowy ograniczony do zatwierdzonej bazy treści.</span></div>" +
        "</aside>" +
      "</div>";

    var form = view.querySelector("#chatForm"), input = view.querySelector("#chatText");
    form.addEventListener("submit", function (e) { e.preventDefault(); var v = input.value; input.value = ""; ask(v); });
    view.querySelector(".chat-wrap").addEventListener("click", function (e) {
      var q = e.target.closest("[data-ask]"); if (q) { ask(q.getAttribute("data-ask")); return; }
      var b = e.target.closest("[data-act]"); if (b) onAct(b);
    });
    scrollDown();

    var r = arg ? MECH.rozmowy.filter(function (x) { return x.id === arg; })[0] : null;
    if (r) {
      /* pytanie z wyniku zadajemy raz; odświeżenie strony nie zada go ponownie */
      try { window.history.replaceState(null, "", "#mechanik"); } catch (e) { /* file:// w starszych przeglądarkach */ }
      setTimeout(function () { ask(r.pytanie); }, 450);
    } else if (!busy) input.focus({ preventScroll: true });
  }

  /* „Nowy przegląd” czyści też rozmowę, żeby demo można było powtórzyć od zera */
  function reset() { history = []; crisis = false; busy = false; }

  window.MechanikView = { render: render, reset: reset };
})();
