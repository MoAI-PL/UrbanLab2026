# Zrzuty ekranu makiety (zapas na demo)

Gdyby demo na żywo nie ruszyło, pokazać te zrzuty w kolejności numerów (scenariusz ze slajdu 6: przegląd, Paliwo, żółta kontrolka, Mechanik, mapa, przypomnienie).
Zrobione z `makieta/` (1440×900), dane przykładowe. Po zmianach w makiecie trzeba je odświeżyć.


## Wideo na slajd 6

`mechanik.webm` (13 s, 1280×800, bez dźwięku): ekran wyniku Paliwo → „Zapytaj Mechanika, co dalej” → odpowiedź pisana na żywo → „Pokaż na mapie” (FENIKS). Gra samo po wejściu na slajd 6 i zapętla się. W PDF zamiast wideo widać zrzut `05-mechanik-rozmowa.png`.

Zrzuty i wideo odświeżone 12.12 po unslopie i poprawkach z przeglądu (Playwright + Edge, 1440×900 i 1280×800).

## Wideo na slajd 5: pomoc wokół Kuby

`mapa-kuba.webm` (ok. 10 s, 1280×800, bez dźwięku): Kuba (pomarańczowa kropka „K”, przykładowo Czuby) na mapie Lublina, mapa się oddala, a licznik pokazuje, ile przychodni, poradni i szpitali jest w rosnącym promieniu (na końcu 62 w promieniu 3,5 km) oraz ile z nich to miejsca z mapy PIT STOP. Nagranie powstało z mapy aplikacji w specjalnym trybie, który potem usunęliśmy z demo (12.12) – w aplikacji go nie ma. Przychodnie: OpenStreetMap (`narzedzia/przychodnie.js`, generator `narzedzia/przychodnie_osm.py`). W PDF zamiast wideo widać ostatnią klatkę `09-mapa-kuba.png`. Ikona Kuby („K”) jest duża na zbliżeniu i płynnie maleje razem z oddalaniem mapy (nagranie poprawione 12.12).
