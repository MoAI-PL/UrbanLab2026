# Przewidywany efekt i mierzalność

**Zadanie:** U13. Zależy od: U06 (kierunek potwierdzony, `MASTER_PROMPT.md` 6). Liczba wyjazdów zgodna z `docs/PLAN.md` (U11).
**Kryterium gotowości:** 4–5 wskaźników zbieranych anonimowo przez aplikację, cel na pilotaż, skąd dane, bez danych o zdrowiu. Lista w `KARTA_PROJEKTU.md` i treść na slajd 8 (oraz cele na slajd 4).

> **Uwaga o liczbach:** cele poniżej to **cele pilotażu, które proponujemy Miastu** `[ZAŁOŻENIE]`, a nie prognoza ani wynik badania. Podstawa każdego celu jest wpisana obok. Po 2 miesiącach pilotażu cele weryfikujemy na prawdziwych licznikach.

## 1. Cel główny i cele szczegółowe (slajd 4)

**Cel główny:** więcej młodych mężczyzn w Lublinie robi **jeden konkretny krok** dla zdrowia (rozmowa, wizyta, samobadanie) po 10-minutowym przeglądzie, w każdym z 3 obszarów: psychika, używki, nowotwory.

| # | Cel szczegółowy (do końca pilotażu, XII 2027) | Wskaźnik |
|---|---|---|
| C1 | **Dotarcie:** 2 000 mężczyzn ukończy co najmniej 1 moduł przeglądu | W1 |
| C2 | **Od wyniku do kroku:** co 4. użytkownik kliknie „zadzwoń / umów / pokaż na mapie / porozmawiaj z człowiekiem”, a co 3. ankietowany po 3 mies. zrobi zaplanowany krok | W2, W5 |
| C3 | **Nawyk:** 500 aktywnych przypomnień; co 5. użytkownik wraca po miesiącu, co 10. po 3 miesiącach | W3, W4 |

## 2. Wskaźniki

**Użytkownik** = osoba, która ukończyła min. 1 moduł, liczona po **anonimowym identyfikatorze** w przeglądarce (nie po liczbie przeglądów). Tej samej definicji używa budżet (`docs/BUDZET.md`, koszt na użytkownika).

| # | Wskaźnik | Jak liczymy | Skąd dane | Cel pilotażu (Q2–Q4 2027) | Podstawa celu |
|---|---|---|---|---|---|
| **W1** | Użytkownicy i ukończone moduły | liczba anonimowych identyfikatorów z ≥1 ukończonym modułem; osobno liczba ukończeń Głowa / Paliwo / Podwozie | zdarzenie „moduł ukończony” w aplikacji (**bez wyniku i bez odpowiedzi**) | **2 000 użytkowników**; każdy moduł ≥ 800 ukończeń | 11 terenowych PIT STOP-ów (jak w `BUDZET.md`) × ok. 90 osób = ok. 1 000 + drugie tyle z QR w ligach, klubach i e-sporcie `[ZAŁOŻENIE – do potwierdzenia po 1. wyjazdach]` |
| **W2** | Kliknięcie następnego kroku | % użytkowników, którzy kliknęli co najmniej raz: „zadzwoń”, „umów”, „pokaż na mapie” albo „porozmawiaj z człowiekiem” | zdarzenie „akcja” w aplikacji i w czacie Mechanika | **≥ 25%** (co 4. użytkownik) | cel ambitny, ale realny dla krótkiej ścieżki „wynik → 1 przycisk”; weryfikacja po 2 mies. `[ZAŁOŻENIE]` |
| **W3** | Aktywne przypomnienia | liczba aktywnych zapisów na przypomnienie (przegląd co 12 mies., samobadanie co miesiąc) | moduł przypomnień: tylko kontakt + zgoda, **bez danych o zdrowiu** | **500** (ok. 25% użytkowników) | jak W2 `[ZAŁOŻENIE]` |
| **W4** | Powroty po 1 i 3 mies. | % identyfikatorów, które wróciły ≥ 30 dni / ≥ 90 dni po pierwszym przeglądzie | anonimowy identyfikator w przeglądarce | **20% po 1 mies.**, **10% po 3 mies.** | powrót po 12 mies. zmierzymy dopiero w 2028, bo pilotaż trwa Q2–Q4 2027 `[ZAŁOŻENIE]` |
| **W5** | Zrealizowany krok (zmiana zachowania) | % odpowiedzi „tak” w 1-pytaniowej ankiecie w aplikacji po 3 mies.: „Od ostatniego przeglądu zrobiłeś krok, który zaplanowałeś (telefon, wizyta, rozmowa, samobadanie)?” Tak / Jeszcze nie / Wolę nie mówić | anonimowa ankieta pokazywana przy powrocie; odpowiedź zapisywana **tylko jako licznik**, bez identyfikatora | **≥ 30%** odpowiedzi „tak” | deklaracja, nie pomiar wizyt: mówimy o tym otwarcie (patrz 5. Ograniczenia) `[ZAŁOŻENIE]` |

**Wskaźniki pomocnicze (bez celu, do panelu Miasta):** liczba terenowych PIT STOP-ów i wejść z QR na każdym wyjeździe (który kanał działa); kliknięcia per miejsce na mapie, zliczane zbiorczo (które poradnie trzeba wzmocnić); rozmowy przekazane człowiekowi (obciążenie dyżuru). Opcjonalnie: poradnie partnerskie pytają przy zapisie „skąd o nas wiesz?” z odpowiedzią „PIT STOP” `[DO SPRAWDZENIA z partnerami]`.

## 3. Jak to liczymy bez danych o zdrowiu

1. **Nie wysyłamy wyników.** Kolor kontrolki, odpowiedzi w testach i treść rozmowy z Mechanikiem zostają w przeglądarce użytkownika. Na serwer idzie tylko nazwa zdarzenia („moduł Paliwo ukończony”, „kliknięto zadzwoń”) i data.
2. **Anonimowy identyfikator:** losowy ciąg znaków tworzony w przeglądarce, bez konta, nazwiska, e-maila i numeru telefonu, niepowiązany z zapisem na przypomnienie. Kasuje go przycisk „Wyczyść moje dane” (jest już w makiecie) `[DO SPRAWDZENIA w DPIA, pytanie M8]`.
3. **Kliknięcia w konkretne miejsca** (np. poradnia uzależnień) liczymy **zbiorczo, bez identyfikatora**. Do W2 identyfikator dostaje tylko znacznik „kliknął jakąkolwiek akcję”, bez informacji, którą.
4. **Panel Miasta pokazuje tylko sumy**, a liczby poniżej 10 ukrywa („< 10”), żeby nikogo nie dało się rozpoznać.
5. **Ankieta W5** jest dobrowolna, ma opcję „Wolę nie mówić” i nie pyta, w którym obszarze był krok.

## 4. Przewidywany efekt (łańcuch zmiany)

| Poziom | Co się zmienia | Jak widać |
|---|---|---|
| Produkt (2027) | aplikacja 24/7 + 11 terenowych PIT STOP-ów | panel Miasta: wyjazdy, wejścia z QR |
| Rezultat (2027) | 2 000 mężczyzn zna swój „stan kontrolek” i wie, gdzie w Lublinie zrobić następny krok | W1, W2 |
| Zmiana zachowania (2027) | część z nich dzwoni, umawia się, rozmawia albo robi samobadanie i wraca | W3, W4, W5 |
| Wpływ (2028+) | wcześniejsze zgłaszanie się do pomocy psychologicznej, terapii uzależnień i lekarza z objawami; mniej osób zostaje „bez nikogo” w kryzysie | długofalowo, poza pilotażem; projekt **nie obiecuje** zmian w statystykach zachorowań i samobójstw w ciągu roku |

## 5. Ograniczenia (mówimy o nich jury wprost)

- **W5 to deklaracja**, nie potwierdzona wizyta. Uczciwiej nie da się zmierzyć bez zbierania danych o zdrowiu. Pomaga opcjonalne pytanie „skąd o nas wiesz?” w poradniach partnerskich.
- **Wyczyszczenie danych albo zmiana telefonu** wygląda jak nowy użytkownik, więc W1 może być lekko zawyżone, a W4 zaniżone.
- **Cele to założenia.** Po 2 miesiącach (koniec Q2) porównujemy liczniki z celami i przesuwamy wysiłek na kanał, który działa (np. więcej e-sportu, mniej zakładów pracy).

## 6. Kiedy mierzymy

| Kiedy | Co |
|---|---|
| od startu (Q2) | liczniki W1–W4 na żywo w panelu Miasta |
| po 2 mies. (koniec Q2) | przegląd liczników → decyzja o kanałach dotarcia |
| od 3. mies. | ankieta W5 dla powracających |
| Q4 | raport z ewaluacji: W1–W5 vs cele + rekomendacja na 2028 (decyzja o skalowaniu, `docs/PLAN.md`) |

## 7. Dla innych zadań

- **U09c (panel Miasta):** kafelki W1 (z podziałem na moduły), W2, W3, W4 + punkty terenowe i wejścia z QR; ukrywanie wartości < 10; napis „dane przykładowe”.
- **U12 (budżet):** liczba użytkowników do kosztu na użytkownika = **2 000** (W1).
- **U14 (ryzyka):** ryzyko „nikt nie otworzy” → decyzja po 2 mies. na podstawie W1 i kanałów.
- **Slajd 8:** patrz niżej.

## 8. Treść slajdu 8 (część „efekt i pomiar”)

**Nagłówek:** Mierzymy kroki, nie ulotki
**4 liczby (cel pilotażu 2027):**
- **2 000** mężczyzn po przeglądzie
- **25%** klika „zadzwoń / umów”
- **500** przypomnień
- **20%** wraca po miesiącu

**Podpis:** Dane anonimowe. Panel Miasta: dane przykładowe.
*(+ budżet: suma i koszt na użytkownika z U12)*

**Jak to powiedzieć (ok. 15 s z 30 s slajdu):** „Nie liczymy rozdanych ulotek, tylko kroki. Celem pilotażu są 2 tysiące chłopaków po przeglądzie, co czwarty klika »zadzwoń« albo »umów«, a co piąty wraca po miesiącu. Miasto widzi to na żywo w panelu, a my nie zbieramy ani jednego wyniku zdrowotnego.”
