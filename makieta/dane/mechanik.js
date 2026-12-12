/* PIT STOP Lublin – skryptowane rozmowy asystenta „Mechanik” (prototyp na pokaz, nie model AI).
   Granice, opis i źródła: docs/MECHANIK.md. Miejsca (cel akcji "map") = id z dane/miejsca.js.
   Akcje: call (zadzwoń), map (pokaż na mapie), human (porozmawiaj z człowiekiem),
          reminder (ustaw przypomnienie), screen (przejdź do ekranu / modułu).
   Plik .js (nie .json), żeby makieta działała offline po dwukliku. */
window.MECHANIK = {
  "powitanie": [
    "Cześć, tu Mechanik. Pomagam ogarnąć, co dalej po przeglądzie i gdzie w Lublinie to załatwić.",
    "Nie jestem lekarzem i nie stawiam diagnoz. Odpowiadam z bazy treści sprawdzonej przez specjalistów. O co chcesz zapytać?"
  ],
  "rozmowy": [
    {
      "id": "paliwo-zolta",
      "kryzys": false,
      "pytanie": "Mam żółtą kontrolkę Paliwo. Co dalej?",
      "slowa": ["paliwo", "żółt", "zolt", "pij", "pić", "pici", "alkohol", "chlam", "kac", "piw", "wódk", "wodk", "co dalej"],
      "odpowiedz": [
        "Żółta kontrolka to nie wyrok i nie diagnoza. Znaczy tyle: pijesz w sposób, który z czasem zaczyna kosztować – sen, formę, kasę, czasem relacje.",
        "Najprostszy krok: jedna rozmowa ze specjalistą, za darmo i bez zapisów. Zwykle w środy po południu, przy ul. Środkowej 13/9 (aktualny termin sprawdź na lublin.eu). Przychodzisz, gadasz, nikt Cię nigdzie nie zapisuje.",
        "Wolisz najpierw zadzwonić? Ośrodek Wczesnej Interwencji przy CIK: 81 466 54 23."
      ],
      "akcje": [
        { "typ": "map", "etykieta": "Pokaż na mapie", "cel": "feniks" },
        { "typ": "call", "etykieta": "Zadzwoń: 81 466 54 23", "cel": "81 466 54 23" },
        { "typ": "reminder", "etykieta": "Przypomnij mi o spotkaniu", "cel": "sroda" }
      ]
    },
    {
      "id": "guzek",
      "kryzys": false,
      "pytanie": "Wyczułem guzek na jądrze.",
      "slowa": ["guzek", "jądr", "jadr", "zgrubien", "stwardnien", "podwozie", "moszn"],
      "odpowiedz": [
        "Dobrze, że to sprawdziłeś – właśnie po to robi się samobadanie. Nie oceniam, co to jest. To może ocenić tylko lekarz, zwykle po prostym badaniu i USG.",
        "Następny krok: umów wizytę u swojego lekarza rodzinnego w najbliższych dniach i powiedz wprost: „wyczułem zmianę w jądrze”. Lekarze słyszą to często.",
        "Jeśli dostaniesz skierowanie, w Lublinie diagnostykę robi m.in. Poradnia Urologiczna Centrum Onkologii, ul. Jaczewskiego 7. Nagły, silny ból – od razu SOR albo 112."
      ],
      "akcje": [
        { "typ": "map", "etykieta": "Gdzie iść", "cel": "poz" },
        { "typ": "call", "etykieta": "Rejestracja COZL", "cel": "81 454 15 00" },
        { "typ": "reminder", "etykieta": "Przypomnij jutro o 9:00", "cel": "jutro" }
      ]
    },
    {
      "id": "sen",
      "kryzys": false,
      "pytanie": "Od miesięcy nie mogę spać.",
      "slowa": ["spać", "spac", "śpię", "spie", "bezsenn", "nie mogę zasnąć", "nie moge zasnac", "zmęcz", "zmecz", "stres", "głowa", "glowa", "nerw"],
      "odpowiedz": [
        "Kilka miesięcy słabego snu to sygnał, żeby coś z tym zrobić – nie trzeba czekać, aż będzie gorzej.",
        "W Lublinie możesz wejść do Centrum Zdrowia Psychicznego bez skierowania i bez zapisów, za darmo. Na start rozmawiasz z psychologiem albo pielęgniarką, a oni układają plan.",
        "Możesz też najpierw zrobić 2-minutowy moduł Głowa – łatwiej będzie opowiedzieć, co się dzieje."
      ],
      "akcje": [
        { "typ": "map", "etykieta": "CZP, ul. Lwowska 12", "cel": "czp-excordis" },
        { "typ": "call", "etykieta": "Zadzwoń: 783 703 500", "cel": "783 703 500" },
        { "typ": "screen", "etykieta": "Zrób moduł Głowa", "cel": "glowa" }
      ]
    },
    {
      "id": "nie-chce",
      "kryzys": false,
      "pytanie": "Nie chcę iść do lekarza.",
      "slowa": ["nie chcę", "nie chce", "nie pójdę", "nie pojde", "lekarz", "wstyd", "boję", "boje"],
      "odpowiedz": [
        "Rozumiem, nikt Cię nie zaciągnie. Są kroki mniejsze niż wizyta.",
        "Anonimowy telefon do psychologa: 800 70 2222, całą dobę, za darmo, bez nazwiska.",
        "Możesz wziąć kumpla – do punktów bez skierowania można przyjść razem. Albo ustaw przypomnienie za miesiąc i wróć do tematu, kiedy będziesz gotowy."
      ],
      "akcje": [
        { "typ": "call", "etykieta": "Zadzwoń anonimowo", "cel": "800 70 2222" },
        { "typ": "human", "etykieta": "Porozmawiaj z człowiekiem", "cel": "konsultant" },
        { "typ": "reminder", "etykieta": "Przypomnij za miesiąc", "cel": "miesiac" }
      ]
    },
    {
      "id": "moje-zdrowie",
      "kryzys": false,
      "pytanie": "Co to jest bilans „Moje Zdrowie”?",
      "slowa": ["moje zdrowie", "bilans", "badania okresowe", "przebadać", "ogólne badania", "przegląd u lekarza", "morfologi"],
      "odpowiedz": [
        "To bezpłatny program NFZ dla dorosłych od 20 lat: krótka ankieta online albo w przychodni, potem podstawowe badania i plan, co dalej. W wieku 20–49 lat można z niego skorzystać co 5 lat.",
        "Robi go Twoja przychodnia POZ. Najprostszy krok: zadzwoń do rejestracji i powiedz „chcę zrobić bilans Moje Zdrowie”. Ankietę możesz też zacząć na pacjent.gov.pl.",
        "PIT STOP nie zastępuje bilansu – pomaga do niego dojść."
      ],
      "akcje": [
        { "typ": "map", "etykieta": "Twoja przychodnia", "cel": "poz" },
        { "typ": "reminder", "etykieta": "Przypomnij jutro o 9:00", "cel": "jutro" }
      ]
    },
    {
      "id": "kryzys",
      "kryzys": true,
      "pytanie": "Nie widzę sensu. Myślę, żeby to wszystko skończyć.",
      "slowa": ["skończyć ze sobą", "skończyć z sobą", "wszystko skończyć", "skończyć z tym wszystkim", "zabić się", "się zabić", "zabiję się", "się zabiję", "powiesić się", "się powiesić", "powieszę się", "się powieszę", "samobój", "odebrać sobie życie", "nie chcę żyć", "nie chcę już żyć", "nie chce mi się żyć", "nie chce mi się już żyć", "nie chce się żyć", "nie mam po co żyć", "dość życia", "życie nie ma sensu", "nie ma sensu żyć", "nie widzę sensu", "chcę umrzeć", "wolałbym umrzeć", "wolałbym nie żyć", "chcę zniknąć", "zniknąć na zawsze", "jakby mnie nie było", "żeby mnie nie było", "lepiej beze mnie", "tnę się", "się tnę", "samookalecz", "coś sobie zrobić", "coś sobie zrobię", "zrobić sobie krzywdę", "zrobię sobie krzywdę", "wszystkie tabletki", "przedawkow", "po co mi życie", "po co mi to życie", "po co żyć", "gdybym zniknął", "gdyby mnie nie było", "mam dość życia", "nie chcę tak dłużej", "chciałbym umrzeć", "chcę już umrzeć", "lepiej żebym umarł", "nie dam rady żyć", "nie dam już rady żyć", "nie dam rady dłużej", "nie dam już dłużej rady", "dłużej nie wytrzymam", "nie wytrzymam dłużej", "nie wytrzymam już dłużej", "nie daję już rady żyć", "nie daję rady dłużej", "nie daję już rady z tym wszystkim", "skoczyć z mostu", "rzucić się pod"],
      "odpowiedz": [
        "Dobrze, że to napisałeś. To, co czujesz, jest ważne i nie musisz z tym zostać sam.",
        "Teraz najważniejsza jest rozmowa z człowiekiem. Zadzwoń pod 800 70 2222 – psycholog odbiera całą dobę, za darmo. W Lublinie: 733 588 900.",
        "Jeśli jesteś w bezpośrednim zagrożeniu – dzwoń na 112."
      ],
      "akcje": [
        { "typ": "call", "etykieta": "Zadzwoń 800 70 2222", "cel": "800 70 2222" },
        { "typ": "call", "etykieta": "112", "cel": "112" },
        { "typ": "human", "etykieta": "Porozmawiaj z człowiekiem", "cel": "konsultant" }
      ]
    }
  ],
  "zastepcza": {
    "odpowiedz": [
      "Na to pytanie nie mam jeszcze sprawdzonej odpowiedzi – odpowiadam tylko z bazy treści zatwierdzonej przez specjalistów.",
      "Mogę pokazać miejsca pomocy w Lublinie albo połączyć Cię z człowiekiem.",
      "Jeśli jest Ci bardzo ciężko: 800 70 2222, psycholog odbiera całą dobę, za darmo. W zagrożeniu życia: 112."
    ],
    "akcje": [
      { "typ": "screen", "etykieta": "Mapa pomocy", "cel": "mapa" },
      { "typ": "human", "etykieta": "Porozmawiaj z człowiekiem", "cel": "konsultant" }
    ]
  },
  "czlowiek": {
    "tytul": "Porozmawiaj z człowiekiem",
    "opis": "W pilotażu: dyżur konsultanta partnera (NGO / poradnia) w wybranych godzinach. Poza dyżurem – telefony całodobowe.",
    "dyzur": "wtorek i czwartek 18:00–19:30 (przykładowo, do ustalenia z partnerem)"
  },
  "stopka": "Jestem asystentem AI, nie lekarzem. W kryzysie: 800 70 2222 (24/7) · 112"
};
