# Tablica zadań – PIT STOP Lublin

Status: wolne / w toku / do przeglądu / gotowe. Biorąc zadanie: wpisz nick + „w toku” i od razu commit + push (to jedyna zmiana prosto na `main`).
Szczegóły i kryteria gotowości: `MASTER_PROMPT.md`, sekcja 5.2. Każde zadanie kończy się commitem osoby, która je zrobiła.

**Decyzja zespołu:** U05 (rozmowy) wycofane. Gdzie brakuje danych (persona, cytaty, dane panelu Miasta, wyniki przeglądu), używamy danych **przykładowych** i opisujemy je na slajdach i w makiecie jako „przykład ilustracyjny” / „dane przykładowe”. Liczby o rzeczywistości (slajd 2) nadal tylko ze źródeł.

**Bez podziału na role:** każdy bierze to, co może zrobić. Decyzje (kierunek, nazwa, zmiany stylu) podejmujemy wspólnie.
**Kolejność brania:** 1) dowolne wolne ★, którego zależności są gotowe → 2) P0 → 3) P1 → 4) P2.
**Gałąź:** każde zadanie na **osobnej gałęzi** `uNN-krotka-nazwa` (np. `u03-zrodla`), na koniec PR do `main`. **Merge do `main` dopiero, gdy mamy pewność, że działa:** „działa” = otwiera się dwuklikiem offline, nic innego się nie zepsuło (prezentacja i makieta dalej działają), kryterium gotowości z tablicy spełnione, a druga osoba z zespołu to sprawdziła. Do tego czasu status „do przeglądu”, po merge'u „gotowe”. **Zasada 10 minut:** czekasz dłużej? Pracuj na atrapie albo weź inne zadanie.

| ID | Zadanie | Zależy od | Status | Kto (nick GitHub) | Gałąź | Notatka przekazania |
|---|---|---|---|---|---|---|
| ★U01 | Repo, struktura, tablica, zaproszenia, pytania do organizatorów | — | w toku | Kamson2077 | main | Zrobione: repo, struktura, tablica, szablony `docs/`, `.gitattributes`. Zostało: zaproszenie zespołu, pytania do organizatorów (`docs/ZALOZENIA.md` O1–O8) |
| ★U01b | Tożsamość w gicie + pierwszy commit (wpisanie się do tablicy przy pierwszym zadaniu) | U01 | wolne | | | |
| ★U02 | Szkielet `prezentacja/index.html` (10 slajdów) + `KARTA_PROJEKTU.md` | — | w toku | Kamson2077 | | Zrobione: szkielet `KARTA_PROJEKTU.md`. Zostało: `prezentacja/index.html` (10 slajdów) |
| ★U03 | 6–9 źródeł (po 2–3 na: uzależnienia, psychika, nowotwory) | — | gotowe | bartektymochowicz-collab | u03-zrodla | 9 źródeł w `docs/ZRODLA.md`, 3 liczby na slajd sprawdzone kliknięciem (P1, U1, N1). Pozostałe wiersze: kandydat. Otwarte: teza o braku bilansu zdrowia NFZ. Wypchnięte na main bez przeglądu drugiej osoby (decyzja autora). |
| ★U04 | Co już robi Lublin i inni + z czego Miasto może finansować | — | gotowe | Bianka | u04-co-robi-lublin | Sekcja 2 w `docs/ZRODLA.md`: 8 działań, luka, 3 źródła finansowania, 3 pytania do mentora (do przeniesienia do `ZALOZENIA.md`). Uwaga do tezy U03: NFZ ma od 5.05.2025 bilans „Moje Zdrowie” od 20 r.ż. (wiersz N1), więc teza „brak bilansu” wymaga przeformułowania. Wypchnięte bez przeglądu drugiej osoby (decyzja autorki). |
| ★U06 | Kierunek zamrożony, jedno zdanie, nazwa (do 10:30) | U03, U04 | gotowe | bartektymochowicz-collab | main | Kierunek, nazwa i zdanie (`MASTER_PROMPT.md` 6), porównanie kierunków (`docs/ZALOZENIA.md`). Rozmowa z mentorem wykreślona; pytania M1–M11 zostają otwarte. |
| ★U07 | Persona + ścieżka 5 kroków + bariery | U06 | gotowe | Bianka | u07-persona | `docs/PERSONA.md`: persona przykładowa (podpis „przykład ilustracyjny”), 3 bariery, ścieżka 5 kroków. Kierunek z U06 potwierdzony. |
| ★U08 | Treści 3 modułów (Głowa, Paliwo, Podwozie) + lista miejsc pomocy w Lublinie | U06 | gotowe | Kamson2077 | u08-tresci-miejsca | `docs/MODULY.md`, `makieta/dane/moduly.js`, `miejsca.js`. Brzmienie pytań i progi robocze – do zatwierdzenia; miejsca i telefony do weryfikacji w U16 |
| ★U08b | Scenariusz Mechanika: 4–5 rozmów + granice asystenta | U08 | gotowe | Kamson2077 | u08b-mechanik | `docs/MECHANIK.md` + `makieta/dane/mechanik.js`: 4 rozmowy + kryzysowa + odpowiedź zastępcza. Gałąź na bazie u08 |
| ★U09 | Klikalna aplikacja webowa, 5 ekranów | U07 | gotowe | Kamson2077 | u09-aplikacja | `makieta/index.html` + `assets/app.{css,js}`: deska, moduły, wynik, mapa, przypomnienia. Responsywna, offline. Gałąź na bazie u08b |
| ★U09b | Czat Mechanika, który wygląda, że działa | U09, U08b | gotowe | Kamson2077 | u09b-czat-mechanika | `makieta/assets/mechanik-chat.js`: 4 rozmowy + kryzysowa + odpowiedź zastępcza, efekt pisania, przyciski akcji, stała stopka. Gałąź na bazie u09 |
| ★U09c | Panel Miasta (dane przykładowe) | U13 | do przeglądu | Kamson2077 | u09c-panel-miasta | `makieta/panel.html` + `assets/panel.{css,js}`: 5 wskaźników W1–W5 z celami z `docs/WSKAZNIKI.md` (U13, gałąź `u13-wskazniki`), wykres tygodniowy, lejek, terenowe PIT STOP-y, kliknięcia w miejsca. Wszystko na danych przykładowych, wyraźnie podpisanych. Link z aplikacji (panel boczny). Zostało: link ze slajdu 8 (U15) |
| U10 (P0) | 2 materiały kampanii | U06 | gotowe | bejcior | u10-materialy | Plakat namiotu, post i rolka 15 s w `makieta/assets/` (HTML + PNG), opis w `makieta/assets/KAMPANIA.md`. QR to atrapa. Teksty zgodne z U06 (nazwa PIT STOP Lublin). Działa offline, bez zewnętrznych odwołań. Zostało: `plakat-namiot.png` na slajd 6 w U15. Zmergowane bez przeglądu drugiej osoby (decyzja autora). |
| ★U11 | Plan realizacji: operator, partnerzy, harmonogram 2027 | U06 | gotowe | bartektymochowicz-collab | main | `docs/PLAN.md` + wiersze w `KARTA_PROJEKTU.md`. Role i partnerzy to propozycje, nikt nie był pytany. |
| ★U12 | Budżet pilotażu (jednorazowy + roczny) + koszt na użytkownika | U11 | gotowe | Bianka | u12-budzet | `docs/BUDZET.md` + skrót w karcie. Kwoty to założenia zespołu (nie wyceny); liczba użytkowników (2 000) robocza do zastąpienia wartością z U13. |
| ★U13 | Przewidywany efekt + wskaźniki | U06 | gotowe | bejcior | u13-wskazniki | `docs/WSKAZNIKI.md`: cel główny + 3 cele (slajd 4), 5 wskaźników W1–W5 bez danych o zdrowiu, łańcuch efektu, ograniczenia, treść slajdu 8. Skrót w `KARTA_PROJEKTU.md`, 2 000 użytkowników wpisane do `BUDZET.md`. Cele to `[ZAŁOŻENIE]`, kierunek potwierdzony w U06. Odblokowuje U09c. Zmergowane bez przeglądu drugiej osoby (decyzja autora). |
| U14 (P0) | Ryzyka, trwałość, kompletna karta projektu A4 | U11–U13 | do przeglądu | Bianka | u14-ryzyka-karta | Karta kompletna (cel i wskaźniki z U13). Do sprawdzenia: czy mieści się na jednej A4 po wydruku/PDF. |
| ★U15 | Slajdy uzupełnione treścią z zadań (do 16:00) | U03–U13 | wolne | | | |
| ★U16 | Weryfikacja liczb, nazw, adresów, telefonów | U15 | do przeglądu | bartektymochowicz-collab | main | tabela w `docs/ZRODLA.md` sekcja 5; błędy do poprawienia przez autorów |
| ★U17 | Scenariusz pitchu + 2 próby + pytania jury | U15 | wolne | | | |
| ★U18 | Kontrola końcowa: Pages, offline, PDF, autorzy commitów | U15, U16 | wolne | | | |
| U19 (P1) | Mini-ankieta na miejscu (n=10) | U06 | wolne | | | |
| U20 (P2) | Ekran „Jak działa Mechanik i co z Twoimi danymi” | U09b | gotowe | bartektymochowicz-collab | main | Ekran `makieta/index.html#dane` (3 karty z ikonami), link pod czatem Mechanika. |
