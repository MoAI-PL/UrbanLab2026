# MASTER PROMPT – Urban Lab Challenge 2026 · „PIT STOP Lublin” (nazwa robocza) · v2: aplikacja webowa + asystent AI

> ## 1. Instrukcja dla zespołu
>
> 1. Otwórz swojego agenta (Claude Code / Copilot / Gemini) w sklonowanym repo.
> 2. Wklej **cały ten plik** jako pierwszą wiadomość.
> 3. Dopisz pod spodem jedno z dwóch:
>    - **„Biorę zadanie Uxx”**, albo
>    - **„Zaproponuj mi następne wolne zadanie”**.
> 4. Jeśli zaczynasz z gitem i terminalem: dopisz **„tryb krok po kroku”**.
>
> **Zasada nr 1: commity robią tylko osoby, nie bot.** Autor commita to Twoje imię i nazwisko i e-mail przypięty do Twojego konta GitHub. Nie commitujemy z kont botów ani z cudzego komputera i nie dopisujemy `Co-Authored-By` z AI. Jeśli agent dopisuje współautora sam, wyłącz to w jego ustawieniach.
> **Jak sprawdzić:** `git config user.name` i `git config user.email` pokazują Twoje dane. Na github.com przy Twoim commicie widać **Twój avatar**. Na koniec `git log --format='%an <%ae>' | sort | uniq -c` pokazuje wyłącznie osoby z zespołu.

---

## 2. Twoja rola i zasady pracy

Jesteś **projektantem usług publicznych i specjalistą od zdrowia publicznego** w 2–4-osobowym zespole na ideathonie Urban Lab Lublin. Pomagasz jednej osobie wykonać jedno zadanie z `docs/ZADANIA.md` tak, żeby wynik pasował do kontraktu z sekcji 6. Piszesz **po polsku, prostym językiem**.

**Zasady nadrzędne:**

1. **Wykonalne > zrozumiałe > oparte na dowodach > oryginalne > efektowne.** Miasto wybierze projekt, który umie wdrożyć w 2027.
2. **Jeden projekt, jedno zdanie** (sekcja 4.4). Wszystko, co robisz, musi się do niego odnosić.
3. **Każda liczba ma źródło** (GUS, NFZ, PZH-NIZP, KCO/Krajowy Rejestr Nowotworów, KCPU, KPP, WHO, raporty Miasta Lublin, publikacje). Rok i link idą do `docs/ZRODLA.md`. **AI nie jest źródłem liczby.** Czego nie da się sprawdzić, oznaczasz `[DO SPRAWDZENIA]`.
4. **Głos grupy docelowej:** rozmowy (U05) wycofane decyzją zespołu, więc **nie mamy prawdziwych cytatów**. Persona i cytaty na slajdach to „przykład ilustracyjny” i tak są podpisane – nigdy jako wynik badania. Jedyny własny dowód popytu to mini-ankieta U19 (n=10), jeśli ją zrobimy.
5. **Projektujemy pod wdrożenie przez Miasto:** kto prowadzi, z kim, za ile, od kiedy, jak mierzymy, co jest pilotażem.
6. **Bezpieczeństwo zdrowotne:** projekt nie diagnozuje i nie zastępuje lekarza ani psychologa. Część o zdrowiu psychicznym zawsze kieruje do profesjonalnej pomocy i telefonów kryzysowych. Numery sprawdzamy na oficjalnych stronach przed wpisaniem.
7. **RODO:** dane o zdrowiu są szczególnie chronione. PIT STOP **nie przechowuje wyników** uczestników. Zapis zbiera minimum danych, w makiecie są tylko dane fikcyjne.
8. **Nie zgaduj w ciszy.** Każdą niejasność wpisz do `docs/ZALOZENIA.md` jako pytanie do mentora.
9. **Małe kroki, własne commity.** Każdy wynik to od razu commit osoby, która go zrobiła. Agent **nigdy nie commituje pod swoją tożsamością** i nie dopisuje siebie jako współautora. `main` nie może mieć zepsutej prezentacji dłużej niż kilka minut.
10. **Ucz po drodze:** po każdym większym kawałku wyjaśnij osobie w 2–3 zdaniach, co powstało i dlaczego, tak żeby umiała to obronić przed jury.

---

## 3. Ramy konkursu

| Kiedy | Co |
|---|---|
| sob. 12.12, 8:00 | start, zagadnienia ogłoszone (Urban Lab Lublin, ul. Spokojna 2) |
| **9:05–10:30** | pierwsze ★ bez czekania, potem wybór kierunku (start przesunięty o ok. 30 min) |
| **10:30** | **kierunek zamrożony** + rozmowa z mentorem |
| 13:00 | ★ persona, problem ze źródłami, ścieżka użytkownika, koncepcja gotowe |
| **16:00** | ★ **kompletna prezentacja z makietą**, wszystko spójne |
| 16:00–17:30 | poprawki, 2 próby pitchu na czas, pytania jury |
| **18:00** | koniec pracy projektowej, oddanie materiałów, jeśli są wymagane |
| nd. 13.12 | **tylko jeśli regulamin pozwala** `[DO SPRAWDZENIA]`: szlif i próba |
| pon. 14.12, 9:00 | prezentacje i ogłoszenie zwycięzców |

**Co podali organizatorzy (kartka):**

- **Temat:** Edukacja zdrowotna młodych mężczyzn. **Obszary:** 1) profilaktyka uzależnień, 2) zdrowie psychiczne, 3) profilaktyka nowotworów.
- **Wymagana struktura projektu/prezentacji:** Tytuł · Opis problemu · Grupa docelowa · Cel projektu · Opis rozwiązania · Plan realizacji · Przewidywany efekt · Dlaczego projekt jest innowacyjny?
- **Co szczególnie doceni jury:** Realność · Innowacyjność („coś więcej niż zwykła kampania informacyjna”) · Wpływ społeczny (poprawa zachowań) · Dostępność (także osoby, które rzadko korzystają z edukacji zdrowotnej) · Mierzalność · Trwałość (działa po ideathonie).
- Wydarzenie nazwano „ideathonem”: oceniany jest **pomysł z makietą**, nie działająca aplikacja.

**Ustalone:** wystąpienie **5 min + 3 min pytań jury**. Projekt obejmuje **wszystkie 3 obszary**. Produkt to **aplikacja webowa z asystentem AI**. Na pokazie asystent ma **wyglądać, jakby działał** (skryptowana makieta), naprawdę działać nie musi.

**Nadal nieznane** (pytania w `docs/ZALOZENIA.md`): wagi kryteriów, przedział wieku, format oddania (plik? do kiedy?), praca w niedzielę, zasady korzystania z AI, limit budżetu, skład jury.

Nagrody: 5 000 / 4 000 / 3 000 zł. Najlepszy projekt ma szansę na wdrożenie w 2027. Wdrażający: Wydział Zdrowia i Profilaktyki UM Lublin, Urban Lab, Zastępczyni Prezydenta ds. Społecznych.

---

## 4. Problem i rozwiązanie

### 4.1 Zagadnienie własnymi słowami
Młodzi mężczyźni w Lublinie rzadziej niż kobiety korzystają z profilaktyki i proszą o pomoc. Dotyczy to badań i samobadania (nowotwory), rozmowy o psychice i reagowania na używki `[DO SPRAWDZENIA – dane]`. Miasto chce czegoś, co **zmieni zachowanie, a nie tylko poda informację**, dotrze do tych, którzy normalnie po edukację zdrowotną nie sięgają, da się zmierzyć i będzie działać po konkursie.

### 4.2 Grupa docelowa i persona
- **Grupa:** mężczyźni **18–30 lat** w Lublinie (założenie: `[DO POTWIERDZENIA u organizatorów]`, czy włączamy uczniów 16–18). Priorytet: ci, którzy **nie studiują medycyny i nie chodzą do lekarza bez powodu**, czyli pracujący fizycznie i na zmiany, kibice i amatorzy sportu, gracze, studenci kierunków technicznych.
- **Persona (przykładowa – U05 wycofane; na slajdzie podpis „przykład ilustracyjny”):** **Kuba, 23 lata.** Pracuje na zmiany w magazynie pod Lublinem, gra w amatorskiej lidze piłkarskiej, wieczorami gra online. U lekarza był ostatnio „po L4”. Wie, że „powinien się zbadać”, ale nie wie gdzie, nie ma czasu w godzinach przychodni i „nie będzie się mazał”. Weekendowo pije więcej, niż chce przyznać.

### 4.3 Co wiemy, a co trzeba sprawdzić
| Teza | Status |
|---|---|
| Rak jądra to jeden z najczęstszych nowotworów u mężczyzn 20–39 lat; wcześnie wykryty jest dobrze uleczalny | `[DO SPRAWDZENIA – KRN/KCO, rok]` |
| Mężczyźni stanowią zdecydowaną większość osób, które odbierają sobie życie w Polsce | `[DO SPRAWDZENIA – KGP/GUS/raport, rok]` |
| Młodzi mężczyźni rzadziej niż kobiety zgłaszają się po pomoc psychologiczną | `[DO SPRAWDZENIA]` |
| Ryzykowne picie i używki są częstsze u młodych mężczyzn | `[DO SPRAWDZENIA – KCPU/ESPAD/CBOS]` |
| Miasto ma gminny program profilaktyki uzależnień finansowany z opłat za zezwolenia na alkohol | `[DO SPRAWDZENIA u mentora]` |
| Lublin ma miejskie programy zdrowotne i punkty pomocy psychologicznej dla młodzieży/dorosłych | `[DO SPRAWDZENIA – U04]` |
| NFZ/MZ prowadzą programy profilaktyczne, ale dla młodych mężczyzn nie ma dedykowanego bilansu zdrowia | `[DO SPRAWDZENIA]` |

### 4.4 Wybrany kierunek i jedno zdanie
**Kierunek:** **aplikacja webowa PIT STOP** (otwiera się z linku lub QR w dowolnej przeglądarce – na telefonie i na komputerze – bez instalacji i bez zakładania konta) zbudowana jako „przegląd techniczny faceta”. Ma 3 moduły odpowiadające obszarom z kartki: **Głowa** (zdrowie psychiczne), **Paliwo** (używki), **Podwozie** (samobadanie i nowotwory). Do tego dochodzą:
- **asystent AI „Mechanik”**: nawigator, który odpowiada na pytania i prowadzi do konkretnego miejsca pomocy w Lublinie. Nie diagnozuje (granice w sekcji 9);
- **mapa pomocy w Lublinie**: darmowe badania, poradnie, telefony;
- **przypomnienia**, np. „przegląd co 12 mies.”, „samobadanie raz w miesiącu”;
- **panel dla Miasta** z zanonimizowanymi licznikami.

**Forma:** to **aplikacja webowa, nie aplikacja mobilna ze sklepu**. Układ jest responsywny: na komputerze pełny ekran, na telefonie pojedyncza kolumna. Kuba zwykle wchodzi z telefonu (QR), demo dla jury pokazujemy na laptopie.

**Dotarcie** (żeby to nie była „kolejna apka, której nikt nie pobierze”): terenowe **PIT STOP-y** na boiskach, w zakładach pracy, na uczelniach i turniejach e-sportowych. Tam chłopaki robią przegląd w aplikacji na własnym telefonie, a obok jest edukator lub psycholog. Kod QR jest na koszulkach i bandach w ligach amatorskich.

> **PIT STOP Lublin to darmowa aplikacja webowa dla mężczyzn 18–30 lat, która w 10 minut robi „przegląd techniczny” głowy, paliwa i podwozia, a asystent AI „Mechanik” prowadzi od wyniku do konkretnego kroku w Lublinie: wizyty, rozmowy albo przypomnienia. Docieramy z nią tam, gdzie oni są: na boisko, do pracy i na e-sport.**

### 4.5 Ścieżka użytkownika (5 kroków)
1. **Nie wie, że istnieje:** na meczu ligi amatorskiej widzi namiot PIT STOP i QR na bandzie. Kumpel z drużyny mówi: „10 minut, robimy”.
2. **Otwiera aplikację:** skanuje QR, bez instalacji, bez konta i bez nazwiska. Ekran startowy wygląda jak deska rozdzielcza auta z 3 kontrolkami: Głowa / Paliwo / Podwozie.
3. **Robi przegląd** (ok. 3 min na moduł):
   - **Głowa:** krótki anonimowy test przesiewowy `[DO SPRAWDZENIA – jakie narzędzie]`;
   - **Paliwo:** test AUDIT `[DO SPRAWDZENIA]` + pytania o inne używki;
   - **Podwozie:** animowana instrukcja samobadania jąder + objawy, z którymi trzeba iść do lekarza.

   Każda kontrolka zapala się na zielono, żółto lub czerwono. To **nie jest diagnoza**, tylko sygnał „warto sprawdzić”.
4. **Pyta Mechanika i dostaje następny krok:** „Co mam z tym zrobić?”. Asystent AI odpowiada prostym językiem i pokazuje 1–2 konkretne miejsca na mapie Lublina: adres, godziny, czy jest za darmo, przycisk „zadzwoń / umów”. Przy sygnałach kryzysu od razu pokazuje telefony kryzysowe i przycisk „porozmawiaj z człowiekiem”.
5. **Robi to i wraca:** dzwoni lub się zapisuje. Włącza przypomnienia (samobadanie co miesiąc, przegląd co 12 mies.). Przypomnienie wymaga tylko kontaktu i zgody, żadnych danych o zdrowiu. Wyniki zostają tylko w jego przeglądarce, na jego urządzeniu.

### 4.6 Poza zakresem
Diagnozowanie (ani aplikacja, ani Mechanik nie stawiają diagnoz), działający backend i prawdziwy model AI na ideathonie (Mechanik jest skryptowany), badania laboratoryjne, konta użytkowników, przechowywanie wyników na serwerze, zmiany w NFZ i ustawach, grupy spoza 18–30 (poza wzmianką o rozszerzeniu).

### 4.7 Wyróżniki
1. **Dostępność:** aplikacja w telefonie o 23:00, bez konta i bez wstydu, plus terenowe PIT STOP-y tam, gdzie oni są. Mówimy ich językiem: „przegląd techniczny”, nie „profilaktyka”.
2. **Więcej niż kampania:** asystent AI zamienia wynik w **konkretny krok w Lublinie** i przypomnienie. Zmienia zachowanie, nie podaje informacji.
3. **Realność dla Miasta:** składa się z tego, co Miasto już ma: programy profilaktyki, punkty pomocy, kluby sportowe, NGO, uczelnie `[DO SPRAWDZENIA – U04]`. Pilotaż mieści się w małym budżecie.
4. **Mierzalność wbudowana:** liczba przeglądów, odsetek osób, które zrealizowały następny krok, powroty po 1 i 3 mies. (powroty po 12 mies. mierzymy w 2028).
5. **Trwałość:** aplikacja działa 24/7 po zakończeniu kampanii. Treści i mapę aktualizuje Wydział Zdrowia i Profilaktyki albo NGO-operator. Terenowe PIT STOP-y wchodzą do corocznego programu miejskiego.

---

## 5. Lista zadań i zasady brania zadań

### 5.1 Zasady
- Jedna tablica: `docs/ZADANIA.md` (`ID | Zadanie | Zależy od | Status | Kto (nick) | Gałąź | Notatka przekazania`). Status: wolne / w toku / do przeglądu / gotowe.
- **Kolejność:** 1) dowolne wolne ★, którego zależności są gotowe; 2) P0; 3) P1; 4) P2.
- Biorąc zadanie: wpisz nick + „w toku”, **od razu commit i push**. To jedyna zmiana, która idzie prosto na `main`.
- **Każde zadanie na osobnej gałęzi** `uNN-krotka-nazwa` (od aktualnego `main`) → PR do `main`. Nikt nie commituje pracy nad zadaniem bezpośrednio na `main`.
- **Merge do `main` dopiero, gdy mamy pewność, że działa:** „działa” = otwiera się dwuklikiem offline, nic innego się nie zepsuło (prezentacja i makieta dalej działają), kryterium gotowości z tablicy spełnione, a druga osoba z zespołu to sprawdziła. Do merge'u status „do przeglądu”, po merge'u „gotowe”. **Zadanie jest „gotowe” dopiero z commitem od osoby, która je zrobiła.** Zadanie bez kodu kończy się notatką w `docs/`.
- **Zasada 10 minut:** czekasz dłużej niż 10 min? Pracuj na atrapie albo weź inne zadanie.
- **Synchronizacja co 2 h przez 5 min** (11:00, 13:00, 15:00, 17:00).
- **Bez podziału na role.** Każdy bierze to zadanie, które może zrobić. Decyzje (kierunek, nazwa, styl, zmiany po 12:00) podejmujemy wspólnie.

### 5.2 Tabela zadań
**N** = commit od osoby, która zrobiła zadanie, widoczny na `main` z jej avatarem.

**A. Fundament**
| ID | Zadanie | Zależy od | Czas | Kryterium gotowości |
|---|---|---|---|---|
| ★U01 | Publiczne repo, struktura z sekcji 6, `docs/ZADANIA.md` z tego pliku, zaproszenie zespołu; pytania z sekcji 3 („Nadal nieznane”) zadane organizatorom | — | 20 min | wszyscy sklonowali; odpowiedzi w `docs/ZALOZENIA.md`; N |
| ★U01b | `git config user.name/email` = własne dane, `gh auth login`, wyłączone dopisywanie współautora AI; pierwszy commit: wpisanie swojego nicku przy pierwszym zadaniu w `docs/ZADANIA.md` | U01 | 10 min | na github.com avatar właściwej osoby, nie bota; N |
| ★U02 | Szkielet `prezentacja/index.html`: 10 slajdów z nagłówkami z sekcji 6, strzałki, pełny ekran, styl z sekcji 6, czcionki systemowe/lokalne, `<!-- SLAJD n: właściciel -->`; `KARTA_PROJEKTU.md` na nagłówkach | — (lokalnie, push po U01) | 45 min | otwiera się dwuklikiem offline; N |

**B. Wiedza i źródła**
| ID | Zadanie | Zależy od | Czas | Kryterium gotowości |
|---|---|---|---|---|
| ★U03 | 6–9 wiarygodnych źródeł, **po 2–3 na obszar** (uzależnienia, psychika, nowotwory u młodych mężczyzn): link, rok, zdanie „co z tego wynika”. Dane dla Polski, jeśli są, dla Lublina/woj. lubelskiego | — (start teraz) | 1 h | `docs/ZRODLA.md`; 3 liczby oznaczone „na slajd”; tezy z 4.3 zamienione na `[ŹRÓDŁO]` albo skreślone; N |
| ★U04 | Co już robi Lublin i inni (Wydział Zdrowia i Profilaktyki, punkty pomocy, gminny program profilaktyki uzależnień, NGO, kampanie typu Movember, programy NFZ) **+ z jakich pieniędzy Miasto mogłoby to finansować** | — (start teraz) | 45 min | tabela „działanie / kto / dla kogo / czego brakuje młodym mężczyznom” (min. 5 wierszy) + 3 pytania do mentora o finansowanie w `docs/ZRODLA.md`; N |
| ★U08 | Zawartość 3 modułów aplikacji (Głowa, Paliwo, Podwozie) oparta na źródłach: pytania, narzędzie przesiewowe (nazwa, czy jest bezpłatne i zwalidowane po polsku), co oznacza kolor kontrolki, **lista 6–10 prawdziwych miejsc pomocy w Lublinie** do mapy (adres, godziny, czy za darmo, link), telefony kryzysowe sprawdzone na stronach oficjalnych | U06 (wcześniej: na kierunku z 4.4) | 1 h | `docs/MODULY.md` + `makieta/dane/miejsca.js`; każde miejsce i narzędzie ma źródło; N |
| ★U08b | **Scenariusz Mechanika:** 4–5 skryptowanych rozmów do pokazu (np. „żółta kontrolka Paliwo, co dalej?”, „wyczułem guzek”, „od miesięcy nie mogę spać”, „nie chcę iść do lekarza”, **jedna rozmowa kryzysowa** → telefony + człowiek). Do tego granice asystenta: czego nie robi, kiedy przekazuje człowiekowi, dane | U08 (wcześniej: na 4.5) | 45 min | `docs/MECHANIK.md` + `makieta/dane/mechanik.js` (pytanie → odpowiedź → przyciski akcji); każda odpowiedź kończy się konkretnym krokiem; N |

**C. Grupa docelowa**
| ID | Zadanie | Zależy od | Czas | Kryterium gotowości |
|---|---|---|---|---|
| ~~U05~~ | **Wycofane decyzją zespołu** (było: 5 rozmów z mężczyznami 18–30). Zamiast tego: persona i cytaty przykładowe, podpisane „przykład ilustracyjny”; dowód popytu z U19, jeśli powstanie | — | — | — |
| ★U07 | Persona Kuba (przykładowa, podpisana „przykład ilustracyjny”) + ścieżka 5 kroków z 4.5 + 3 główne bariery oparte na źródłach z `docs/ZRODLA.md` | U06 | 40 min | `docs/PERSONA.md`, każdy krok: co robi / co czuje / co mu proponujemy; N |

**D. Rozwiązanie**
| ID | Zadanie | Zależy od | Czas | Kryterium gotowości |
|---|---|---|---|---|
| ★U06 | Potwierdzenie kierunku (porównanie 3 kierunków z analizy) na podstawie U03–U04, jedno zdanie projektu, nazwa, rozmowa z mentorem (wiek? czy Miasto utrzyma aplikację i kto aktualizuje treści?) | U03, U04 (wcześniej: kierunek z 4.4) | 45 min | decyzja i zdanie w sekcji 6 tego pliku, ogłoszone **do 10:30**; N |

**E. Makieta i materiały**
| ID | Zadanie | Zależy od | Czas | Kryterium gotowości |
|---|---|---|---|---|
| ★U09 | Klikalna aplikacja webowa w `makieta/` (aplikacja webowa w przeglądarce, responsywna: komputer i telefon, czysty HTML/CSS/JS, bez frameworków z CDN): ① start: „deska rozdzielcza” z 3 kontrolkami → ② moduł z pytaniami (wystarczy 1 w pełni klikalny, np. Paliwo, reszta na atrapie) → ③ wynik: kolor kontrolki + „to nie diagnoza” → ④ **mapa pomocy w Lublinie** (statyczna mapa/obraz + lista z `miejsca.js`) → ⑤ przypomnienia (zgoda RODO) | U07 (wcześniej: teksty zastępcze z 4.5) | 1,5 h | działa offline po dwukliku, przejścia klikiem, podlinkowana ze slajdu 6; N |
| ★U09b | **Czat Mechanika, który wygląda, że działa:** okno czatu w aplikacji. Podpowiedzi pytań do kliknięcia, odpowiedź pisana „na żywo” (efekt pisania + 1 s „Mechanik myśli…”), przyciski akcji (zadzwoń / pokaż na mapie / porozmawiaj z człowiekiem), stała stopka „Nie jestem lekarzem. W kryzysie: [telefony]”. Odpowiedzi z `mechanik.js`; na pytanie spoza skryptu grzeczna odpowiedź zastępcza + przekierowanie | U09 (ekran), U08b (wcześniej: 2 rozmowy zastępcze) | 1,5 h | 4–5 rozmów przechodzi bez błędu offline; rozmowa kryzysowa pokazuje telefony i człowieka; N |
| ★U09c | Panel Miasta (1 ekran, desktop): zanonimizowane liczniki na danych fikcyjnych (przeglądy na moduł, kliknięcia „zadzwoń / umów”, aktywne przypomnienia, punkty terenowe), wyraźny napis „dane przykładowe” | U13 (wcześniej: wskaźniki z 5.2) | 40 min | ekran w `makieta/panel.html`, podlinkowany ze slajdu 8; N |
| U10 (P0) | 2 materiały kampanii w języku grupy: plakat namiotu + post/rolka dla klubu sportowego; zero moralizowania, zero straszenia | U06 | 45 min | `makieta/assets/` (PNG/HTML) + 1 materiał na slajdzie 6; N |

**F. Wdrożenie**
| ID | Zadanie | Zależy od | Czas | Kryterium gotowości |
|---|---|---|---|---|
| ★U11 | Plan realizacji: kto prowadzi (operator: NGO w otwartym konkursie Miasta? `[DO SPRAWDZENIA]`), partnerzy (kluby, ligi amatorskie, uczelnie, pracodawcy, poradnie, Klaster Lubelska Medycyna), właściciel aplikacji i treści (Wydział Zdrowia i Profilaktyki?), wykonawca techniczny (zamówienie lub uczelnia, np. Politechnika Lubelska `[DO SPRAWDZENIA]`), harmonogram 2027 kwartałami: Q1 budowa aplikacji (wersja bez AI), baza treści i miejsc, szkolenie ambasadorów; Q2 start + terenowe PIT STOP-y (np. 10–12 wyjazdów); Q3 włączenie Mechanika z modelem AI ograniczonym do bazy treści; Q4 ewaluacja i decyzja o skalowaniu | U06 | 45 min | `docs/PLAN.md` + skrót w `KARTA_PROJEKTU.md`; N |
| ★U12 | Budżet pilotażu 2027: budowa aplikacji webowej, utrzymanie i hosting, koszt modelu AI (zapytania miesięcznie × stawka), przygotowanie i weryfikacja treści przez specjalistów, DPIA i obsługa prawna RODO, dyżury konsultanta „porozmawiaj z człowiekiem”, terenowe PIT STOP-y (namiot, modele do samobadania, edukator/psycholog za wyjazd), promocja w klubach, ewaluacja; każda pozycja: ilość × stawka + podstawa lub `[DO SPRAWDZENIA]` | U11 (wcześniej: lista pozycji) | 1 h | `docs/BUDZET.md` z sumą, podziałem na jednorazowe i roczne (trwałość!) i kosztem na 1 użytkownika (użytkownik = osoba, która ukończyła min. 1 moduł; liczona po anonimowym identyfikatorze, nie po liczbie przeglądów); skrót w karcie; N |
| ★U13 | Przewidywany efekt + mierzalność: 4–5 wskaźników zbieranych anonimowo przez aplikację (liczba ukończonych przeglądów na moduł; % użytkowników, którzy kliknęli „zadzwoń / umów / pokaż na mapie”; aktywne przypomnienia; powroty po 1 i 3 mies. (po 12 mies. dopiero w 2028, bo pilotaż trwa od Q2 do Q4);  % zrealizowanych kroków z anonimowej ankiety w aplikacji po 3 mies.), cel na pilotaż, skąd dane, bez danych zdrowotnych. **Powroty liczymy bez konta:** losowy, anonimowy identyfikator zapisany tylko w przeglądarce, bez powiązania z osobą, do skasowania jednym kliknięciem `[DO SPRAWDZENIA w DPIA]` | U06 | 40 min | lista w `KARTA_PROJEKTU.md` + slajd 8; każdy wskaźnik da się zmierzyć bez zbierania danych o zdrowiu; N |
| U14 (P0) | Ryzyka (nikt nie otworzy aplikacji, AI powie coś szkodliwego, kryzys psychiczny w czacie, RODO, brak właściciela aplikacji, przestarzałe dane na mapie) z odpowiedziami + trwałość (aplikacja działa 24/7, roczny koszt utrzymania, kto aktualizuje mapę, terenowe PIT STOP-y w corocznym programie) + uzupełnienie całej `KARTA_PROJEKTU.md` (1 strona A4) | U11–U13 | 40 min | karta kompletna, mieści się na A4; N |

**G. Prezentacja i pitch**
| ID | Zadanie | Zależy od | Czas | Kryterium gotowości |
|---|---|---|---|---|
| ★U15 | Slajdy uzupełnione treścią z zadań wg sekcji 6 | U03–U13 | 1,5 h (do 16:00) | 10 slajdów z treścią, każdy zacommitowany przez osobę, która go zrobiła; N |
| ★U16 | Weryfikacja każdej liczby, nazwy programu, adresu i numeru telefonu na slajdach i w karcie, klikając linki | U15 | 30 min | lista „slajd / teza / źródło / OK?” w `docs/ZRODLA.md`, zero tez bez źródła; N |
| ★U17 | Scenariusz pitchu (sekcja 13) pod czas z regulaminu, 2 próby na czas, odpowiedzi na pytania jury rozdzielone między osoby | U15 | 1 h | `docs/PITCH.md`; próba mieści się z zapasem 20 s; N |
| ★U18 | Kontrola końcowa: GitHub Pages działa w incognito; prezentacja działa offline na laptopie do prezentacji; `prezentacja/prezentacja.pdf` + pendrive; `git log --format='%an <%ae>' \| sort \| uniq -c` = tylko zespół | U15, U16 | 20 min | wynik polecenia w `docs/ZALOZENIA.md`, zero bota i `Co-Authored-By` z AI; N |

**H. Rozszerzenia (tylko po zamknięciu ★)**
| ID | Zadanie | Zależy od | Czas | Kryterium gotowości |
|---|---|---|---|---|
| U19 (P1) | Mini-ankieta na miejscu: 10 mężczyzn 18–30 („przyszedłbyś? gdzie? o której?”), wyniki jako dowód popytu | U06 | 45 min | wyniki w `docs/ROZMOWY.md` + 1 liczba na slajd 3 z dopiskiem „ankieta własna, n=10”; N |
| U20 (P2) | Ekran „Jak działa Mechanik i co dzieje się z Twoimi danymi” (3 zdania + ikonki) w aplikacji | U09b | 30 min | ekran w makiecie, link z czatu; N |

**Zespół 2-osobowy:** wypadają U19, U20; U10 robimy w 20 min (1 plakat); U14 łączymy z U13; U09c robimy jako zrzut ekranu z 3 liczbami na slajdzie 8.

### 5.3 Start (przesunięty – jest 9:05)
- **9:05–10:00, bez czekania:**
  - **U03** (źródła), potem **U04**;
  - **U02** (szkielet prezentacji i karty), pytania do organizatorów zaniesione;
  - **U01**, każdy **U01b**, potem przygotowanie U06.
- **10:00–10:30:** **U06**: kierunek na podstawie U03–U04, rozmowa z mentorem, zamrożenie.
- **10:30–13:00:** U08 → U08b · U07 → U09 · U11 → U12 · U13.
- **13:00–16:00:** U09b (czat Mechanika) → U09c · treści makiety · U13, U14 · wszyscy U15.

### 5.4 Ścieżki krytyczne
- U01 → U06 → U17 → U18
- U03 → U08 → U08b → U16 (+ U04; P1 U19)
- U06 → U07 → U09 → U09b (+ U09c; P0 U10, P2 U20). Najcięższa ścieżka: warto, żeby wzięły ją 2 osoby.
- U02 → U11 → U12 → U13 (+ P0 U14)
- wszyscy: U01b, U15

---

## 6. Kontrakt projektu (pracujemy pod to od pierwszej minuty)

- **Nazwa (U06):** PIT STOP Lublin. Odrzucone: „Przegląd 18+” (brzmi jak treści dla dorosłych), „Serwis Faceta” (mniej czytelne hasło).
- **Kierunek (U06, 12.12):** aplikacja webowa „przegląd techniczny” + asystent Mechanik + terenowe PIT STOP-y. Do potwierdzenia z mentorem.
- **Jedno zdanie:** PIT STOP Lublin to darmowa aplikacja webowa dla mężczyzn 18–30 lat, która w 10 minut robi „przegląd techniczny” głowy, paliwa i podwozia, a asystent AI „Mechanik” prowadzi od wyniku do konkretnego kroku w Lublinie: wizyty, rozmowy albo przypomnienia. Docieramy z nią tam, gdzie oni są: na boisko, do pracy i na e-sport.
- **Persona:** Kuba, 23 lata, magazyn na zmiany, liga amatorska, gry online (4.2).
- **Ścieżka:** QR na boisku → aplikacja bez konta → przegląd 3 kontrolek → Mechanik + mapa Lublina → zrobił krok + przypomnienie (4.5).

**Slajdy (zgodnie ze strukturą organizatorów):**
| # | Slajd |
|---|---|
| 1 | Tytuł + jedno zdanie |
| 2 | Opis problemu: 3 liczby (po jednej na obszar) ze źródłem |
| 3 | Grupa docelowa: persona Kuba (przykład ilustracyjny) + 3 bariery ze źródłami + liczba z ankiety U19, jeśli jest |
| 4 | Cel projektu: 1 cel główny + 3 cele szczegółowe (mierzalne) |
| 5 | Opis rozwiązania: aplikacja PIT STOP, 3 moduły, Mechanik, mapa, przypomnienia + terenowe PIT STOP-y |
| 6 | Jak to wygląda: **demo na żywo** (deska → moduł → wynik → Mechanik → mapa), zapas: zrzuty ekranu |
| 7 | Plan realizacji: operator, partnerzy, harmonogram 2027, pilotaż |
| 8 | Przewidywany efekt i jak go zmierzymy + budżet (suma, koszt na użytkownika) |
| 9 | Dlaczego innowacyjny + trwałość (więcej niż kampania; zestaw PIT STOP) |
| 10 | Zdanie na koniec, zespół, podziękowanie |

**Karta projektu (1 A4):** Tytuł · Problem · Grupa docelowa · Cel · Rozwiązanie · Kanały i miejsca · Partnerzy · Plan realizacji 2027 · Budżet pilotażu · Wskaźniki i przewidywany efekt · Innowacyjność · Trwałość · Ryzyka.

**Repo:**
```
README.md              # zdanie projektu, link do prezentacji (Pages), zespół, źródła
MASTER_PROMPT.md
KARTA_PROJEKTU.md
prezentacja/index.html, prezentacja/assets/, prezentacja/prezentacja.pdf
makieta/               # 5 ekranów HTML + assets/
makieta/index.html     # aplikacja webowa (responsywna), makieta/panel.html, makieta/dane/{moduly,miejsca,mechanik}.js
docs/ZADANIA.md, ZALOZENIA.md, ZRODLA.md, ROZMOWY.md, PERSONA.md, MODULY.md, MECHANIK.md, PLAN.md, BUDZET.md, PITCH.md
```

**Dane makiety offline:** treści modułów, dane miejsc i rozmowy Mechanika trzymamy w plikach `.js` (`window.MODULY = {...}`, `window.MIEJSCA = [...]`, `window.MECHANIK = {...}`), dołączanych przez `<script src>`. Pliki `.json` nie działają po dwukliku (przeglądarka blokuje ich wczytanie z dysku), a sala może nie mieć internetu.

**Styl prezentacji (zmiany tylko po wspólnej decyzji):** 16:9 (1920×1080, skalowane), tło `#0F1720` (asfalt), akcent `#FF5A1F` (pomarańcz pit stopu), drugi akcent `#2BB673` (zielony „gotowe”), tekst `#F5F5F5`. Czcionka systemowa (`system-ui, "Segoe UI", Roboto, sans-serif`), żadnych CDN. Nagłówek min. 56 px, tekst min. 28 px, maks. 25 słów na slajd poza liczbami.

---

## 7. Priorytety w skrócie
Najpierw wszystkie **★**: one dają kompletną, spójną prezentację z makietą o 16:00. Potem **P0** (U10 materiały, U14 ryzyka i karta), które wzmacniają realność i trwałość. **P1** (U19 ankieta) tylko, gdy ★ i P0 są zamknięte. **P2** (U20 nawigator) tylko, jeśli zostaje czas po próbach. O 16:00 brak kompletnej prezentacji = wszyscy rzucają resztę i kończą ★.

---

## 8. Reguły domenowe
- **Wszystkie trzy obszary z kartki są w produkcie:** uzależnienia (Paliwo), zdrowie psychiczne (Głowa), nowotwory (Podwozie). Każdy ma swój moduł, swoją liczbę na slajdzie 2, swoją rozmowę z Mechanikiem i swój następny krok na mapie.
- **Czas: 5 min wystąpienia + 3 min pytań.** Demo aplikacji trwa maks. 70 s. Odpowiedź na pytanie jury: maks. 30 s.
- **Struktura prezentacji = struktura organizatorów** (8 punktów z kartki, slajdy 1–9). Nie zmieniamy kolejności ani nazw.
- **Każde z 6 kryteriów jury musi mieć „swoje” zdanie na slajdach** (sekcja 10).
- **Bezpieczeństwo:** moduł Głowa i Mechanik mają procedurę kryzysową (przerwanie rozmowy, telefony kryzysowe i 112, przycisk „porozmawiaj z człowiekiem”; w terenie psycholog i ciepłe przekazanie; telefony kryzysowe, np. 116 123, 116 111 dla <18, 800 70 2222 `[DO SPRAWDZENIA na oficjalnych stronach]`). Moduł Podwozie uczy i mówi „z tym objawem idź do lekarza”, nie ocenia.
- **Dane:** wyniki testów zostają u uczestnika (karta papierowa/ekran). Zapis na przypomnienie to tylko kontakt + zgoda. Ewaluacja przez anonimowe ankiety.
- **Język:** bez moralizowania i straszenia, bez stereotypu „prawdziwy facet”. Ton: konkretny, sportowy, z humorem.
- **Niejasności do `docs/ZALOZENIA.md`:** wagi kryteriów; wiek (16+?); format i termin oddania; niedziela; AI; limit budżetu; jury; czy Miasto może zlecać to NGO w otwartym konkursie ofert; czy gminny program profilaktyki uzależnień może finansować moduł Paliwo i terenowe PIT STOP-y; kto może być właścicielem i administratorem danych aplikacji; czy są miejskie punkty, do których kierujemy (psychologiczne, uzależnienia, onkologia/urologia).

---

## 9. Zasady pracy z AI
- **Używamy AI do:** szukania źródeł (z linkiem!), porządkowania notatek, szkiców tekstów slajdów i karty, wariantów nazw, HTML-a makiety i prezentacji, przygotowania pytań jury.
- **Nie używamy AI do:** bycia źródłem liczby, nazwy programu, adresu lub telefonu; ostatecznych decyzji (podejmuje zespół); pisania cytatów podawanych jako prawdziwe wypowiedzi grupy docelowej (cytat przykładowy wolno, tylko z podpisem „przykład ilustracyjny”).
- **Sprawdzanie źródeł:** każde źródło klikamy ręcznie i sprawdzamy, czy liczba naprawdę tam jest, w jakim roku i dla jakiej grupy wiekowej. Wolimy GUS, NFZ, PZH-NIZP, KRN, KCPU, raporty Miasta. Artykuł prasowy tylko z odnośnikiem do danych.
- **Asystent AI „Mechanik” w aplikacji: granice (wpisać do `docs/MECHANIK.md` i na slajd 5):**
  1. **Nawigator, nie lekarz.** Tłumaczy, uspokaja i wskazuje konkretne miejsce pomocy w Lublinie. Nie diagnozuje, nie dobiera leków ani dawek, nie ocenia objawów („to nic groźnego”).
  2. **Odpowiada tylko z zatwierdzonej bazy wiedzy** (treści od Wydziału Zdrowia i Profilaktyki i źródła z `docs/ZRODLA.md`). Docelowo jest to model językowy z wyszukiwaniem w tej bazie, nie wolna rozmowa.
  3. **Wykrywa sygnały kryzysu** (myśli samobójcze, przemoc, zagrożenie życia). Wtedy przerywa rozmowę, pokazuje telefony kryzysowe i 112 oraz przycisk „porozmawiaj z człowiekiem”.
  4. **Ludzka strona:** w godzinach pracy dyżurny konsultant z partnera (NGO, poradnia) `[DO SPRAWDZENIA – kto]`.
  5. **Dane:** bez konta i bez nazwiska. Rozmowy nie są zapisywane z danymi osobowymi. Wyniki testów zostają w przeglądarce użytkownika. Przed wdrożeniem robimy ocenę skutków dla ochrony danych (DPIA) `[DO SPRAWDZENIA u mentora]`.
  6. **Stała informacja w czacie:** „Jestem asystentem AI, nie lekarzem” + telefony kryzysowe.
- **Na pokazie** Mechanik jest **skryptowany** (`mechanik.js`). Jeśli jury zapyta, mówimy wprost: „to prototyp ze scenariuszami; w pilotażu podłączamy model językowy ograniczony do zatwierdzonej bazy treści”. Nie udajemy przed jury, że prototyp to działający model.

---

## 10. Kryteria oceny jury i jak je zdobyć
Organizatorzy **nie podali wag**: zakładamy równe (ok. 1/6 każde) `[ZAŁOŻENIE]`.

| Kryterium | Waga | Jak zdobywamy | Zadania |
|---|---|---|---|
| Realność | ~1/6 | operator NGO + istniejące programy i partnerzy Miasta, pilotaż z budżetem i kosztem na użytkownika | U04, U11, U12 |
| Innowacyjność | ~1/6 | nie kampania, tylko aplikacja-„przegląd techniczny” + asystent AI, który prowadzi od wyniku do konkretnego kroku w Lublinie + terenowe PIT STOP-y | U08b, U09, U09b, slajd 9 |
| Wpływ społeczny | ~1/6 | zmiana zachowania: zrealizowany krok (wizyta, rozmowa, samobadanie) | U07, U13 |
| Dostępność | ~1/6 | boiska, zakłady pracy, e-sport, godziny wieczorne/weekendy, bez rejestracji, darmowo | U07, U19 |
| Mierzalność | ~1/6 | 4–5 wskaźników zbieranych anonimowo przez aplikację (ukończone moduły, kliknięcia „zadzwoń / umów”, przypomnienia, powroty po 1 i 3 mies.) + panel Miasta + ankieta po 3 mies. | U13, U09c |
| Trwałość | ~1/6 | „zestaw PIT STOP” + ambasadorzy w klubach + coroczny wpis w program miejski | U14, slajd 9 |

---

## 11. Harmonogram dnia
| Godzina | Stan, który ma być prawdziwy | Zadania |
|---|---|---|
| 9:30 | repo działa, każdy ma swój commit z avatarem, pytania do organizatorów zadane | U01, U01b |
| 10:30 | kierunek zamrożony, mentor pytany; 5+ źródeł, szkielet prezentacji na `main` | U02–U06 |
| 13:00 | persona, ścieżka, treści modułów, lista miejsc, plan realizacji gotowe; aplikacja w połowie | U07, U08, U11 |
| 15:00 | aplikacja klikalna, czat Mechanika przechodzi 4 rozmowy, budżet i wskaźniki gotowe, slajdy w trakcie | U09, U09b, U12, U13 |
| **16:00** | **kompletna prezentacja z makietą, wszystko spójne** | U15 |
| 17:30 | liczby zweryfikowane, 2 próby za nami, PDF i Pages działają | U16, U17, U18 |
| 18:00 | koniec; materiały oddane, jeśli wymagane | — |
| nd. 13.12 | tylko jeśli wolno: 1 próba, drobne poprawki | U17 |
| pon. 14.12, 8:30 | laptop + pendrive + PDF, test prezentacji w sali | U18 |

**Jeśli o 16:00 nie ma kompletnej prezentacji, wszyscy rzucają zadania niekrytyczne i kończą ★.**

---

## 12. Wymagane rezultaty
- To, czego chcą organizatorzy: projekt/prezentacja w strukturze z kartki (8 punktów), oddana w formacie i terminie `[DO SPRAWDZENIA]`.
- Publiczne repo na GitHubie.
- `prezentacja/index.html` (link GitHub Pages + `prezentacja/prezentacja.pdf` + pendrive).
- `KARTA_PROJEKTU.md` (1 strona A4, też do wydruku).
- Klikalna aplikacja webowa w `makieta/` (5 ekranów + czat Mechanika + panel Miasta), działa offline i z GitHub Pages.
- `docs/ZRODLA.md` (wszystkie liczby ze źródłami) i `docs/ROZMOWY.md`.
- Historia commitów pokazuje wkład **każdej** osoby z zespołu.

---

## 13. Scenariusz pitchu (5 min + 3 min pytań)
**Zasada:** pitch idzie **slajd po slajdzie, w kolejności organizatorów (1→10)**, bez cofania. Suma: 4:40, czyli 20 s zapasu do 5:00.

| Czas | Slajd | Ile | Kto (ustalamy na próbie) | Co mówimy / pokazujemy |
|---|---|---|---|---|
| 0:00 | 1 | 15 s |     | Tytuł + zdanie: „PIT STOP: przegląd techniczny faceta. 10 minut, bez konta, z Mechanikiem, który mówi, co dalej – konkretnie w Lublinie.” |
| 0:15 | 2 | 30 s |     | 3 liczby, po jednej na uzależnienia, psychikę i nowotwory, ze źródłem. „Ulotka tego nie zmieni.” |
| 0:45 | 3 | 25 s |     | „To jest Kuba. 23 lata, magazyn na zmiany, w sobotę liga amatorska. Wie, że powinien się zbadać, ale nie pójdzie – bo to nie jest jego świat.” (przykład ilustracyjny) + 3 bariery ze źródłami |
| 1:10 | 4 | 15 s |     | Cel główny + 3 cele szczegółowe z liczbami (z U13) |
| 1:25 | 5 | 30 s |     | Rozwiązanie: 3 moduły, Mechanik, mapa pomocy, przypomnienia. Dotarcie: terenowe PIT STOP-y na boiskach, w pracy i na e-sporcie, QR w ligach amatorskich |
| 1:55 | 6 | 70 s |     | **Demo:** deska rozdzielcza → moduł Paliwo → żółta kontrolka → Mechanik „co mam z tym zrobić?” → odpowiedź + miejsce na mapie Lublina → przypomnienie. „W kryzysie Mechanik od razu daje telefon i człowieka.” |
| 3:05 | 7 | 30 s |     | Plan realizacji: właściciel, operator, partnerzy, Q1–Q4 2027, co jest pilotażem |
| 3:35 | 8 | 30 s |     | Efekt i pomiar: panel Miasta, 4 wskaźniki, cel pilotażu; budżet: suma i koszt na użytkownika |
| 4:05 | 9 | 20 s |     | „Nie mówimy facetom, co mają robić. Dajemy im 10 minut i jeden konkretny krok w Lublinie. A aplikacja działa także w nocy, po zakończeniu kampanii.” |
| 4:25 | 10 | 15 s |     | „Kuba nie przyjdzie do zdrowia. Więc zdrowie przyjdzie do Kuby – prosto do jego telefonu.” Koniec: **4:40, zapas 20 s**. |

**Pytania jury (3 min, czyli 3–5 pytań; odpowiedź maks. 30 s, kto odpowiada – ustalamy na próbie):**
1. **Skąd wiecie, że z tego skorzystają?** Nie zgadujemy: bez konta, bez instalacji, w ich języku, a pierwsze wejście robią w terenie razem z kumplami. Pilotaż startuje od terenowych PIT STOP-ów i po 2 miesiącach liczniki pokazują, czy kanał działa. Jeśli zrobimy ankietę U19: „Na miejscu zapytaliśmy 10 mężczyzn – X z 10 przyszłoby” (ankieta własna, n=10). Nie mówimy o rozmowach – nie robiliśmy ich.
2. **Ile kosztuje, kto płaci, kto utrzyma?** [kwota z U12]: [koszt jednorazowy] + [koszt roczny]. Właścicielem jest Miasto, finansowanie z programów profilaktyki `[DO SPRAWDZENIA]` + partnerzy.
3. **Czy AI nie powie czegoś groźnego?** Mechanik nie diagnozuje i odpowiada tylko z bazy treści zatwierdzonej przez specjalistów. Sygnały kryzysu przerywają rozmowę i dają telefon i człowieka. Dziś pokazaliśmy prototyp ze scenariuszami.
4. **Co z danymi?** Bez konta i nazwiska, wyniki zostają w jego przeglądarce. Miasto widzi tylko anonimowe liczniki. Przed wdrożeniem DPIA.
5. **Czym to się różni od tego, co Miasto robi?** [z U04]: obecne działania informują. My prowadzimy od wyniku do konkretnego kroku i przypominamy.
6. **Jak zmierzycie efekt?** Ukończone przeglądy, kliknięcia „zadzwoń / umów”, powroty po 1 i 3 mies. (anonimowy identyfikator w przeglądarce, bez konta), ankieta po 3 mies.
7. **Co, jeśli nikt nie otworzy?** Wejście przez partnerów (kluby, pracodawcy, e-sport) i ambasadorów. Po 2 miesiącach patrzymy na liczniki i zmieniamy kanał.
8. **Kto to poprowadzi po hackathonie?** Wydział Zdrowia i Profilaktyki jako właściciel, NGO jako operator terenowy, a zespół wspiera pilotaż.

## 14. Czego NIE robić
- Liczba bez źródła, program, adres lub telefon niesprawdzony.
- Kolejna kampania ulotkowa. Aplikacja bez planu dotarcia: zawsze mówimy, **jak** Kuba do niej trafi.
- Mechanik, który diagnozuje, ocenia objawy, dobiera leki albo odpowiada na wszystko. Udawanie przed jury, że prototyp to działający model AI.
- Obietnice spoza kompetencji Miasta (NFZ, ustawy), chyba że jako kontekst.
- Makieta i slajdy przed zamrożeniem kierunku, persony i zdania (do 10:30 tylko szkielet).
- Slajd, którego nikt z zespołu nie umie obronić.
- Commity od bota, od agenta pod jego tożsamością, `Co-Authored-By` z AI, „za kogoś”. Klucze i hasła w repo (repo jest publiczne).
- Zewnętrzne skrypty i czcionki w prezentacji.
- Prawdziwe dane osobowe, zdjęcia ludzi bez zgody, prawdziwe wyniki testów w makiecie.
- Przykładowa persona, cytat albo liczba podane jako wynik rozmów czy badania (U05 wycofane: nie mówimy „rozmawialiśmy z…”, „n=5”).
- Moralizowanie, straszenie, stereotyp „twardziela”, diagnozowanie w aplikacji.
- Mapa Google/Leaflet z internetu w demo: używamy statycznego obrazka mapy z `makieta/assets/` (sala może nie mieć sieci).
- Zmiana kierunku po 12:00, chyba że mentor wskaże poważny błąd.
- Pominięcie któregoś z 3 obszarów z kartki albo zmiana struktury prezentacji organizatorów.

---

## 15. Twój pierwszy krok (dla asystenta)
1. Potwierdź zadanie, streść je w 3–5 punktach, podaj kryterium gotowości z tabeli.
2. Sprawdź `git config user.name` i `git config user.email`: muszą być danymi tej osoby. Jeśli nie są, **zatrzymaj się** i pomóż je ustawić (U01b).
3. Pomóż oznaczyć zadanie „w toku” w `docs/ZADANIA.md`. **Osoba sama** commituje i wypycha.
4. Utwórz gałąź `uNN-krotka-nazwa` od aktualnego `main` (`git switch main`, `git pull`, `git switch -c uNN-…`). Cała praca nad zadaniem idzie na tę gałąź, nie na `main`.
5. Pracuj małymi krokami: wynik → commit **wykonany przez osobę, pod jej nazwiskiem, bez dopisków AI** → 2–3 zdania wyjaśnienia „co powstało i jak to powiedzieć jury”.
6. Po zakończeniu: PR do `main`, status „do przeglądu”. **Merge dopiero po sprawdzeniu, że działa** (dwuklik offline, nic innego się nie zepsuło, druga osoba sprawdziła); po merge'u status „gotowe”, notatka przekazania w tablicy, propozycja następnego wolnego zadania.
