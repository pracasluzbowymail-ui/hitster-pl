# Hitster PL – muzyczna gra na osi czasu

## Najprościej: jeden plik
Otwórz `index.html` w przeglądarce (Chrome, Edge, Firefox, Safari).
Potrzebny jest tylko internet – fragmenty utworów pobierane są z iTunes (za darmo, bez logowania).

## Publiczny adres URL za darmo (Netlify Drop)
1. Wejdź na https://app.netlify.com/drop
2. Przeciągnij cały folder repozytorium.
3. Po chwili dostaniesz adres typu `https://nazwa.netlify.app` – wyślij go znajomym lub otwórz na telewizorze.

Na GitHub Pages gra działa prosto z gałęzi `main` (katalog główny).

## Wersja z własnym serwerem (opcjonalnie)
Wymaga Node.js 16+: `npm start`, potem http://localhost:8080.
Serwer pośredniczy w zapytaniach do iTunes – przydaje się, gdy sieć blokuje bezpośrednie połączenia.

## Pliki
- `songs.js` – baza ok. 1030 utworów (wykonawca | tytuł | rok pierwszego wydania | kategorie) – można dopisywać własne.
- `app.js` – logika gry, `style.css` – wygląd.
- Stan gry zapisuje się automatycznie w przeglądarce (przycisk „Wznów grę”).
