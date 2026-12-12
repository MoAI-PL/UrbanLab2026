/* PIT STOP Lublin – miejsca pomocy i telefony kryzysowe.
   Źródła i statusy: docs/ZRODLA.md, sekcja 3 (znalezione 12.12.2026, do weryfikacji w U16).
   Plik .js (nie .json), żeby makieta działała offline po dwukliku.
   pin = [x%, y%] na schematycznej mapie Lublina (nie GPS); null = brak pinezki. */
window.MIEJSCA = [
  {
    "id": "cik",
    "modul": ["glowa", "paliwo"],
    "nazwa": "Centrum Interwencji Kryzysowej",
    "opis": "Rozmowa z psychologiem, pierwsza wizyta bez skierowania. Jednostka Miasta Lublin.",
    "adres": "ul. Probostwo 6a",
    "godziny": "pn–pt 7:00–19:00, sob 7:00–15:00",
    "darmowe": true,
    "telefon": "81 466 55 46",
    "link": "https://cik.lublin.eu/o-nas/poznaj-nas",
    "pin": [73, 28]
  },
  {
    "id": "czp-excordis",
    "modul": ["glowa"],
    "nazwa": "Centrum Zdrowia Psychicznego „EX Cordis”",
    "opis": "Punkt zgłoszeniowo-koordynacyjny: bez skierowania i bez zapisów, w ramach NFZ.",
    "adres": "ul. Lwowska 12",
    "godziny": "zapytaj telefonicznie",
    "darmowe": true,
    "telefon": "783 703 500",
    "link": "https://lublin.eu/mieszkancy/zdrowie/aktualnosci/ogolnopolski-dzien-walki-z-depresja,735,1345,1.html",
    "pin": [66, 41]
  },
  {
    "id": "czp-viamed",
    "modul": ["glowa"],
    "nazwa": "Centrum Zdrowia Psychicznego VIAMED",
    "opis": "Punkt zgłoszeniowo-koordynacyjny, pomoc psychologiczna całą dobę. Bez skierowania, NFZ.",
    "adres": "ul. Szewska 4/7",
    "godziny": "całodobowo",
    "darmowe": true,
    "telefon": "81 506 58 58",
    "link": "https://czp.viamed.pl",
    "pin": [53, 49]
  },
  {
    "id": "owi",
    "modul": ["paliwo"],
    "nazwa": "Ośrodek Wczesnej Interwencji (CIK)",
    "opis": "Dla osób, którym picie zaczyna przeszkadzać, i ich bliskich. Jednostka Miasta.",
    "adres": "adres podają przy zapisie",
    "godziny": "zadzwoń i umów się",
    "darmowe": true,
    "telefon": "81 466 54 23",
    "link": "https://cik.lublin.eu/o-nas/poznaj-nas",
    "pin": null
  },
  {
    "id": "feniks",
    "modul": ["paliwo"],
    "nazwa": "FENIKS – rozmowa motywująca",
    "opis": "Bezpłatna rozmowa o piciu ze specjalistą. Bez zapisów. Program Miasta Lublin 2026.",
    "adres": "ul. Środkowa 13/9",
    "godziny": "śr 17:00–19:00",
    "darmowe": true,
    "telefon": null,
    "link": "https://lublin.eu/mieszkancy/zdrowie/aktualnosci/bezplatna-pomoc-specjalistyczna-dla-osob-zmagajacych-sie-z-uzaleznieniem,754,1345,1.html",
    "pin": [77, 57]
  },
  {
    "id": "odnowa",
    "modul": ["paliwo"],
    "nazwa": "Stowarzyszenie „OdNowa”",
    "opis": "Centrum Wsparcia i Leczenia Uzależnień. Bezpłatnie, bez zapisów (program Miasta 2026).",
    "adres": "ul. Głęboka 17",
    "godziny": "śr 17:00–19:00",
    "darmowe": true,
    "telefon": null,
    "link": "https://lublin.eu/mieszkancy/zdrowie/aktualnosci/bezplatna-pomoc-specjalistyczna-dla-osob-zmagajacych-sie-z-uzaleznieniem,754,1345,1.html",
    "pin": [34, 61]
  },
  {
    "id": "abramowicka",
    "modul": ["paliwo"],
    "nazwa": "Poradnia Terapii Uzależnień",
    "opis": "Szpital Neuropsychiatryczny: psychiatra, terapia indywidualna i grupowa. NFZ.",
    "adres": "ul. Abramowicka 4b",
    "godziny": "pn–pt 8:00–20:00",
    "darmowe": true,
    "telefon": "81 728 63 73",
    "link": "https://www.snzoz.lublin.pl/index.php?s=2&l=10",
    "pin": [58, 87]
  },
  {
    "id": "poz",
    "modul": ["podwozie", "glowa", "paliwo"],
    "nazwa": "Twój lekarz rodzinny (POZ)",
    "opis": "Pierwszy krok przy objawach z Podwozia. Zbada, w razie potrzeby zleci USG i skieruje dalej. NFZ.",
    "adres": "przychodnia, w której masz deklarację",
    "godziny": "pn–pt 8:00–18:00",
    "darmowe": true,
    "telefon": null,
    "link": "https://pacjent.gov.pl",
    "pin": null
  },
  {
    "id": "cozl",
    "modul": ["podwozie"],
    "nazwa": "Centrum Onkologii – Poradnia Urologiczna",
    "opis": "Specjalistyczna diagnostyka. Zwykle po skierowaniu od lekarza rodzinnego.",
    "adres": "ul. dr. K. Jaczewskiego 7",
    "godziny": "rejestracja w dni robocze",
    "darmowe": true,
    "telefon": "81 454 15 00",
    "link": "https://cozl.eu/pacjent/kontakt",
    "pin": [40, 34]
  }
];

window.TELEFONY = [
  { "numer": "800 70 2222", "opis": "Centrum Wsparcia dla osób w kryzysie psychicznym", "kiedy": "całą dobę, bezpłatnie" },
  { "numer": "733 588 900", "opis": "Telefon Zaufania CIK Lublin – dyżur psychologa", "kiedy": "całą dobę" },
  { "numer": "112", "opis": "Zagrożenie życia – numer alarmowy", "kiedy": "całą dobę" },
  { "numer": "116 123", "opis": "Telefon zaufania dla dorosłych w kryzysie emocjonalnym", "kiedy": "godziny: do sprawdzenia" }
];
