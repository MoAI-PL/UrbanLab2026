# Treści modułów aplikacji

**Zadanie:** U08. Zależy od: U06 (wcześniej: kierunek z `MASTER_PROMPT.md` 4.4).
**Kryterium gotowości:** ten plik + `makieta/dane/miejsca.js`; każde miejsce i narzędzie ma źródło w `docs/ZRODLA.md`.

**Zasady:**
- Moduły **nie diagnozują**. Kolor kontrolki to sygnał „warto sprawdzić”.
- Narzędzia przesiewowe tylko bezpłatne i (jeśli to możliwe) zwalidowane po polsku.
- Język bez moralizowania i straszenia. Ton konkretny, sportowy, z humorem.
- Wyniki zostają w przeglądarce użytkownika (nic nie idzie na serwer).

---

## Głowa (zdrowie psychiczne)

- **Narzędzie:** `[DO SPRAWDZENIA – nazwa, czy bezpłatne, polska wersja, źródło]`
- **Pytania:**
  1.
- **Kolory kontrolki:**

| Kolor | Zakres wyniku | Co pokazujemy | Następny krok |
|---|---|---|---|
| 🟢 zielony | | | |
| 🟡 żółty | | | |
| 🔴 czerwony | | | zawsze: telefony kryzysowe + „porozmawiaj z człowiekiem” |

- **Procedura kryzysowa:** przerwanie modułu, telefony kryzysowe i 112, przycisk „porozmawiaj z człowiekiem”.

## Paliwo (używki)

- **Narzędzie:** AUDIT / AUDIT-C `[DO SPRAWDZENIA – polska wersja, progi dla mężczyzn, źródło]` + pytania o inne używki
- **Porcja standardowa:** `[DO SPRAWDZENIA – źródło PARPA/KCPU]`
- **Pytania:**
  1.
- **Kolory kontrolki:**

| Kolor | Zakres wyniku | Co pokazujemy | Następny krok |
|---|---|---|---|
| 🟢 zielony | | | |
| 🟡 żółty | | | |
| 🔴 czerwony | | | |

## Podwozie (samobadanie i nowotwory)

- **Instrukcja samobadania jąder (kroki):** `[źródło]`
  1.
- **Objawy, z którymi trzeba iść do lekarza:** `[źródło]`
  -
- **Kolory kontrolki:** moduł uczy i mówi „z tym objawem idź do lekarza”, nie ocenia.

| Kolor | Kiedy | Co pokazujemy | Następny krok |
|---|---|---|---|
| 🟢 zielony | samobadanie zrobione, nic nowego | | przypomnienie za miesiąc |
| 🟡 żółty | coś niepokoi | | lekarz rodzinny (POZ) |

---

## Miejsca pomocy do mapy (6–10)

Kandydaci w `docs/ZRODLA.md`, sekcja 3. Po sprawdzeniu przenosimy je do `makieta/dane/miejsca.js` (plik `.js`, nie `.json`, żeby makieta działała offline po dwukliku):

```js
window.MIEJSCA = [
  {
    "id": "krotki-identyfikator",
    "modul": ["glowa" | "paliwo" | "podwozie"],
    "nazwa": "",
    "opis": "jedno zdanie prostym językiem",
    "adres": "",
    "godziny": "",
    "darmowe": true,
    "telefon": "",
    "link": "oficjalna strona – źródło",
    "sprawdzone": "RRRR-MM-DD, nick"
  }
];
```

## Telefony kryzysowe

Lista i statusy: `docs/ZRODLA.md`, sekcja 3. Wpisujemy do makiety **dopiero po sprawdzeniu na stronie oficjalnej**.
