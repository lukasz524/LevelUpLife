# Questownik 🛡️

Twoje życie jako gra RPG: questy dzienne, tygodniowe i miesięczne, XP, poziomy,
atrybuty postaci i album kart kolekcjonerskich.

## Jak to działa
- **Dzienne** — 3 questy, nowa lista każdego ranka, czas do północy.
- **Tygodniowe** — 5 questów, nowa lista w każdy poniedziałek.
- **Miesięczne** — 8 questów, nowa lista pierwszego dnia miesiąca.
- Questy losują się z puli **bez powtórek**, dopóki pula się nie wyczerpie.
- Raz dziennie możesz **przelosować** (🎲) jeden dzienny quest.
- Za ukończenie dostajesz **XP** → poziomy postaci. Każda kategoria rozwija
  osobny **atrybut** (Kondycja, Charyzma, Wiedza…).
- **Seria (🔥)** rośnie za każdy dzień z wyczyszczonymi wszystkimi 3 questami.
- Za kamienie milowe (poziomy, serie, liczba questów) dostajesz **karty** do albumu.

## Jak uruchomić

### Najprościej: darmowy hosting (polecane)
1. Wejdź na https://app.netlify.com/drop (lub GitHub Pages).
2. Przeciągnij cały folder `questownik` na stronę.
3. Otwórz otrzymany link na telefonie.

### Lokalnie na komputerze
W folderze aplikacji uruchom:
```
python -m http.server 8000
```
i otwórz http://localhost:8000

> Uwaga: samo otwarcie `index.html` podwójnym kliknięciem zadziała częściowo,
> ale tryb offline (service worker) wymaga serwera HTTP lub hostingu.

## Instalacja na telefonie (PWA)
- **Android / Chrome:** otwórz link → menu ⋮ → „Dodaj do ekranu głównego".
- **iPhone / Safari:** otwórz link → Udostępnij → „Do ekranu początkowego".

Po instalacji aplikacja działa offline i wygląda jak natywna.

## Twoje dane
Postęp zapisuje się w przeglądarce (localStorage) na danym urządzeniu.
W zakładce **Profil** możesz zapisać kopię danych do pliku JSON i wczytać ją
na innym urządzeniu.

## Dodawanie questów
Cała pula jest w pliku `quests.js` — format:
```js
["Treść questa.", "kategoria", XP],
```
Kategorie: `zycie, sport, relacje, praca, umysl, nauka, szalone`.
Dopisuj kolejne pozycje na końcu odpowiedniej tablicy (daily / weekly / monthly).
Po zmianie pliku na hostingu podbij wersję cache w `sw.js`
(np. `questownik-v1` → `questownik-v2`), żeby telefony pobrały nową pulę.
