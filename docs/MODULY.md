# Treści modułów aplikacji

**Zadanie:** U08. Zależy od: U06 (wcześniej: kierunek z `MASTER_PROMPT.md` 4.4).
**Kryterium gotowości:** ten plik + `makieta/dane/miejsca.js`; każde miejsce i narzędzie ma źródło w `docs/ZRODLA.md`.
**Pliki w makiecie:** pytania i progi → `makieta/dane/moduly.js`, miejsca i telefony → `makieta/dane/miejsca.js`. Aplikacja czyta treści z tych plików, więc zmiana treści nie wymaga zmiany kodu.

**Zasady:**
- Moduły **nie diagnozują**. Kolor kontrolki to sygnał „warto sprawdzić”.
- Narzędzia przesiewowe tylko bezpłatne i (jeśli to możliwe) zwalidowane po polsku.
- Język bez moralizowania i straszenia. Ton konkretny, sportowy, z humorem.
- Wyniki zostają w przeglądarce użytkownika (nic nie idzie na serwer).

> **Stan:** treści robocze na pokaz. Brzmienie pytań to nasze tłumaczenie robocze. Przed wdrożeniem podmieniamy je na oficjalne polskie wersje narzędzi, a progi zatwierdza specjalista (`[DO SPRAWDZENIA]` przy każdym narzędziu).

---

## Głowa (zdrowie psychiczne)

- **Narzędzie:** PHQ-4 (Patient Health Questionnaire-4: 2 pytania o lęk z GAD-2 + 2 pytania o nastrój z PHQ-2). Kwestionariusze PHQ są bezpłatne do użytku. `[DO SPRAWDZENIA – oficjalna polska wersja i walidacja, źródło: phqscreeners.com]`
- **Wstęp:** „Jak często w ostatnich 2 tygodniach dokuczało Ci…”
- **Odpowiedzi:** wcale (0) · kilka dni (1) · więcej niż połowę dni (2) · prawie codziennie (3)
- **Pytania:**
  1. Nerwowość, niepokój albo bycie „na krawędzi”
  2. Nie możesz przestać się martwić albo nie panujesz nad zamartwianiem się
  3. Mała chęć albo brak przyjemności z robienia rzeczy
  4. Przygnębienie, smutek albo poczucie beznadziei
- **Kolory kontrolki** (suma 0–12; progi wg autorów PHQ-4 `[DO SPRAWDZENIA]`):

| Kolor | Zakres wyniku | Co pokazujemy | Następny krok |
|---|---|---|---|
| 🟢 zielony | 0–2 | „Silnik chodzi równo.” | przypomnienie: przegląd za 12 mies. |
| 🟡 żółty | 3–5 | „Coś stuka. Warto pogadać z kimś, zanim się rozkręci.” | Mechanik + punkt bez skierowania (CZP, CIK) |
| 🔴 czerwony | 6–12 | „Ta kontrolka świeci mocno. Nie zostawaj z tym sam.” | **zawsze:** telefony kryzysowe + „porozmawiaj z człowiekiem” + CZP |

- **Procedura kryzysowa:** przy czerwonej kontrolce pokazujemy od razu 800 70 2222 (24/7), 733 588 900 (CIK Lublin, 24/7), 112 i przycisk „porozmawiaj z człowiekiem”. W terenie: psycholog na miejscu i ciepłe przekazanie.

## Paliwo (używki)

- **Narzędzie:** AUDIT-C (3 pierwsze pytania testu AUDIT Światowej Organizacji Zdrowia). AUDIT jest bezpłatny, ma polską wersję (PARPA). `[DO SPRAWDZENIA – polska wersja PARPA, progi dla mężczyzn]`
- **Porcja standardowa:** 10 g czystego alkoholu, czyli ok. 250 ml piwa 5%, 100 ml wina 12% albo 30 ml wódki 40%. `[DO SPRAWDZENIA – źródło PARPA/KCPU]`
- **Pytania:**
  1. Jak często pijesz alkohol? — nigdy (0) · raz w miesiącu lub rzadziej (1) · 2–4 razy w miesiącu (2) · 2–3 razy w tygodniu (3) · 4 razy w tygodniu lub częściej (4)
  2. Ile porcji wypijasz w typowy dzień, kiedy pijesz? — 1–2 (0) · 3–4 (1) · 5–6 (2) · 7–9 (3) · 10 lub więcej (4)
  3. Jak często wypijasz 6 lub więcej porcji za jednym razem? — nigdy (0) · rzadziej niż raz w miesiącu (1) · raz w miesiącu (2) · raz w tygodniu (3) · codziennie lub prawie codziennie (4)
  4. *(bez punktów, tylko do rozmowy z Mechanikiem)* Czy w ostatnim miesiącu brałeś coś jeszcze? — nie · marihuana · inne substancje · wolę nie mówić
- **Kolory kontrolki** (suma 0–12; dla mężczyzn wynik od 4–5 w górę oznacza picie ryzykowne `[DO SPRAWDZENIA – próg w polskiej wersji]`):

| Kolor | Zakres wyniku | Co pokazujemy | Następny krok |
|---|---|---|---|
| 🟢 zielony | 0–3 | „Bak w normie.” | przypomnienie: przegląd za 12 mies. |
| 🟡 żółty | 4–7 | „Spalanie powyżej normy. Z czasem zaczyna kosztować: sen, formę, kasę.” | Mechanik + bezpłatna rozmowa motywująca (FENIKS, OdNowa), OWI CIK |
| 🔴 czerwony | 8–12 | „Silnik pracuje na rezerwie. Warto pogadać ze specjalistą.” | Mechanik + poradnia terapii uzależnień (Abramowicka), OWI CIK |

## Podwozie (samobadanie i nowotwory)

Moduł **uczy** i mówi „z tym objawem idź do lekarza”. Nie ocenia, co to jest.

- **Instrukcja samobadania jąder (raz w miesiącu)** `[DO SPRAWDZENIA – źródło: np. materiały NIO-PIB / onkologia.org.pl lub kampanii Movember]`:
  1. **Po ciepłym prysznicu.** Skóra moszny jest wtedy rozluźniona.
  2. **Każde jądro osobno.** Delikatnie roluj je między kciukiem a palcami obu rąk.
  3. **Szukaj zmian:** guzka, twardego miejsca, zmiany wielkości lub kształtu.
  4. **Z tyłu jest najądrze**, miękki „sznurek”. To normalne, nie guzek.
- **Objawy, z którymi trzeba iść do lekarza** `[DO SPRAWDZENIA – to samo źródło]`:
  - guzek albo stwardnienie w jądrze, nawet niebolesne,
  - powiększenie jądra albo wyraźna zmiana kształtu,
  - uczucie ciężaru w mosznie, tępy ból w podbrzuszu lub pachwinie.
  - **Nagły, silny ból jądra → od razu SOR albo 112.**
- **Kolory kontrolki:**

| Kolor | Kiedy | Co pokazujemy | Następny krok |
|---|---|---|---|
| 🟢 zielony | samobadanie zrobione, nic nowego | „Podwozie sprawdzone. Kolejny przegląd za miesiąc.” | przypomnienie za miesiąc |
| 🟡 żółty | coś niepokoi | „Coś wyczułeś? Pokaż to lekarzowi. To szybka, rutynowa sprawa.” | lekarz rodzinny (POZ) → ewentualnie urolog (COZL) |

---

## Miejsca pomocy do mapy

Plik: `makieta/dane/miejsca.js`. Źródła i statusy: `docs/ZRODLA.md`, sekcja 3. Pole `geo` to współrzędne [szerokość, długość] ustalone z adresu przez Nominatim (OpenStreetMap) 12.12.2026; `null` = miejsce bez pinezki. Mapę Lublina generuje `narzedzia/mapa_osm.py` z danych OpenStreetMap (© autorzy OpenStreetMap, ODbL) – wynik: `makieta/assets/mapa-lublin.svg` + `makieta/dane/mapa.js`.

| id | Miejsce | Moduł |
|---|---|---|
| `cik` | Centrum Interwencji Kryzysowej, ul. Probostwo 6a | Głowa, Paliwo |
| `czp-excordis` | Centrum Zdrowia Psychicznego „EX Cordis”, ul. Lwowska 12 | Głowa |
| `czp-viamed` | Centrum Zdrowia Psychicznego VIAMED, ul. Szewska 4/7 | Głowa |
| `owi` | Ośrodek Wczesnej Interwencji (CIK), tel. 81 466 54 23 | Paliwo |
| `feniks` | FENIKS – rozmowa motywująca, ul. Środkowa 13/9 | Paliwo |
| `odnowa` | Stowarzyszenie „OdNowa”, ul. Głęboka 17 | Paliwo |
| `abramowicka` | Poradnia Terapii Uzależnień, ul. Abramowicka 4b | Paliwo |
| `poz` | Twój lekarz rodzinny (POZ) | Podwozie (i pierwszy krok w pozostałych) |
| `cozl` | Centrum Onkologii Ziemi Lubelskiej – Poradnia Urologiczna, ul. Jaczewskiego 7 | Podwozie |
| `mosznowladcy` | Mosznowładcy – bezpłatne USG jąder (mobilny gabinet, terminy na stronie akcji) | Podwozie |

## Telefony kryzysowe

W `makieta/dane/miejsca.js` jako `window.TELEFONY`. Wszystkie mają status „kandydat” w `docs/ZRODLA.md` i **muszą zostać sprawdzone na stronie oficjalnej przed pokazem (U16)**.

| Numer | Co |
|---|---|
| 112 | numer alarmowy |
| 800 70 2222 | Centrum Wsparcia dla osób w kryzysie psychicznym, całą dobę |
| 733 588 900 | Telefon zaufania CIK Lublin, całą dobę |
| 116 123 | telefon zaufania dla dorosłych w kryzysie emocjonalnym (całą dobę) |
