# Źródła

Każda liczba, nazwa programu, adres i telefon w projekcie ma tu swój wiersz. **AI nie jest źródłem.** Każdy link klikamy ręcznie i sprawdzamy, czy liczba naprawdę tam jest, za jaki rok i dla jakiej grupy wiekowej.
Preferowane źródła: GUS, NFZ, PZH-NIZP, KRN/KCO, KCPU, KPP, WHO, raporty Miasta Lublin, publikacje. Artykuł prasowy tylko wtedy, gdy odsyła do danych.

**Statusy:** `kandydat` (znalezione, nie sprawdzone ręcznie) → `sprawdzone` (osoba kliknęła i potwierdziła) → `na slajd`.

---

## 1. Problem: dane (U03)

Po 2–3 źródła na obszar. Kolumna „co z tego wynika” = jedno zdanie dla jury.

### 1.1 Zdrowie psychiczne

| # | Teza / liczba | Źródło (link) | Rok | Grupa | Co z tego wynika | Status |
|---|---|---|---|---|---|---|
| P1 | W 2023 r. w Polsce samobójstwem zmarło 5 233 osób, w tym 4 404 mężczyzn (84,1%) | Demagog, analiza danych Policji: https://demagog.org.pl/analizy_i_raporty/samobojstwa-w-2023-roku-analizujemy-pelne-dane-policji · dane źródłowe: statystyka.policja.pl `[DO SPRAWDZENIA – link do danych KGP]` | 2023 | wszyscy | Ponad 8 na 10 osób, które odebrały sobie życie, to mężczyźni | kandydat |
| P2 | | | | | | |
| P3 | | | | | | |

### 1.2 Uzależnienia

| # | Teza / liczba | Źródło (link) | Rok | Grupa | Co z tego wynika | Status |
|---|---|---|---|---|---|---|
| U1 | Co najmniej jeden wskaźnik ryzykownego picia wystąpił u 29,6% mężczyzn i 18% kobiet | PAP Zdrowie: https://zdrowie.pap.pl/uzaleznienia/ile-pije-statystyczny-polak · `[DO SPRAWDZENIA – nazwa i rok badania źródłowego]` | `[?]` | dorośli | Ryzykowne picie dotyczy częściej mężczyzn | kandydat |
| U2 | | | | | | |
| U3 | | | | | | |

### 1.3 Nowotwory

| # | Teza / liczba | Źródło (link) | Rok | Grupa | Co z tego wynika | Status |
|---|---|---|---|---|---|---|
| N1 | Nowotwory jądra to 1,6% zachorowań na nowotwory złośliwe u mężczyzn, ale w wieku 20–44 lata najczęstszy nowotwór złośliwy (25% zachorowań). W 2023 r. 1 321 zachorowań, 137 zgonów | Krajowy Rejestr Nowotworów, cyt. za Nauka w Polsce: https://naukawpolsce.pl/aktualnosci/news,112751,ekspert-rak-jadra-wczesnie-wykryty-jest-uleczalny.html · `[DO SPRAWDZENIA – tabela na onkologia.org.pl]` | 2023 | mężczyźni 20–44 | Najczęstszy nowotwór młodych mężczyzn, a wcześnie wykryty jest dobrze uleczalny | kandydat |
| N2 | | | | | | |
| N3 | | | | | | |

### 1.4 Tezy z `MASTER_PROMPT.md` 4.3

Każdą tezę zamieniamy na `[ŹRÓDŁO: Px/Ux/Nx]` albo skreślamy.

| Teza | Wynik |
|---|---|
| Rak jądra to jeden z najczęstszych nowotworów u mężczyzn 20–39 lat; wcześnie wykryty jest dobrze uleczalny | → N1 (uwaga: KRN podaje grupę 20–44) |
| Mężczyźni stanowią zdecydowaną większość osób, które odbierają sobie życie w Polsce | → P1 |
| Młodzi mężczyźni rzadziej niż kobiety zgłaszają się po pomoc psychologiczną | `[DO SPRAWDZENIA]` |
| Ryzykowne picie i używki są częstsze u młodych mężczyzn | → U1 (częściowo: brak podziału na wiek) |
| Miasto ma gminny program profilaktyki uzależnień | → L1 |
| Lublin ma miejskie programy zdrowotne i punkty pomocy psychologicznej | → L2, M1–M3 |
| NFZ/MZ nie mają dedykowanego bilansu zdrowia dla młodych mężczyzn | `[DO SPRAWDZENIA]` |

### 1.5 Trzy liczby na slajd 2

| Obszar | Liczba | Źródło | Status |
|---|---|---|---|
| Psychika | | | |
| Uzależnienia | | | |
| Nowotwory | | | |

---

## 2. Co już robi Lublin i inni (U04)

| Działanie | Kto | Dla kogo | Czego brakuje młodym mężczyznom | Źródło |
|---|---|---|---|---|
| L1. Gminny Program Profilaktyki i Rozwiązywania Problemów Alkoholowych oraz Przeciwdziałania Narkomanii dla Miasta Lublin 2024–2026 | Miasto Lublin | mieszkańcy | | https://lublin.eu/mieszkancy/zdrowie/uzaleznienia-i-przemoc-domowa/punkty-informacyjno-konsultacyjne |
| L2. Punkty informacyjno-konsultacyjne (alkohol, narkotyki, uzależnienia behawioralne), bezpłatne | Miasto Lublin | mieszkańcy, w tym młodzież i dorośli | | jw. |
| | | | | |
| | | | | |
| | | | | |

**Z czego Miasto mogłoby finansować projekt** `[DO SPRAWDZENIA u mentora]`:

1.
2.
3.

**3 pytania do mentora o finansowanie** (kopiujemy też do `ZALOZENIA.md`):

1.
2.
3.

---

## 3. Miejsca pomocy i telefony (U08 → `makieta/dane/miejsca.json`)

Kandydaci znalezieni na oficjalnych stronach 12.12.2026. **Do ręcznego sprawdzenia (U08, potem U16).**

| # | Miejsce | Moduł | Adres | Telefon | Godziny | Darmowe | Źródło | Status |
|---|---|---|---|---|---|---|---|---|
| M1 | Centrum Interwencji Kryzysowej w Lublinie (jednostka Miasta) | Głowa | ul. Probostwo 6a | 81 466 55 46; całodobowy telefon zaufania 733 588 900 | pn–pt 7–19, sob 7–15 | tak | https://bip.lublin.eu/jednostki-organizacyjne-miasta-lublin/jednostki-budzetowe-opieki-spolecznej-i-pracy/centrum-interwencji-kryzysowej-w-lublinie,17,23660,2.html · https://cik.lublin.eu/o-nas/poznaj-nas | kandydat |
| M2 | Centrum Zdrowia Psychicznego „EX Cordis”, punkt zgłoszeniowo-koordynacyjny | Głowa | ul. Lwowska 12 | 783 703 500 lub 783 403 200 | `[DO SPRAWDZENIA]` | tak, NFZ, bez skierowania | https://lublin.eu/mieszkancy/zdrowie/aktualnosci/ogolnopolski-dzien-walki-z-depresja,735,1345,1.html | kandydat |
| M3 | Centrum Zdrowia Psychicznego VIAMED, punkt zgłoszeniowo-koordynacyjny | Głowa | ul. Szewska 4/7 (wg lublin.eu: Szewska 6a) `[DO SPRAWDZENIA]` | 81 506 58 58 | całodobowo | tak, NFZ, bez skierowania | https://czp.viamed.pl | kandydat |
| M4 | Ośrodek Wczesnej Interwencji dla Osób z Problemem Alkoholowym i ich Rodzin (CIK) | Paliwo | `[DO SPRAWDZENIA]` | 81 466 54 23 | `[DO SPRAWDZENIA]` | tak | https://cik.lublin.eu/o-nas/poznaj-nas | kandydat |
| M5 | FENIKS Profilaktyka i Terapia Uzależnień: rozmowa motywująca / terapia (program Miasta 2026, bez zapisów) | Paliwo | ul. Środkowa 13/9 | — | śr 17–19, czw 13–16 (wybrane daty) | tak | https://lublin.eu/mieszkancy/zdrowie/aktualnosci/bezplatna-pomoc-specjalistyczna-dla-osob-zmagajacych-sie-z-uzaleznieniem,754,1345,1.html | kandydat |
| M6 | Stowarzyszenie „OdNowa” Centrum Wsparcia i Leczenia Uzależnień (program Miasta 2026) | Paliwo | ul. Głęboka 17 | — | śr 17–19 (wybrane daty) | tak | jw. | kandydat |
| M7 | Poradnia Terapii Uzależnienia od Alkoholu / od Substancji Psychoaktywnych, Szpital Neuropsychiatryczny | Paliwo | ul. Abramowicka 4b | 81 728 63 73; 81 744 22 28 | pn–pt 8–20 | tak, NFZ | https://www.snzoz.lublin.pl/index.php?s=2&l=10 | kandydat |
| M8 | Centrum Onkologii Ziemi Lubelskiej, Poradnia Urologiczna | Podwozie | ul. dr. K. Jaczewskiego 7 | rejestracja 81 454 15 00 | `[DO SPRAWDZENIA]` | NFZ, `[DO SPRAWDZENIA – czy wymaga skierowania]` | https://cozl.eu/pacjent/kontakt | kandydat |
| M9 | | | | | | | | |
| M10 | | | | | | | | |

### Telefony kryzysowe (sprawdzić na stronach oficjalnych przed wpisaniem do makiety)

| Numer | Co | Kiedy | Źródło | Status |
|---|---|---|---|---|
| 112 | numer alarmowy | całą dobę | | kandydat |
| 800 70 2222 | Centrum Wsparcia dla osób dorosłych w stanie kryzysu psychicznego | całą dobę, bezpłatnie | https://centrumwsparcia.pl `[DO SPRAWDZENIA]` | kandydat |
| 733 588 900 | Telefon zaufania CIK Lublin, dyżur psychologa | całą dobę | https://cik.lublin.eu/o-nas/poznaj-nas | kandydat |
| 116 123 | telefon zaufania dla dorosłych w kryzysie emocjonalnym | `[DO SPRAWDZENIA – godziny]` | | kandydat |
| 116 111 | telefon zaufania dla dzieci i młodzieży (<18) | `[DO SPRAWDZENIA]` | | kandydat |

---

## 4. Narzędzia przesiewowe (U08)

| Moduł | Narzędzie | Bezpłatne? | Polska walidacja? | Źródło | Status |
|---|---|---|---|---|---|
| Głowa | `[DO SPRAWDZENIA]` | | | | |
| Paliwo | AUDIT / AUDIT-C `[DO SPRAWDZENIA]` | | | | |
| Podwozie | instrukcja samobadania jąder | | n/d | | |

---

## 5. Weryfikacja końcowa (U16)

Każda liczba, nazwa, adres i telefon ze slajdów i z karty, sprawdzone kliknięciem.

| Slajd / karta | Teza | Źródło | OK? | Kto sprawdził |
|---|---|---|---|---|
| | | | | |
