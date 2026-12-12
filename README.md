# PIT STOP Lublin *(nazwa robocza)*

> **PIT STOP Lublin to darmowa aplikacja webowa dla mężczyzn 18–30 lat, która w 10 minut robi „przegląd techniczny” głowy, paliwa i podwozia, a asystent AI „Mechanik” prowadzi od wyniku do konkretnego kroku w Lublinie: wizyty, rozmowy albo przypomnienia. Docieramy z nią tam, gdzie oni są: na boisko, do pracy i na e-sport.**
>
> *Kierunek i zdanie przyjęte w U06 (12.12).*

Projekt na ideathon **Urban Lab Challenge 2026** (Urban Lab Lublin, 12–14.12.2026).
Temat: **edukacja zdrowotna młodych mężczyzn**. Obszary: profilaktyka uzależnień, zdrowie psychiczne, profilaktyka nowotworów.

## Linki

| Co | Gdzie |
|---|---|
| Jak pokazać | otwórz `prezentacja/index.html` dwuklikiem z pobranego repo (bez internetu i bez GitHub Pages) |
| Prezentacja (plik) | [`prezentacja/index.html`](prezentacja/index.html) · PDF: [`prezentacja/prezentacja.pdf`](prezentacja/prezentacja.pdf) |
| Aplikacja webowa (makieta) | [`makieta/index.html`](makieta/index.html) |
| Panel Miasta (makieta) | [`makieta/panel.html`](makieta/panel.html) |
| Karta projektu (1 A4) | [`KARTA_PROJEKTU.md`](KARTA_PROJEKTU.md) |
| Tablica zadań | [`docs/ZADANIA.md`](docs/ZADANIA.md) |
| Źródła | [`docs/ZRODLA.md`](docs/ZRODLA.md) |

## Jak pracujemy

1. Otwórz agenta AI w tym repo i wklej cały [`MASTER_PROMPT.md`](MASTER_PROMPT.md). Pod spodem dopisz: **„Biorę zadanie Uxx”**.
2. Weź zadanie w [`docs/ZADANIA.md`](docs/ZADANIA.md): wpisz swój nick i status „w toku”, potem **od razu** zrób commit i push. To jedyna zmiana, która idzie prosto na `main`.
3. **Każde zadanie robisz na osobnej gałęzi** `uNN-krotka-nazwa` (np. `u03-zrodla`):
   ```
   git switch main
   git pull
   git switch -c u03-zrodla
   ```
   Commitujesz i pushujesz na tę gałąź, nie na `main`.
4. **Merge do `main` dopiero, gdy mamy pewność, że działa.** Otwierasz PR do `main`, w tablicy ustawiasz „do przeglądu”. Merge robimy dopiero wtedy, gdy: „działa” = otwiera się dwuklikiem offline, nic innego się nie zepsuło (prezentacja i makieta dalej działają), kryterium gotowości z tablicy spełnione, a druga osoba z zespołu to sprawdziła.
5. **Commity robią tylko osoby.** Autor = Twoje imię i e-mail z konta GitHub. Żadnych kont botów ani dopisków `Co-Authored-By` z AI.
   ```
   git config user.name
   git config user.email
   ```
6. Każda liczba ma źródło w [`docs/ZRODLA.md`](docs/ZRODLA.md). Czego nie da się sprawdzić, oznaczasz `[DO SPRAWDZENIA]`. Każda niejasność trafia do [`docs/ZALOZENIA.md`](docs/ZALOZENIA.md).

**Synchronizacja co 2 h** (11:00, 13:00, 15:00, 17:00), po 5 min.

## Struktura repo

```
README.md              # ten plik
MASTER_PROMPT.md       # instrukcja dla zespołu i agentów (źródło prawdy)
KARTA_PROJEKTU.md      # 1 strona A4
prezentacja/           # index.html (10 slajdów), assets/, prezentacja.pdf
makieta/               # aplikacja webowa: index.html, panel.html, assets/ (w tym mapa-lublin.svg), dane/{moduly,miejsca,mechanik,mapa}.js (offline)
narzedzia/             # mapa_osm.py (mapa Lublina) i przychodnie_osm.py + przychodnie.js (dane do nagrania na slajdzie 5) – z OpenStreetMap
docs/
  ZADANIA.md           # tablica zadań
  ZALOZENIA.md         # pytania do organizatorów i mentora, założenia, decyzje
  ZRODLA.md            # źródła i weryfikacja liczb (U03, U04, U16)
  ROZMOWY.md           # mini-ankieta na miejscu (U19); U05 wycofane
  PERSONA.md           # persona i ścieżka użytkownika (U07)
  MODULY.md            # treści modułów Głowa, Paliwo, Podwozie (U08)
  MECHANIK.md          # scenariusze i granice asystenta AI (U08b)
  PLAN.md              # plan realizacji 2027 (U11)
  BUDZET.md            # budżet pilotażu (U12)
  PITCH.md             # scenariusz pitchu i pytania jury (U17)
```

## Bezpieczeństwo

Projekt **nie diagnozuje** i nie zastępuje lekarza ani psychologa. W kryzysie: **112** · **800 70 2222** (Centrum Wsparcia, całą dobę).
Repo jest publiczne: nie wrzucamy do niego kluczy, haseł, danych osobowych ani prawdziwych wyników testów.
