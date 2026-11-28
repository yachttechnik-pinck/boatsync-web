# boatsync.cloud

Webseite der App-Marke **boatsync** von Yachttechnik Pinck.

Statisches HTML/CSS/JS ohne Build-Schritt. Schriften (Inter, Barlow Semi Condensed, SIL OFL) liegen lokal unter `assets/fonts`, es gibt keine Cookies und keine externen Anfragen.

## Seiten

- `index.html` – Startseite (Apps, BoatSync, Bordbatterie, FAQ, Kontakt)
- `impressum/` – Impressum und Haftungshinweis
- `datenschutz/` – Datenschutzerklärung
- `support/` – Support (auch Support-URL im App Store)

## Lokal ansehen

```bash
python3 -m http.server 8790
```

## Veröffentlichen

Den Inhalt dieses Ordners (ohne `.git` und `README.md`) per SFTP in das Hauptverzeichnis von boatsync.cloud bei STRATO laden. Nach Änderungen an `assets/site.css` oder `assets/site.js` die Versionsnummer `?v=` in den HTML-Dateien erhöhen.
