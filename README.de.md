[🇬🇧 English](README.md) | [🇮🇹 Italiano](README.it.md) | [🇪🇸 Español](README.es.md) | [🇫🇷 Français](README.fr.md) | **🇩🇪 Deutsch**

# ★ Riunioni

![Riunioni: Meetings rein, Zusammenfassung-Aufgaben-Protokolle raus](docs/screenshot-riunioni-de.png)

![Riunioni-Demo: aufnehmen, Beschlüsse und Aufgaben, Protokoll, Übersicht — Schritt für Schritt](docs/demo-riunioni-de.gif)

Web-App für **Transkription und Index von Meetings**: nimm auf oder importiere Audio, diktiere das Protokoll, erhalte Auto-Zusammenfassung, Aufgaben, Schlüsselwörter, formatiertes Protokoll (SRT/VTT/Markdown), Volltextsuche und Statistik. Alles bleibt auf deinem Gerät. Läuft auf **Mac, PC, iOS und Android**. ★ BoduareLabs ©.

## Funktionen

- 🎙 Meetings: Audio importieren (erneut verknüpfen), Live-Aufnahme, Diktat oder Text
- ✨ Auto-Zusammenfassung, Aufgaben (Heuristik), Schlüsselwörter aus jedem Transkript
- 📄 Export per Klick: SRT, VTT, formatiertes Protokoll in Markdown
- 📄 Volltextsuche in Titeln, Teilnehmern und Texten
- 📊 Übersicht: Anzahlen, Minuten, Diagramm pro Monat, Top-Teilnehmer
- 🌐 5 UI-Sprachen, null Abhängigkeiten, installierbar, 100% offline

## Schnellstart

```bash
git clone https://github.com/xil686344-cpu/BoduareLabs-NEW-Riunioni.git
cd BoduareLabs-NEW-Riunioni
```

1. Öffne `index.html` (oder `python3 server.py`), erlaube das Mikro.
2. Meeting hinzufügen (+ Neu): Teilnehmer, Audio, diktieren oder einfügen, speichern.
3. Meeting öffnen für Zusammenfassung, Aufgaben, Protokoll-Export.

## Datenschutz

Alles bleibt auf deinem Gerät (localStorage). Das Diktat nutzt die Browser-Stimme, wo verfügbar. Interne Docs sind auf Italienisch.

## Monterey auf Mac Pro 2013 (Trashcan): TIPPS und WORKAROUNDS

Gedacht für diesen Mac: **Mac Pro 2013 (MacPro6,1, Trashcan) — 6-Kern-Xeon, 64 GB RAM, doppelte AMD FirePro D500 — mit macOS Monterey (12.x)**, dem letzten offiziellen macOS für dieses Gerät. Catalina wird weiterhin unterstützt: unten zusätzliche Hinweise für Monterey.

- **Browser**: Auf Monterey aktuelles Chrome oder Firefox (Safari 16 reicht für Basics; Mikro und Diktat laufen auf Chrome am besten). Alles läuft lokal: `index.html` öffnen oder `python3 server.py 808X`, dann http://localhost:808X.
- **Mikrofon**: Im Browser in Systemeinstellungen → Datenschutz & Sicherheit erlauben; Diktat nutzt die Browser-Stimme.
- **Installierbar und offline**: Auf iPhone/Android Teilen → Zum Home-Bildschirm; auf Mac/PC als Offline-Seite. Kein Konto, keine Cloud.
- **WORKAROUND Ports**: Falls der Port belegt ist, ändern (`python3 server.py 8085`) oder die andere App schließen — der Trashcan Pack nutzt 8081–8098.

## Lizenz

**MIT © 2026 BoduareLabs** — Volltext in [`LICENSE`](LICENSE).









<p align="center">BoduareLabs ©</p>
