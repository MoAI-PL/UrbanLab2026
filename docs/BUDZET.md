# Budżet pilotażu 2027

**Zadanie:** U12. Zależy od: U11.
**Kryterium gotowości:** ten plik z sumą, podziałem na koszty jednorazowe i roczne (trwałość!) oraz kosztem na 1 użytkownika; skrót w `KARTA_PROJEKTU.md`.

> **Wszystkie kwoty są założeniami zespołu (rząd wielkości), nie ofertami ani cennikami.** Żadna pozycja nie została jeszcze wyceniona przez wykonawcę. Na slajdzie mówimy „szacujemy rząd wielkości ok. 160.0 tys. zł”, nie „koszt wynosi”. Wyceny to pytanie do mentora (O6, M10 w `ZALOZENIA.md`).

**Miara:** koszt liczymy **na użytkownika** = osobę, która ukończyła min. 1 moduł (liczona po anonimowym identyfikatorze w przeglądarce), a nie na przegląd. Tej samej miary używamy na slajdzie 8, w karcie i w pitchu.

**Zasada:** każda pozycja to `ilość × stawka` + podstawa (oferta, cennik, stawka rynkowa ze źródłem) albo `[DO SPRAWDZENIA]`.

## A. Koszty jednorazowe

| Pozycja | Ilość | Stawka (zł) | Razem (zł) | Podstawa |
|---|---|---|---|---|
| Budowa aplikacji webowej (wersja bez AI) | 1 | 60 000 | 60 000 | Założenie zespołu: prosta aplikacja bez kont, wyniki w przeglądarce, anonimowe liczniki; do wyceny w zamówieniu lub u uczelni `[DO SPRAWDZENIA]` |
| Integracja Mechanika (model AI + baza treści) | 1 | 25 000 | 25 000 | Założenie zespołu; model ograniczony do zatwierdzonej bazy treści, testy bezpieczeństwa `[DO SPRAWDZENIA]` |
| Przygotowanie i weryfikacja treści przez specjalistów (3 osoby × 20 godz.) | 60 | 150 | 9 000 | Założenie: 150 zł/godz. (psycholog, specjalista uzależnień, urolog/lekarz POZ) `[DO SPRAWDZENIA]` |
| DPIA i obsługa prawna RODO | 1 | 8 000 | 8 000 | Założenie zespołu; wycena prawnika `[DO SPRAWDZENIA]` |
| Zestaw terenowy PIT STOP (namiot, modele do samobadania, materiały) | 1 | 6 000 | 6 000 | Założenie zespołu; do wyceny na podstawie cen rynkowych `[DO SPRAWDZENIA]` |
| Szkolenie ambasadorów (2 edycje) | 2 | 1 500 | 3 000 | Założenie zespołu `[DO SPRAWDZENIA]` |
| **Suma A** | | | **111 000** | |

## B. Koszty roczne

Pilotaż liczymy ostrożnie jako pełny rok kosztów B (w rzeczywistości start w Q2, więc część pozycji będzie niższa).

| Pozycja | Ilość | Stawka (zł) | Razem (zł/rok) | Podstawa |
|---|---|---|---|---|
| Utrzymanie i hosting aplikacji (miesięcy) | 12 | 300 | 3 600 | Założenie: hosting statyczny + monitoring + drobne poprawki `[DO SPRAWDZENIA]` |
| Model AI (zapytania miesięcznie × stawka × 12; 5 000 × 0,02 zł × 12) | 12 | 100 | 1 200 | Założenie: 5 000 zapytań mies., 0,02 zł/zapytanie; stawkę sprawdzić w cenniku dostawcy `[DO SPRAWDZENIA]` |
| Dyżury konsultanta „porozmawiaj z człowiekiem” (3 godz./tydz. × 48 tyg.) | 144 | 80 | 11 520 | Założenie: 80 zł/godz. `[DO SPRAWDZENIA – kto prowadzi dyżur]` |
| Terenowe PIT STOP-y (11 wyjazdów × [edukator 400 + psycholog 500 + transport i materiały 150]) | 11 | 1 050 | 11 550 | Założenie zespołu; liczba wyjazdów z `PLAN.md` (11) `[DO SPRAWDZENIA]` |
| Promocja w klubach, ligach, e-sporcie (koszulki, banery, QR) | 1 | 8 000 | 8 000 | Założenie zespołu `[DO SPRAWDZENIA]` |
| Aktualizacja treści i mapy (4 kwartały) | 4 | 1 500 | 6 000 | Założenie zespołu; Urząd Miasta aktualizuje mapę co kwartał (`PLAN.md`) |
| Ewaluacja (ankieta po 3 mies., raport) | 1 | 7 000 | 7 000 | Założenie zespołu `[DO SPRAWDZENIA]` |
| **Suma B** | | | **48 870** | |

## Podsumowanie

| | Kwota (zł) |
|---|---|
| Pilotaż 2027 (A + B) | **159 870** |
| Kolejne lata (tylko B) | **48 870** rocznie |
| Zakładana liczba użytkowników w pilotażu (użytkownik = min. 1 ukończony moduł) | 2 000 (cel pilotażu z U13: `docs/WSKAZNIKI.md`, W1, `[ZAŁOŻENIE]`) |
| **Koszt na 1 użytkownika w pilotażu** | **ok. 80 zł** (159 870 / 2 000) |
| **Koszt na 1 użytkownika w kolejnych latach** | **ok. 24 zł** (48 870 / 2 000, przy takiej samej liczbie użytkowników) |

**Czułość:** przy 1 000 użytkowników koszt pilotażu na osobę to ok. 160 zł, przy 4 000 ok. 40 zł. Największe pozycje: budowa aplikacji, PIT STOP-y w terenie i dyżury konsultanta. To tu Miasto może oszczędzić (np. aplikacja przez uczelnię, wolontariusze na PIT STOP-ach).

## Co jest trwałe po pilotażu

- Aplikacja działa 24/7, więc po roku 1 płacimy tylko B (**48 870 zł rocznie**).
- Największe stałe koszty roczne: PIT STOP-y i dyżury. Można je wpisać do corocznego programu miejskiego (`ZRODLA.md`, sekcja 2).

## Z czego finansujemy

Patrz `docs/ZRODLA.md`, sekcja 2, i pytania M1–M2, M10 w `docs/ZALOZENIA.md`. Wstępnie: gminny program profilaktyki uzależnień (opłaty alkoholowe) i program „Zdrowie dla Lublina 2026–2030”; operator przez otwarty konkurs ofert. Program z 2024–2026 kończy się w 2026, więc na 2027 potrzebny jest nowy lub przedłużony.
