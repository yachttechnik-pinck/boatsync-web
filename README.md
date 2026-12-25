# boatsync.cloud

Webseite der App-Marke **boatsync** von Yachttechnik Pinck.

Statisches HTML/CSS/JS ohne Build-Schritt. Schriften (Inter, Barlow Semi Condensed, SIL OFL) liegen lokal unter `assets/fonts`, es gibt keine Cookies und keine externen Anfragen.

## Seiten

- `index.html` – Startseite (Apps, BoatSync, Battery Monitor, FAQ, Kontakt)
- `impressum/` – Impressum und Haftungshinweis
- `datenschutz/` – Datenschutzerklärung
- `support/` – Support (auch Support-URL im App Store)
- `en/` – englische Fassung: `en/`, `en/support/`, `en/imprint/`, `en/privacy/` (Sprachumschalter DE/EN in der Navigation, hreflang-Verweise im Kopf jeder Seite)

Inhaltliche Änderungen immer in beiden Sprachen nachziehen.

## Lokal ansehen

```bash
python3 -m http.server 8790
```

## Veröffentlichen

Gehostet über **GitHub Pages** (Branch `main`, Ordner `/`), wie yachttechnik-pinck.de und moanasailing.de. Jeder Push auf `main` geht nach etwa einer Minute online. Die Domain liegt bei STRATO, dort zeigen nur die DNS-Einträge auf GitHub:

| Name | Typ | Wert |
|---|---|---|
| `@` | A | 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153 |
| `@` | AAAA | 2606:50c0:8000::153, 2606:50c0:8001::153, 2606:50c0:8002::153, 2606:50c0:8003::153 |
| `www` | CNAME | yachttechnik-pinck.github.io |

Nach Änderungen an `assets/site.css` oder `assets/site.js` die Versionsnummer `?v=` in den HTML-Dateien erhöhen.
