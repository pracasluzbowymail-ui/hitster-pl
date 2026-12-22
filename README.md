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
3. Każdy wybiera na telefonie swojego gracza. Muzyka gra na urządzeniu gospodarza. W ustawieniach można wybrać, czy fragment gra też na wszystkich telefonach, czy tylko na telefonie gracza, który ma turę. Można też ustawić, czy miejsce wybrane przez gracza z tury jest widoczne dla innych od razu po zatwierdzeniu, czy dopiero po odkryciu karty. Na telefonach gracze układają karty, wpisują odpowiedzi, wciskają HITSTER i kupują karty.
4. Gracz bez telefonu może grać na ekranie gospodarza.

Ruchy graczy przesyła darmowy publiczny serwer wiadomości (MQTT po WebSocket: EMQX, a jeśli nie działa – HiveMQ lub Mosquitto). Telefony mogą być w dowolnej sieci, Wi-Fi albo dane komórkowe, i nie trzeba zakładać kont. Telefon nie dostaje tytułu, wykonawcy ani roku przed odkryciem karty. Po odświeżeniu strony gracz wraca do pokoju sam. Gospodarz klika „Wznów grę”, a pokój zachowuje ten sam kod.

## Edytor bazy utworów

Na stronie startowej kliknij „Edytuj bazę”. Możesz wyszukać utwór, poprawić rok, tytuł, wykonawcę i kategorie, dodać własne utwory albo usunąć utwór z gry. Po odkryciu karty jest też link „zły rok? popraw”.

Zmiany są zapisane w przeglądarce urządzenia, które prowadzi grę. Można je pobrać jako plik i wczytać na innym urządzeniu. Żeby zmiany miał każdy, pobierz całą bazę („Pobierz całą bazę (songs.js)”) i podmień plik `songs.js` w repozytorium na GitHubie: Add file → Upload files.

## Wersja z własnym serwerem (opcjonalnie)
Wymaga Node.js 16+: `npm start`, potem http://localhost:8080.
Serwer pośredniczy w zapytaniach do iTunes – przydaje się, gdy sieć blokuje bezpośrednie połączenia.

## Pliki
- `songs.js` – baza ok. 1120 utworów (wykonawca | tytuł | rok pierwszego wydania | kategorie) – można dopisywać własne.
- `vendor/` – generator kodów QR.
- `app.js` – logika gry, `style.css` – wygląd.
- Stan gry zapisuje się automatycznie w przeglądarce (przycisk „Wznów grę”).
