# omik portfolio

Portfolio Oliwii Mikołajczak (Digital Designer), przeniesione z Framera do czystego HTML, CSS i JavaScriptu.
Projekt końcowy (wersja Freestyle) kursu **Product Lab AI** od Design Practice.

## Co jest w środku

- `index.html` – strona główna: hero, 6 projektów, „How I work”, opinie współpracowników
- `about/index.html` – o mnie i doświadczenie zawodowe
- `404.html` – strona błędu
- `styles.css` – cały wygląd (kolory, typografia i siatki odwzorowane z Framera, 3 breakpointy: desktop, tablet, telefon)
- `script.js` – menu na telefonie, kopiowanie e-maila, animacje pojawiania się przy przewijaniu
- `vercel.json` – czyste adresy URL (`/about/` zamiast `/about/index.html`)

Bez frameworka i bez kroku budowania: Vercel serwuje pliki statycznie, a każdy push na `main` publikuje nową wersję.

## Jak powstało

Treści, zdjęcia i styl odczytałam z projektu we Framerze. Kod napisałam razem z AI (Claude),
a potem sprawdziłam stronę na szerokości komputera i telefonu. Zadbałam też o dostępność:
semantyczne znaczniki, alt-teksty, `aria-label` przy ikonach, widoczny focus i obsługę `prefers-reduced-motion`.

## Uruchomienie lokalnie

```bash
python3 -m http.server 4321
```

Potem otwórz http://localhost:4321.
