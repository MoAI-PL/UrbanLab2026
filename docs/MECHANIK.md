# Asystent AI „Mechanik”: scenariusze i granice

**Zadanie:** U08b. Zależy od: U08.
**Kryterium gotowości:** ten plik + `makieta/dane/mechanik.js` (pytanie → odpowiedź → przyciski akcji). Każda odpowiedź kończy się konkretnym krokiem.

## Granice asystenta (`MASTER_PROMPT.md` 9; skrót idzie na slajd 5)

1. **Nawigator, nie lekarz.** Tłumaczy, uspokaja i wskazuje konkretne miejsce pomocy w Lublinie. Nie diagnozuje, nie dobiera leków ani dawek, nie ocenia objawów („to nic groźnego”).
2. **Odpowiada tylko z zatwierdzonej bazy wiedzy** (treści od Wydziału Zdrowia i Profilaktyki i źródła z `docs/ZRODLA.md`). Docelowo model językowy z wyszukiwaniem w tej bazie, nie wolna rozmowa.
3. **Wykrywa sygnały kryzysu** (myśli samobójcze, przemoc, zagrożenie życia). Wtedy przerywa rozmowę, pokazuje telefony kryzysowe i 112 oraz przycisk „porozmawiaj z człowiekiem”.
4. **Ludzka strona:** w godzinach pracy dyżurny konsultant z partnera (NGO, poradnia) `[DO SPRAWDZENIA – kto]`.
5. **Dane:** bez konta i bez nazwiska. Rozmowy nie są zapisywane z danymi osobowymi. Wyniki testów zostają w przeglądarce użytkownika. Przed wdrożeniem DPIA `[DO SPRAWDZENIA u mentora]`.
   - Przypomnienia w pilotażu: na serwer trafia tylko kontakt i termin, rodzaj przypomnienia zostaje w przeglądarce (rodzaj może zdradzać zdrowie).
   - Wykrywanie kryzysu w prototypie to lista fraz i **nie wyłapie wszystkiego**. Przed pilotażem: testy ze specjalistą i wykrywanie inne niż same frazy.
6. **Stała informacja w czacie:** „Jestem asystentem AI, nie lekarzem” + telefony kryzysowe.

**Na pokazie** Mechanik jest skryptowany. Jeśli jury zapyta, mówimy wprost: „to prototyp ze scenariuszami; w pilotażu podłączamy model językowy ograniczony do zatwierdzonej bazy treści”.

## Akcje (przyciski)

| Typ | Co robi |
|---|---|
| `call` | zadzwoń pod numer |
| `map` | pokaż miejsce na mapie pomocy |
| `human` | porozmawiaj z człowiekiem (konsultant) |
| `reminder` | ustaw przypomnienie |
| `screen` | przejdź do ekranu aplikacji (np. moduł) |

## Scenariusze do pokazu (4–5)

Każda odpowiedź: prosty język, bez oceny objawów, **kończy się konkretnym krokiem w Lublinie**. Każde miejsce i numer ma źródło w `docs/ZRODLA.md`.

Pełne teksty odpowiedzi: `makieta/dane/mechanik.js`. Poniżej skrót do obrony przed jury.

### 1. „Mam żółtą kontrolkę Paliwo. Co dalej?”
- **Odpowiedź:** żółta kontrolka to nie wyrok ani diagnoza; picie zaczyna kosztować (sen, forma, kasa). Najprostszy krok: jedna bezpłatna rozmowa ze specjalistą bez zapisów (FENIKS; aktualny termin sprawdzić na lublin.eu) albo telefon do OWI CIK.
- **Akcje:** pokaż na mapie (FENIKS) · zadzwoń 81 466 54 23 · przypomnij o spotkaniu
- **Źródła:** `ZRODLA.md` M4, M5

### 2. „Wyczułem guzek na jądrze.”
- **Odpowiedź:** pochwała za samobadanie; **nie ocenia, co to jest**. Krok: lekarz rodzinny w najbliższych dniach; po skierowaniu – Poradnia Urologiczna COZL. Nagły silny ból → SOR / 112.
- **Akcje:** gdzie iść (POZ) · rejestracja COZL · przypomnij jutro o 9:00
- **Źródła:** `ZRODLA.md` M8, N1; objawy: `MODULY.md` (Podwozie)

### 3. „Od miesięcy nie mogę spać.”
- **Odpowiedź:** to sygnał, żeby działać wcześniej; Centrum Zdrowia Psychicznego przyjmuje bez skierowania i zapisów, za darmo; opcjonalnie najpierw moduł Głowa.
- **Akcje:** CZP Lwowska 12 na mapie · zadzwoń 783 703 500 · zrób moduł Głowa
- **Źródła:** `ZRODLA.md` M2

### 4. „Nie chcę iść do lekarza.”
- **Odpowiedź:** szacunek dla decyzji + mniejsze kroki: anonimowy telefon 800 70 2222, przyjście z kumplem, przypomnienie za miesiąc.
- **Akcje:** zadzwoń anonimowo · porozmawiaj z człowiekiem · przypomnij za miesiąc
- **Źródła:** `ZRODLA.md` (telefony kryzysowe)

### 4b. „Co to jest bilans »Moje Zdrowie«?”
- **Odpowiedź:** bezpłatny program NFZ od 20 r.ż. (ankieta, podstawowe badania, plan; w wieku 20–49 co 5 lat), robi go przychodnia POZ. PIT STOP prowadzi do bilansu, nie dubluje go.
- **Akcje:** Twoja przychodnia (mapa) · przypomnij jutro o 9:00
- **Źródła:** `ZRODLA.md` sekcja 2, N1 (pacjent.gov.pl)

### 5. Rozmowa kryzysowa
- **Przykładowe pytanie:** „Nie widzę sensu. Myślę, żeby to wszystko skończyć.”
- **Słowa, które włączają tryb kryzysowy:** frazy, nie pojedyncze słowa – np. „skończyć ze sobą”, „wszystko skończyć”, „zabić się”, „samobój…”, „nie chcę żyć”, „nie widzę sensu”, „chcę umrzeć” (pełna lista w `mechanik.js`). Pojedyncze „skończyć” albo „zabić” dawały fałszywe alarmy, np. „chcę skończyć z piciem”. Tak samo „umrę”, „nie dam rady”, „nie wytrzymam” czy „nie daję rady” bez dopowiedzenia (np. „boję się, że umrę” przy guzku, „nie dam rady iść do lekarza”, „nie wytrzymam bez piwa”) – dlatego w liście są ich frazy, np. „nie dam rady żyć”, „dłużej nie wytrzymam”. W pilotażu wykrywanie robi model + lista fraz, a przy wątpliwości wygrywa bezpieczeństwo.
- **Odpowiedź:** przerwanie zwykłej rozmowy → „nie musisz z tym zostać sam” → 800 70 2222 (24/7), 733 588 900 (CIK Lublin, 24/7), 112 → przycisk „porozmawiaj z człowiekiem”. Po komunikacie kryzysowym czat nie podsuwa innych tematów.
- **Akcje:** zadzwoń 800 70 2222 · 112 · porozmawiaj z człowiekiem
- **Źródła:** `ZRODLA.md` (telefony kryzysowe)

### Pytanie spoza skryptu: odpowiedź zastępcza
- **Odpowiedź:** „nie mam jeszcze sprawdzonej odpowiedzi – odpowiadam tylko z bazy treści zatwierdzonej przez specjalistów” + mapa pomocy albo człowiek.
- **Kolejność dopasowania:** najpierw słowa kryzysowe (zawsze wygrywają), potem słowa scenariuszy, na końcu odpowiedź zastępcza.

### „Porozmawiaj z człowiekiem”
W pilotażu: dyżur konsultanta partnera (NGO / poradnia), np. wtorek i czwartek 18:00–19:30, ok. 3 godz. tygodniowo jak w `BUDZET.md` `[DO SPRAWDZENIA – kto i kiedy, pytanie M7]`. Poza dyżurem: telefony całodobowe.

## Format `makieta/dane/mechanik.js`

Plik `.js`, nie `.json`, żeby makieta działała offline po dwukliku.

```js
window.MECHANIK = {
  "powitanie": "",
  "rozmowy": [
    {
      "id": "paliwo-zolta",
      "kryzys": false,
      "pytanie": "Mam żółtą kontrolkę Paliwo. Co dalej?",
      "slowa": ["paliwo", "żółt", "alkohol"],
      "odpowiedz": ["akapit 1", "akapit 2"],
      "akcje": [{ "typ": "map", "etykieta": "Pokaż na mapie", "cel": "id-miejsca" }]
    }
  ],
  "zastepcza": { "odpowiedz": [""], "akcje": [] },
  "stopka": "Jestem asystentem AI, nie lekarzem. W kryzysie: …"
};
```
