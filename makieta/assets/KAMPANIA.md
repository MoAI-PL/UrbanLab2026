# U10 – materiały kampanii PIT STOP Lublin

Dwa materiały w języku grupy: bez moralizowania, bez straszenia, bez „prawdziwego faceta”. Styl z sekcji 6 (asfalt, pomarańcz pit stopu, zielony), czcionki systemowe, bez CDN. Wszystko otwiera się dwuklikiem offline.

| Plik | Co to | Format | Gdzie używamy |
|---|---|---|---|
| `plakat-namiot.html` / `.png` | Plakat na namiot terenowego PIT STOP-u | 1240×1754 (A3, druk: Ctrl+P → A3, bez marginesów) | namiot na boisku, w zakładzie pracy, na uczelni, na e-sporcie; **slajd 6** |
| `post-klub.html` / `.png` | Post klubu ligi amatorskiej: zapowiedź PIT STOP-u po meczu | 1080×1350 (4:5) | Instagram/Facebook klubu |
| `rolka-klub.html` + `rolka-klub-1…4.png` | Rolka/story 15 s, 4 sceny w pętli | 1080×1920 (9:16) | Reels/TikTok/story klubu; `?klatka=1…4` pokazuje jedną scenę |

## Teksty

**Plakat:** „Auto ma przegląd co rok. A Ty?” → 10 minut w telefonie, bez konta, bez nazwiska, bez kolejki → 3 kontrolki (Głowa / Paliwo / Podwozie) → „Zeskanuj. Zrób przegląd. Mechanik powie, co dalej.” → „To nie diagnoza. Wynik zostaje w Twoim telefonie. Edukator jest w namiocie.”

**Post:** „Rozgrzewka. Mecz. Przegląd. Trzecia połowa.” Przegląd wchodzi w zwykły rytuał meczu, nic nie odbiera. Pola `[data]`, `[boisko]`, `[nazwa ligi]` wypełnia klub.

Podpis pod post (do wklejenia przez klub):
> Po sobotnim meczu przy boisku stoi namiot PIT STOP. 10 minut w telefonie: głowa, paliwo, podwozie. Bez konta, wynik zostaje u Ciebie. Robimy całą drużyną, potem trzecia połowa 🏁 QR na bandzie, link w bio.

**Rolka (15 s):**
1. 0–4 s: „Ostatni przegląd: Auto ✔, Rower ✔, Ty ???”. „No właśnie.”
2. 4–7,5 s: „Trzy kontrolki.” Telefon: Głowa OK, Paliwo „sprawdź”, Podwozie OK.
3. 7,5–11 s: „Żółta? Spoko. Pytasz Mechanika.” „Co mam z tym zrobić?”, potem odpowiedź i przyciski „Pokaż na mapie / Zadzwoń”.
4. 11–15 s: „Przegląd techniczny faceta. 10 minut, bez konta i nazwiska, za darmo. Sobota, po meczu.”

## Jak to obronić przed jury (2–3 zdania)
Nie mówimy „zbadaj się”, tylko podpinamy przegląd pod coś, co Kuba i tak robi: mecz, trzecią połowę, sprawdzanie auta. Żółta kontrolka to „spoko, zapytaj Mechanika”, a nie powód do strachu, i zawsze kończy się konkretnym krokiem. Materiały rozsyła klub ze swojego konta, więc trafiają do ludzi, którzy sami nie szukają edukacji zdrowotnej.

## Do sprawdzenia / do decyzji
- Nazwa „PIT STOP Lublin” jest robocza (U06). Po zmianie nazwy podmieniamy logo i teksty.
- **QR na plakacie to atrapa.** W pilotażu wstawiamy kod z linkiem do aplikacji.
- „10 minut” i „ok. 2 min na moduł” pochodzą z założeń projektu (4.4) i `moduly.js`. Potwierdzamy na teście makiety.
- Rolka, scena 3: „miejsce w Lublinie, bez skierowania” `[DO SPRAWDZENIA – U08]`. Musi pasować do miejsca z `miejsca.js` (np. pomoc psychologiczna bez skierowania).
- Bez logo Miasta, klubów i ligi, dopóki nie ma zgody partnerów.
- Na materiałach nie ma numerów telefonów. Telefony kryzysowe są w aplikacji i w czacie Mechanika (sprawdzane w U08/U16).
