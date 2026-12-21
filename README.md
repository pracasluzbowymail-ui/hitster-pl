# Hitster PL – muzyczna gra na osi czasu

## Najprościej: jeden plik
Otwórz `index.html` w przeglądarce (Chrome, Edge, Firefox, Safari).
Potrzebny jest tylko internet – fragmenty utworów pobierane są z iTunes (za darmo, bez logowania).

## Publiczny adres URL za darmo (Netlify Drop)
1. Wejdź na https://app.netlify.com/drop
2. Przeciągnij cały folder repozytorium.
3. Po chwili dostaniesz adres typu `https://nazwa.netlify.app` – wyślij go znajomym lub otwórz na telewizorze.

Na GitHub Pages gra działa prosto z gałęzi `main` (katalog główny).

## Każdy gra na swoim telefonie

1. Na urządzeniu podłączonym do głośnika lub telewizora wybierz w ustawieniach „Każdy na swoim telefonie” i rozpocznij grę.
2. Pojawi się kod pokoju (4 znaki) i kod QR. Gracze skanują QR albo otwierają grę i wpisują kod w polu „Dołącz do gry”.
3. Każdy wybiera na telefonie swojego gracza. Muzyka gra tylko na urządzeniu gospodarza. Na telefonach gracze układają karty, wpisują odpowiedzi, wciskają HITSTER i kupują karty.
4. Gracz bez telefonu może grać na ekranie gospodarza.

Telefony łączą się bezpośrednio (WebRTC, biblioteka PeerJS). Darmowy serwer PeerJS służy tylko do odnalezienia się urządzeń. Nie trzeba zakładać kont. W niektórych sieciach komórkowych i firmowych połączenie może się nie udać, a na wspólnym Wi-Fi zwykle działa. Po odświeżeniu strony gracz wraca do pokoju automatycznie. Gospodarz klika „Wznów grę”, wtedy pokój ma ten sam kod.

## Wersja z własnym serwerem (opcjonalnie)
Wymaga Node.js 16+: `npm start`, potem http://localhost:8080.
Serwer pośredniczy w zapytaniach do iTunes – przydaje się, gdy sieć blokuje bezpośrednie połączenia.

## Pliki
- `songs.js` – baza ok. 1030 utworów (wykonawca | tytuł | rok pierwszego wydania | kategorie) – można dopisywać własne.
- `vendor/` – biblioteki PeerJS (połączenie telefonów) i generator kodów QR.
- `app.js` – logika gry, `style.css` – wygląd.
- Stan gry zapisuje się automatycznie w przeglądarce (przycisk „Wznów grę”).
