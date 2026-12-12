# Asystent AI „Mechanik”: scenariusze i granice

**Zadanie:** U08b. Zależy od: U08.
**Kryterium gotowości:** ten plik + `makieta/dane/mechanik.js` (pytanie → odpowiedź → przyciski akcji). Każda odpowiedź kończy się konkretnym krokiem.

## Granice asystenta (`MASTER_PROMPT.md` 9; skrót idzie na slajd 5)

1. **Nawigator, nie lekarz.** Tłumaczy, uspokaja i wskazuje konkretne miejsce pomocy w Lublinie. Nie diagnozuje, nie dobiera leków ani dawek, nie ocenia objawów („to nic groźnego”).
2. **Odpowiada tylko z zatwierdzonej bazy wiedzy** (treści od Wydziału Zdrowia i Profilaktyki i źródła z `docs/ZRODLA.md`). Docelowo model językowy z wyszukiwaniem w tej bazie, nie wolna rozmowa.
3. **Wykrywa sygnały kryzysu** (myśli samobójcze, przemoc, zagrożenie życia). Wtedy przerywa rozmowę, pokazuje telefony kryzysowe i 112 oraz przycisk „porozmawiaj z człowiekiem”.
4. **Ludzka strona:** w godzinach pracy dyżurny konsultant z partnera (NGO, poradnia) `[DO SPRAWDZENIA – kto]`.
5. **Dane:** bez konta i bez nazwiska. Rozmowy nie są zapisywane z danymi osobowymi. Wyniki testów zostają w przeglądarce użytkownika. Przed wdrożeniem DPIA `[DO SPRAWDZENIA u mentora]`.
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

### 1. „Mam żółtą kontrolkę Paliwo. Co dalej?”
- **Odpowiedź:**
- **Akcje:**
- **Źródła:**

### 2. „Wyczułem guzek na jądrze.”
- **Odpowiedź:**
- **Akcje:**
- **Źródła:**

### 3. „Od miesięcy nie mogę spać.”
- **Odpowiedź:**
- **Akcje:**
- **Źródła:**

### 4. „Nie chcę iść do lekarza.”
- **Odpowiedź:**
- **Akcje:**
- **Źródła:**

### 5. Rozmowa kryzysowa
- **Przykładowe pytanie:**
- **Słowa, które włączają tryb kryzysowy:**
- **Odpowiedź:** (przerwanie rozmowy → telefony kryzysowe i 112 → „porozmawiaj z człowiekiem”)
- **Akcje:**
- **Źródła:**

### Pytanie spoza skryptu: odpowiedź zastępcza
- **Odpowiedź:** grzeczna odmowa („nie mam sprawdzonej odpowiedzi”) + przekierowanie do mapy pomocy lub człowieka.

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
