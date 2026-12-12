# Założenia, pytania i decyzje

Każda niejasność trafia tutaj jako pytanie. Nie zgadujemy w ciszy (`MASTER_PROMPT.md`, zasada 8).
Format odpowiedzi: **kto odpowiedział, kiedy**, odpowiedź. Decyzje podejmujemy wspólnie.

## 1. Pytania do organizatorów (U01)

| # | Pytanie | Odpowiedź | Kto / kiedy |
|---|---|---|---|
| O1 | Jakie są wagi kryteriów oceny (realność, innowacyjność, wpływ, dostępność, mierzalność, trwałość)? | | |
| O2 | Jaki przedział wieku „młodych mężczyzn”? Czy włączamy uczniów 16–18? | | |
| O3 | Format oddania materiałów: plik (PDF/PPTX/link)? Do kiedy? Gdzie? | | |
| O4 | Czy wolno pracować w niedzielę 13.12? | | |
| O5 | Jakie są zasady korzystania z AI przy tworzeniu projektu? | | |
| O6 | Czy jest limit lub orientacyjna wielkość budżetu pilotażu? | | |
| O7 | Kto zasiada w jury? | | |
| O8 | Czy na sali prezentacji będzie internet i jaki sprzęt (HDMI, klikacz)? | | |

## 2. Pytania otwarte (dawniej do mentora; rozmowa wykreślona z U06)

| # | Pytanie | Odpowiedź | Kto / kiedy |
|---|---|---|---|
| M1 | Czy Miasto może zlecić prowadzenie projektu NGO w otwartym konkursie ofert? | Nieaktualne: zespół przyjął 12.12, że właścicielem i operatorem jest Urząd Miasta Lublin | zespół, 12.12 |
| M2 | Czy gminny program profilaktyki i rozwiązywania problemów alkoholowych oraz przeciwdziałania narkomanii może finansować moduł Paliwo i terenowe PIT STOP-y? | | |
| M3 | Kto może być właścicielem aplikacji i administratorem danych (Wydział Zdrowia i Profilaktyki? jednostka miejska?)? | | |
| M4 | Czy Miasto utrzyma aplikację po pilotażu i kto aktualizuje treści oraz mapę? | | |
| M5 | Do jakich miejskich punktów możemy kierować (psychologiczne, uzależnienia, onkologia/urologia)? | | |
| M6 | Czy przed wdrożeniem wymagana jest ocena skutków dla ochrony danych (DPIA)? Kto ją robi? | | |
| M7 | Kto mógłby pełnić dyżur „porozmawiaj z człowiekiem” (NGO, poradnia, CIK)? | | |
| M8 | Czy anonimowy identyfikator w przeglądarce (do liczenia powrotów, bez konta) jest w porządku z RODO? Co musi zawierać informacja dla użytkownika? | | |
| M9 | Gminny program profilaktyki uzależnień kończy się w 2026. Kiedy powstaje nowy i czy pilotaż można w nim zapisać? | | |
| M10 | Jaka kwota to dla Wydziału „mały budżet” pilotażu? | | |
| M11 | Czy Miasto ma już działanie skierowane wprost do mężczyzn 18–30 (nie znaleźliśmy)? | | |

## 3. Założenia robocze

Obowiązują, dopóki odpowiedź z sekcji 1–2 ich nie zmieni.

| # | Założenie | Skąd | Status |
|---|---|---|---|
| Z1 | Wagi kryteriów są równe (ok. 1/6 każde) | `MASTER_PROMPT.md` 10 | `[ZAŁOŻENIE]` |
| Z2 | Grupa docelowa: mężczyźni 18–30 lat w Lublinie | `MASTER_PROMPT.md` 4.2 | `[DO POTWIERDZENIA]` |
| Z3 | Wystąpienie: 5 min + 3 min pytań jury | ustalone | potwierdzone |
| Z4 | Projekt obejmuje wszystkie 3 obszary z kartki | ustalone | potwierdzone |
| Z5 | Produkt: aplikacja webowa z asystentem AI; na pokazie asystent jest skryptowany | ustalone | potwierdzone |
| Z6 | Aplikacja nie przechowuje wyników uczestników na serwerze | `MASTER_PROMPT.md` 2.7 | potwierdzone |
| Z7 | To aplikacja webowa (nie mobilna ze sklepu), responsywna: komputer i telefon. Demo na laptopie | decyzja zespołu 12.12 | potwierdzone |
| Z8 | Dane makiety w plikach `.js` (nie `.json`), żeby działała offline po dwukliku | analiza 12.12 | potwierdzone |
| Z9 | Pitch idzie slajd po slajdzie (1→10), 4:40 + 20 s zapasu | analiza 12.12 | `[ZAŁOŻENIE]` |
| Z10 | Wskaźnik powrotów w pilotażu: po 1 i 3 mies.; po 12 mies. dopiero w 2028 | analiza 12.12 | `[ZAŁOŻENIE]` |
| Z11 | Koszt liczymy na użytkownika (min. 1 ukończony moduł), nie na przegląd | analiza 12.12 | `[ZAŁOŻENIE]` |

## 4. Decyzje

| Kiedy | Decyzja | Kto | Uzasadnienie |
|---|---|---|---|
| 12.12 | U05 (rozmowy) wycofane. Persona, cytaty i dane bez źródła są przykładowe i podpisane „przykład ilustracyjny” / „dane przykładowe”. Liczby o rzeczywistości tylko ze źródeł | zespół | brak czasu na rozmowy; uczciwiej niż udawać badanie |
| 12.12 | Kierunek zamrożony (U06): aplikacja webowa PIT STOP + Mechanik + terenowe PIT STOP-y. | bartektymochowicz-collab | porównanie niżej; makieta (U09) już na tym stoi |
| 12.12 | Właścicielem i operatorem pilotażu jest Urząd Miasta Lublin (Wydział Zdrowia i Profilaktyki); NGO tylko jako możliwi partnerzy w terenie | zespół | jeden gospodarz aplikacji, treści i danych |
| 12.12 | Nazwa projektu: PIT STOP Lublin | bartektymochowicz-collab | pasuje do „przeglądu technicznego”, używa jej makieta i dokumenty |

### Porównanie 3 kierunków (U06)

Ocena robocza asystenta AI, nie dane; zespół może ją zmienić. Skala: + słabo, ++ średnio, +++ mocno.

| Kryterium jury | A. Aplikacja + Mechanik + teren | B. Same terenowe PIT STOP-y | C. Kampania w social media |
|---|---|---|---|
| Realność | ++ | +++ | +++ |
| Innowacyjność | +++ | ++ | + |
| Wpływ na zachowanie | +++ | ++ | + |
| Dostępność | +++ | ++ | ++ |
| Mierzalność | +++ | ++ | + |
| Trwałość | ++ | + | + |

**Wybór: A.** Słabe strony A, na które musimy mieć odpowiedź: właściciel i koszt utrzymania (M3, M4), bezpieczeństwo AI (U14), dotarcie (U11).

## 5. Kontrola końcowa (U18)

Wynik polecenia (wklej tutaj):

```
git log --format='%an <%ae>' | sort | uniq -c
```

```
     41 Kamson2077 <kamilutkowski7@gmail.com>
     29 bejcior <lukasz.konieczny0808@gmail.com>
     20 Bianka Kalinowska <biankakkalinowska@gmail.com>
     19 Bartek Tymochowicz <bartek.tymochowicz@gmail.com>
     11 bianka-git <biankakkalinowska@gmail.com>
```

Stan 12.12 (sprawdzone przy przeglądzie repo): tylko 4 osoby z zespołu (Bianka występuje pod dwoma nazwami, ten sam e-mail), zero kont botów i zero `Co-Authored-By` w historii.

- [x] GitHub Pages – zespół zrezygnował, prezentację otwieramy z pliku
- [x] Prezentacja działa offline na laptopie do prezentacji (potwierdził bartektymochowicz-collab)
- [ ] `prezentacja/prezentacja.pdf` jest w repo (odświeżony 12.12 po poprawkach slajdów) – **pendrive: do zrobienia**
- [x] W historii są tylko osoby z zespołu: zero kont botów, zero `Co-Authored-By` z AI
