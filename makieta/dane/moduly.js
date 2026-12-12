/* PIT STOP Lublin – treści modułów przeglądu.
   Opis, narzędzia i źródła: docs/MODULY.md. Brzmienie pytań robocze – przed wdrożeniem
   podmieniamy na oficjalne polskie wersje narzędzi [DO SPRAWDZENIA].
   Plik .js (nie .json), żeby makieta działała offline po dwukliku. */
window.MODULY = {
  "glowa": {
    "nazwa": "Głowa",
    "podtytul": "zdrowie psychiczne",
    "czas": "2 min",
    "typ": "test",
    "narzedzie": "PHQ-4 – krótki, bezpłatny test przesiewowy nastroju i lęku",
    "wstep": "Jak często w ostatnich 2 tygodniach dokuczało Ci…",
    "odpowiedzi": ["Wcale", "Kilka dni", "Więcej niż połowę dni", "Prawie codziennie"],
    "pytania": [
      { "tekst": "Nerwowość, niepokój albo bycie „na krawędzi”" },
      { "tekst": "Nie możesz przestać się martwić" },
      { "tekst": "Mała chęć albo brak przyjemności z robienia rzeczy" },
      { "tekst": "Przygnębienie, smutek albo poczucie beznadziei" }
    ],
    "progi": [
      { "do": 2, "kolor": "zielony", "tytul": "Silnik chodzi równo", "opis": "Nic nie wskazuje, żeby głowa potrzebowała teraz serwisu. Wróć na przegląd za rok – albo wcześniej, jeśli coś się zmieni." },
      { "do": 5, "kolor": "zolty", "tytul": "Coś stuka", "opis": "Ostatnio jest Ci ciężej niż zwykle. Warto pogadać z kimś, zanim się rozkręci – w Lublinie da się to zrobić bez skierowania i za darmo." },
      { "do": 12, "kolor": "czerwony", "tytul": "Ta kontrolka świeci mocno", "opis": "Nie zostawaj z tym sam. Porozmawiaj z kimś jeszcze dziś – telefon działa całą dobę.", "kryzys": true }
    ]
  },
  "paliwo": {
    "nazwa": "Paliwo",
    "podtytul": "alkohol i używki",
    "czas": "2 min",
    "typ": "test",
    "narzedzie": "AUDIT-C – 3 pytania testu WHO o picie alkoholu",
    "wstep": "Liczymy w porcjach. 1 porcja = małe piwo (250 ml), lampka wina (100 ml) albo kieliszek wódki (30 ml).",
    "pytania": [
      { "tekst": "Jak często pijesz alkohol?", "odpowiedzi": ["Nigdy", "Raz w miesiącu lub rzadziej", "2–4 razy w miesiącu", "2–3 razy w tygodniu", "4 razy w tygodniu lub częściej"] },
      { "tekst": "Ile porcji wypijasz w typowy dzień, kiedy pijesz?", "odpowiedzi": ["1–2", "3–4", "5–6", "7–9", "10 lub więcej"] },
      { "tekst": "Jak często wypijasz 6 lub więcej porcji za jednym razem?", "odpowiedzi": ["Nigdy", "Rzadziej niż raz w miesiącu", "Raz w miesiącu", "Raz w tygodniu", "Codziennie lub prawie codziennie"] },
      { "tekst": "Czy w ostatnim miesiącu brałeś coś jeszcze?", "odpowiedzi": ["Nie", "Marihuana", "Inne substancje", "Wolę nie mówić"], "bezPunktow": true }
    ],
    "progi": [
      { "do": 3, "kolor": "zielony", "tytul": "Bak w normie", "opis": "Twoje picie mieści się w niskim ryzyku. Wróć na przegląd za rok." },
      { "do": 7, "kolor": "zolty", "tytul": "Spalanie powyżej normy", "opis": "Pijesz w sposób, który z czasem zaczyna kosztować: sen, formę, kasę, czasem relacje. To dobry moment na jedną rozmowę – bez zapisów i za darmo." },
      { "do": 12, "kolor": "czerwony", "tytul": "Silnik na rezerwie", "opis": "Picie zajmuje dużo miejsca w Twoim tygodniu. Warto pogadać ze specjalistą – w Lublinie są poradnie, które robią to bezpłatnie." }
    ]
  },
  "podwozie": {
    "nazwa": "Podwozie",
    "podtytul": "samobadanie i nowotwory",
    "czas": "3 min",
    "typ": "instrukcja",
    "narzedzie": "Instrukcja samobadania jąder – raz w miesiącu",
    "wstep": "Rak jądra to najczęstszy nowotwór u mężczyzn 20–44 lat. Wcześnie wykryty jest dobrze uleczalny – dlatego robi się samobadanie.",
    "kroki": [
      { "tytul": "Po ciepłym prysznicu", "opis": "Skóra moszny jest wtedy rozluźniona i łatwiej coś wyczuć." },
      { "tytul": "Każde jądro osobno", "opis": "Delikatnie roluj je między kciukiem a palcami obu rąk. Bez siły." },
      { "tytul": "Szukaj zmian", "opis": "Guzek, twarde miejsce, zmiana wielkości albo kształtu – nawet jeśli nie boli." },
      { "tytul": "Z tyłu jest najądrze", "opis": "Miękki „sznurek” z tyłu jądra to normalna część ciała, nie guzek." }
    ],
    "objawy": [
      "guzek albo stwardnienie w jądrze, nawet niebolesne",
      "powiększenie jądra albo wyraźna zmiana kształtu",
      "uczucie ciężaru w mosznie, tępy ból w podbrzuszu lub pachwinie"
    ],
    "pilne": "Nagły, silny ból jądra – od razu SOR albo 112.",
    "wyniki": {
      "ok": { "kolor": "zielony", "tytul": "Podwozie sprawdzone", "opis": "Samobadanie zrobione, nic nowego. Kolejny przegląd za miesiąc – ustaw przypomnienie." },
      "niepokoi": { "kolor": "zolty", "tytul": "Pokaż to lekarzowi", "opis": "Dobrze, że sprawdziłeś. Nie oceniamy, co to jest – to zrobi lekarz, zwykle po prostym badaniu i USG. Umów się do lekarza rodzinnego w najbliższych dniach." }
    }
  }
};
