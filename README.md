# boatsync.cloud

Webseite der App-Marke **boatsync** von Yachttechnik Pinck.

Statisches HTML/CSS/JS ohne Build-Schritt. Schriften (Host Grotesk, Barlow Semi Condensed, SIL OFL) liegen lokal unter `assets/fonts`, es gibt keine Cookies und keine externen Anfragen.

## Seiten

Englisch liegt unter `/`, Deutsch unter `/de/`.

- `/`, `/de/`: Startseite
- `/battery/`, `/de/battery/`: Battery Monitor
- `/boatsync/`, `/de/boatsync/`: BoatSync
- `/support/` (DE, Support-URL im App Store), `/en/support/`
- `/kontakt/`, `/impressum/`, `/datenschutz/` und `/en/contact/`, `/en/imprint/`, `/en/privacy/`
- `/en/` leitet auf `/` weiter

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
