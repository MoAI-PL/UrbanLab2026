/* PIT STOP Lublin – miejsca pomocy i telefony kryzysowe.
   Źródła i statusy: docs/ZRODLA.md, sekcja 3 (znalezione 12.12.2026, do weryfikacji w U16).
   Plik .js (nie .json), żeby makieta działała offline po dwukliku.
   geo = [szerokość, długość] z adresu (Nominatim / OpenStreetMap, 12.12.2026); null = brak pinezki. */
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
    "geo": [51.25257, 22.56596]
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
    "geo": [51.25572, 22.57962]
  },
  {
    "id": "czp-viamed",
    "modul": ["glowa"],
    "nazwa": "Centrum Zdrowia Psychicznego VIAMED",
    "opis": "Punkt zgłoszeniowo-koordynacyjny, pomoc psychologiczna całą dobę. Bez skierowania, NFZ.",
    "adres": "ul. Szewska 4/7",
    "godziny": "całodobowo",
    "darmowe": true,
    "telefon": "690 212 312",
    "link": "https://czp.viamed.pl",
    "geo": [51.25062, 22.56516]
  },
  {
    "id": "owi",
    "modul": ["paliwo"],
    "nazwa": "Ośrodek Wczesnej Interwencji (CIK)",
    "opis": "Dla osób, którym picie zaczyna przeszkadzać, i ich bliskich. Jednostka Miasta.",
    "adres": "ul. Północna 3",
    "godziny": "zadzwoń i umów się",
    "darmowe": true,
    "telefon": "81 466 54 23",
    "link": "https://cik.lublin.eu/o-nas/poznaj-nas",
    "geo": null
  },
  {
    "id": "feniks",
    "modul": ["paliwo"],
    "nazwa": "FENIKS – rozmowa motywująca",
    "opis": "Bezpłatna rozmowa o piciu ze specjalistą. Bez zapisów. Program Miasta Lublin 2026.",
    "adres": "ul. Środkowa 13/9",
    "godziny": "zwykle śr po południu, sprawdź termin",
    "darmowe": true,
    "telefon": null,
    "link": "https://lublin.eu/mieszkancy/zdrowie/aktualnosci/bezplatna-pomoc-specjalistyczna-dla-osob-zmagajacych-sie-z-uzaleznieniem,754,1345,1.html",
    "geo": [51.24198, 22.55822]
  },
  {
    "id": "odnowa",
    "modul": ["paliwo"],
    "nazwa": "Stowarzyszenie „OdNowa”",
    "opis": "Centrum Wsparcia i Leczenia Uzależnień. Bezpłatnie, bez zapisów (program Miasta 2026).",
    "adres": "ul. Głęboka 17",
    "godziny": "zwykle śr po południu, sprawdź termin",
    "darmowe": true,
    "telefon": null,
    "link": "https://lublin.eu/mieszkancy/zdrowie/aktualnosci/bezplatna-pomoc-specjalistyczna-dla-osob-zmagajacych-sie-z-uzaleznieniem,754,1345,1.html",
    "geo": [51.24053, 22.54880]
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
    "geo": [51.20145, 22.58634]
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
    "geo": null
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
    "geo": [51.25782, 22.56762]
  },
  {
    "id": "mosznowladcy",
    "modul": ["podwozie"],
    "nazwa": "Mosznowładcy – bezpłatne USG jąder",
    "opis": "Mobilny gabinet akcji Fundacji Nie Warto, mężczyźni 18–40 lat. W Lublinie bywa kilka razy w roku – terminy na stronie akcji.",
    "adres": "mobilny gabinet, miejsce podane przy akcji",
    "godziny": "w dniach akcji",
    "darmowe": true,
    "telefon": null,
    "link": "https://mosznowladcy.pl",
    "geo": null
  }
];

window.TELEFONY = [
  { "numer": "800 70 2222", "opis": "Centrum Wsparcia dla osób w kryzysie psychicznym", "kiedy": "całą dobę, bezpłatnie" },
  { "numer": "733 588 900", "opis": "Telefon Zaufania CIK Lublin – dyżur psychologa", "kiedy": "całą dobę" },
  { "numer": "112", "opis": "Zagrożenie życia – numer alarmowy", "kiedy": "całą dobę" },
  { "numer": "116 123", "opis": "Telefon zaufania dla dorosłych w kryzysie emocjonalnym", "kiedy": "całą dobę" }
];
