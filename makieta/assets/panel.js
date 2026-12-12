/* PIT STOP Lublin – panel Miasta (U09c). DANE PRZYKŁADOWE: wszystkie liczby są fikcyjne.
   Cele i definicje wskaźników: docs/WSKAZNIKI.md (U13). Panel pokazuje tylko sumy, wartości < 10 ukrywa.
   Czysty JS i SVG, bez bibliotek – działa offline po dwukliku. */
(function () {
  "use strict";

  /* ---------- dane przykładowe (fikcyjne) ---------- */
  var D = {
    tygodnie: ["12.04", "19.04", "26.04", "03.05", "10.05", "17.05", "24.05", "31.05", "07.06", "14.06", "21.06", "28.06",
      "05.07", "12.07", "19.07", "26.07", "02.08", "09.08", "16.08", "23.08", "30.08", "06.09", "13.09", "20.09"],
    moduly: [
      { id: "glowa", nazwa: "Głowa", kolor: "#338ced", dane: [11, 63, 13, 13, 66, 15, 16, 68, 18, 19, 71, 20, 21, 74, 23, 24, 25, 77, 26, 27, 80, 29, 30, 31] },
      { id: "paliwo", nazwa: "Paliwo", kolor: "#e76624", dane: [12, 69, 14, 15, 72, 17, 17, 75, 19, 20, 78, 22, 23, 80, 25, 26, 27, 84, 29, 30, 87, 32, 33, 34] },
      { id: "podwozie", nazwa: "Podwozie", kolor: "#00a888", dane: [8, 45, 9, 10, 47, 11, 11, 48, 13, 13, 50, 14, 15, 52, 16, 17, 18, 55, 19, 19, 56, 21, 21, 22] }
    ],
    wyjazdy: [
      { tydz: 1, data: "24.04", miejsce: "Liga amatorska – boisko, Czuby", qr: 140, przeglady: 88 },
      { tydz: 4, data: "15.05", miejsce: "Zakład pracy – magazyn, Hajdów", qr: 95, przeglady: 61 },
      { tydz: 7, data: "05.06", miejsce: "Uczelnie – Miasteczko Akademickie", qr: 210, przeglady: 132 },
      { tydz: 10, data: "26.06", miejsce: "Turniej e-sportowy – Śródmieście", qr: 160, przeglady: 97 },
      { tydz: 13, data: "17.07", miejsce: "Liga amatorska – boisko, Kalinowszczyzna", qr: 120, przeglady: 70 },
      { tydz: 17, data: "14.08", miejsce: "Festyn osiedlowy – Czechów", qr: 180, przeglady: 104 },
      { tydz: 20, data: "04.09", miejsce: "Zakład pracy – park przemysłowy, Felin", qr: 130, przeglady: 79 },
      { data: "10.10", miejsce: "Liga amatorska – finał sezonu", plan: true },
      { data: "24.10", miejsce: "Uczelnie – start roku akademickiego", plan: true },
      { data: "14.11", miejsce: "Turniej e-sportowy (listopad)", plan: true },
      { data: "12.12", miejsce: "Hala sportowa – turniej halowy", plan: true }
    ],
    lejek: [
      { etap: "Otworzyli aplikację", n: 2310 },
      { etap: "Ukończyli co najmniej 1 moduł", n: 1240 },
      { etap: "Kliknęli następny krok", n: 335 }
    ],
    klikniecia: { "cik": 84, "feniks": 72, "czp-excordis": 61, "czp-viamed": 47, "owi": 38, "abramowicka": 19, "cozl": 12, "odnowa": 8 },
    kpi: [
      { id: "W1", nazwa: "Użytkownicy", wartosc: 1240, cel: 2000, jedn: "", opis: "osoby z ≥ 1 ukończonym modułem", extra: true },
      { id: "W2", nazwa: "Klikają następny krok", wartosc: 27, cel: 25, jedn: "%", opis: "335 osób kliknęło „zadzwoń / umów / mapa / człowiek”" },
      { id: "W3", nazwa: "Aktywne przypomnienia", wartosc: 318, cel: 500, jedn: "", opis: "tylko kontakt i termin, bez danych o zdrowiu" },
      { id: "W4", nazwa: "Wracają po miesiącu", wartosc: 21, cel: 20, jedn: "%", opis: "po 3 mies.: 9% (cel 10%)" },
      { id: "W5", nazwa: "Zrobili zaplanowany krok", wartosc: 34, cel: 30, jedn: "%", opis: "ankieta po 3 mies.: 19 z 56 odpowiedzi – mała próba, rośnie z czasem" }
    ]
  };

  var P = {};
  (window.MIEJSCA || []).forEach(function (m) { P[m.id] = m; });

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " "); }
  var CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  var CLOCK = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>';

  /* ---------- 1. wskaźniki ---------- */
  function renderKpi() {
    var sums = D.moduly.map(function (m) { return m.dane.reduce(function (a, b) { return a + b; }, 0); });
    document.getElementById("kpis").innerHTML = D.kpi.map(function (k) {
      var ok = k.wartosc >= k.cel;
      var pct = Math.min(k.wartosc / k.cel, 1) * 100;
      var extra = k.extra ? '<ul class="kpi-split">' + D.moduly.map(function (m, i) {
        return '<li><i style="background:' + m.kolor + '"></i>' + m.nazwa + ' <b class="num">' + fmt(sums[i]) + "</b>" + (sums[i] < 800 ? ' <span class="under">cel 800</span>' : "") + "</li>";
      }).join("") + "</ul>" : "";
      return '<article class="kpi">' +
        '<span class="kpi-id">' + k.id + "</span>" +
        '<h3 class="kpi-name">' + esc(k.nazwa) + "</h3>" +
        '<p class="kpi-val num">' + fmt(k.wartosc) + "<small>" + k.jedn + "</small></p>" +
        '<div class="meter" role="meter" aria-valuemin="0" aria-valuemax="' + k.cel + '" aria-valuenow="' + k.wartosc + '" aria-label="' + esc(k.nazwa) + ": " + k.wartosc + k.jedn + " z celu " + k.cel + k.jedn + '">' +
          '<i style="width:' + pct.toFixed(1) + '%"></i></div>' +
        '<p class="kpi-goal">' + (ok ? '<span class="ok">' + CHECK + "cel osiągnięty</span>" : '<span class="way">' + CLOCK + Math.round(k.wartosc / k.cel * 100) + "% celu</span>") +
          ' <span class="muted num">cel ' + (k.id === "W2" || k.id === "W5" ? "≥ " : "") + fmt(k.cel) + k.jedn + "</span></p>" +
        '<p class="kpi-desc">' + esc(k.opis) + "</p>" + extra + "</article>";
    }).join("");
  }

  /* ---------- 2. wykres tygodniowy (kolumny skumulowane) ---------- */
  var tip = document.getElementById("tip");
  function showTip(html, x, y) {
    tip.innerHTML = html; tip.hidden = false;
    var r = tip.getBoundingClientRect();
    var left = Math.min(x + 16, window.innerWidth - r.width - 12), top = Math.max(y - r.height - 14, 12);
    tip.style.left = left + "px"; tip.style.top = top + "px";
  }
  function hideTip() { tip.hidden = true; }

  function renderWeeks() {
    var W = 760, H = 300, L = 44, R = 10, T = 14, B = 46;
    var pw = W - L - R, ph = H - T - B, n = D.tygodnie.length, band = pw / n, bw = Math.min(22, band * 0.64);
    var totals = D.tygodnie.map(function (_, i) { return D.moduly.reduce(function (a, m) { return a + m.dane[i]; }, 0); });
    var max = 250, y = function (v) { return T + ph - v / max * ph; };
    var ev = {}; D.wyjazdy.forEach(function (w) { if (w.tydz != null) ev[w.tydz] = w; });
    var g = "";
    for (var t = 0; t <= max; t += 50) {
      g += '<line class="grid" x1="' + L + '" x2="' + (W - R) + '" y1="' + y(t) + '" y2="' + y(t) + '"/>' +
        '<text class="ax" x="' + (L - 8) + '" y="' + (y(t) + 4) + '" text-anchor="end">' + t + "</text>";
    }
    var cols = "";
    D.tygodnie.forEach(function (d, i) {
      var x = L + band * i + (band - bw) / 2, base = 0, segs = "";
      D.moduly.forEach(function (m, j) {
        var v = m.dane[i], y0 = y(base), y1 = y(base + v) + (j < D.moduly.length - 1 ? 0 : 0), h = y0 - y1 - (j > 0 ? 2 : 0);
        var top = y1, bot = y0 - (j > 0 ? 2 : 0);
        if (j === D.moduly.length - 1) {   // zaokrąglona tylko górna krawędź kolumny
          var r = Math.min(4, h);
          segs += '<path fill="' + m.kolor + '" d="M' + x + " " + bot + "V" + (top + r) + "Q" + x + " " + top + " " + (x + r) + " " + top + "H" + (x + bw - r) + "Q" + (x + bw) + " " + top + " " + (x + bw) + " " + (top + r) + "V" + bot + 'Z"/>';
        } else {
          segs += '<rect fill="' + m.kolor + '" x="' + x + '" y="' + top + '" width="' + bw + '" height="' + Math.max(h, 0) + '"/>';
        }
        base += v;
      });
      var label = "Tydzień od " + d + ": " + D.moduly.map(function (m) { return m.nazwa + " " + m.dane[i]; }).join(", ") + ", razem " + totals[i] + (ev[i] ? ". Terenowy PIT STOP: " + ev[i].miejsce : "");
      cols += '<g class="col" tabindex="0" data-i="' + i + '" aria-label="' + esc(label) + '">' +
        '<rect class="hit" x="' + (L + band * i) + '" y="' + T + '" width="' + band + '" height="' + (ph + 30) + '"/>' + segs +
        (ev[i] ? '<path class="ev" d="M' + (x + bw / 2) + " " + (T + ph + 10) + "l5 8h-10z" + '"/>' : "") + "</g>";
      if (i % 4 === 0) cols += '<text class="ax" x="' + (L + band * i + band / 2) + '" y="' + (H - 6) + '" text-anchor="middle">' + d + "</text>";
    });
    var last = totals[n - 1];
    document.getElementById("weekChart").innerHTML =
      '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Ukończone moduły tygodniowo, od 12.04 do 26.09.2027 (dane przykładowe)">' + g +
      '<line class="base" x1="' + L + '" x2="' + (W - R) + '" y1="' + y(0) + '" y2="' + y(0) + '"/>' + cols +
      '<text class="end" x="' + (W - R) + '" y="' + (y(last) - 8) + '" text-anchor="end">' + last + "</text></svg>";

    document.getElementById("weekLegend").innerHTML = D.moduly.map(function (m) {
      return '<span><i style="background:' + m.kolor + '"></i>' + m.nazwa + "</span>";
    }).join("") + '<span><svg viewBox="0 0 12 10" aria-hidden="true"><path class="ev" d="M6 1l5 8H1z"/></svg>terenowy PIT STOP</span>';

    var chart = document.getElementById("weekChart");
    function tipFor(el, x, y) {
      var i = +el.getAttribute("data-i");
      chart.querySelectorAll(".col").forEach(function (c) { c.classList.toggle("on", c === el); });
      showTip('<p class="tip-h">Tydzień od ' + D.tygodnie[i] + "</p>" +
        D.moduly.map(function (m) { return '<p class="tip-r"><i style="background:' + m.kolor + '"></i><b class="num">' + m.dane[i] + "</b> " + m.nazwa + "</p>"; }).join("") +
        '<p class="tip-r tip-sum"><b class="num">' + totals[i] + "</b> razem</p>" + (ev[i] ? '<p class="tip-ev">Terenowy PIT STOP: ' + esc(ev[i].miejsce) + "</p>" : ""), x, y);
    }
    chart.addEventListener("pointermove", function (e) { var c = e.target.closest(".col"); if (c) tipFor(c, e.clientX, e.clientY); });
    chart.addEventListener("pointerleave", function () { hideTip(); chart.querySelectorAll(".col.on").forEach(function (c) { c.classList.remove("on"); }); });
    chart.addEventListener("focusin", function (e) { var c = e.target.closest(".col"); if (c) { var r = c.getBoundingClientRect(); tipFor(c, r.left + r.width / 2, r.top + 40); } });
    chart.addEventListener("focusout", hideTip);

    document.getElementById("weekTable").innerHTML = '<table><thead><tr><th>Tydzień od</th>' + D.moduly.map(function (m) { return "<th>" + m.nazwa + "</th>"; }).join("") + "<th>Razem</th></tr></thead><tbody>" +
      D.tygodnie.map(function (d, i) { return "<tr><td>" + d + (ev[i] ? " ▲" : "") + "</td>" + D.moduly.map(function (m) { return '<td class="num">' + m.dane[i] + "</td>"; }).join("") + '<td class="num">' + totals[i] + "</td></tr>"; }).join("") + "</tbody></table>";
  }

  /* ---------- 3. lejek ---------- */
  function renderFunnel() {
    /* szare etapy, akcent tylko na kroku, który się liczy */
    var shades = ["#3A5168", "#4A6075", "#FF5A1F"], max = D.lejek[0].n;
    document.getElementById("funnel").innerHTML = '<ol class="funnel">' + D.lejek.map(function (s, i) {
      var prev = i ? D.lejek[i - 1].n : null;
      return '<li><div class="f-lbl"><span>' + esc(s.etap) + "</span>" + (prev ? '<span class="muted num">' + Math.round(s.n / prev * 100) + "% poprzedniego etapu</span>" : "") + "</div>" +
        '<div class="f-row"><i style="width:' + (s.n / max * 100).toFixed(1) + "%;background:" + shades[i] + '"></i><b class="num">' + fmt(s.n) + "</b></div></li>";
    }).join("") + "</ol>";
  }

  /* ---------- 4. terenowe PIT STOP-y ---------- */
  function renderField() {
    var done = D.wyjazdy.filter(function (w) { return !w.plan; });
    document.getElementById("fieldDone").textContent = done.length;
    var sq = done.reduce(function (a, w) { return a + w.qr; }, 0), sp = done.reduce(function (a, w) { return a + w.przeglady; }, 0);
    document.getElementById("field").innerHTML = '<table class="ptable"><thead><tr><th>Data</th><th>Miejsce</th><th class="r">Wejścia z QR</th><th class="r">Przeglądy</th></tr></thead><tbody>' +
      D.wyjazdy.map(function (w) {
        return '<tr class="' + (w.plan ? "plan" : "") + '"><td class="num">' + w.data + "</td><td>" + esc(w.miejsce) + "</td>" +
          (w.plan ? '<td class="r" colspan="2"><span class="tag">zaplanowany</span></td>' : '<td class="r num">' + w.qr + '</td><td class="r num">' + w.przeglady + "</td>") + "</tr>";
      }).join("") + '</tbody><tfoot><tr><td></td><td>Razem po ' + done.length + ' wyjazdach</td><td class="r num">' + fmt(sq) + '</td><td class="r num">' + sp + "</td></tr></tfoot></table>";
  }

  /* ---------- 5. kliknięcia w miejsca ---------- */
  function renderPlaces() {
    var rows = Object.keys(D.klikniecia).map(function (id) { return { id: id, n: D.klikniecia[id], nazwa: P[id] ? P[id].nazwa : id }; })
      .sort(function (a, b) { return b.n - a.n; });
    var max = rows[0].n;
    document.getElementById("places").innerHTML = '<ul class="bars">' + rows.map(function (r) {
      var hidden = r.n < 10;
      return '<li><span class="b-lbl">' + esc(r.nazwa) + '</span><span class="b-row">' +
        (hidden ? '<span class="muted">poniżej 10 – ukryte</span>' : '<i style="width:' + (r.n / max * 100).toFixed(1) + '%"></i><b class="num">' + r.n + "</b>") + "</span></li>";
    }).join("") + "</ul>";
  }

  renderKpi(); renderWeeks(); renderFunnel(); renderField(); renderPlaces();
})();
