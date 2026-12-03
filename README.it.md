[🇬🇧 English](README.md) | **🇮🇹 Italiano** | [🇪🇸 Español](README.es.md) | [🇫🇷 Français](README.fr.md) | [🇩🇪 Deutsch](README.de.md)

# ★ Riunioni

![Riunioni: Riunioni dentro, riassunti-azioni-verbali fuori](docs/screenshot-riunioni-it.png)

![Demo Riunioni: registra, decisioni e azioni, verbale, cruscotto — passo passo](docs/demo-riunioni-it.gif)

Web app per **trascrizione e indicizzazione riunioni**: registra o importa audio, detta il verbale, ottieni riassunto automatico, punti d’azione, parole chiave, verbale formattato (SRT/VTT/Markdown), ricerca full-text e statistiche. Tutto resta sul tuo dispositivo. Gira su **Mac, PC, iOS e Android**. ★ BoduareLabs ©.

## Funzioni

- 🎙 Riunioni: import audio (ri-collega per riascoltare), registrazione live, dettatura browser o incolla
- ✨ Riassunto auto, punti d’azione (euristica), parole chiave da ogni trascrizione
- 📄 Export one-click: SRT, VTT, verbale formattato in Markdown
- 🔍 Ricerca full-text in titoli, partecipanti e testi
- 📊 Cruscotto: conteggi, minuti, grafico per mese, persone top
- 🌐 5 lingue UI, zero dipendenze, installabile, 100% offline

## Avvio rapido

```bash
git clone https://github.com/xil686344-cpu/BoduareLabs-NEW-Riunioni.git
cd BoduareLabs-NEW-Riunioni
```

1. Apri `index.html` (oppure `python3 server.py`), consenti il microfono.
2. Aggiungi una riunione (+ Nuova): partecipanti, audio, detta o incolla, salva.
3. Apri una riunione per riassunto, azioni, export verbale.

## Privacy

Tutto resta sul tuo dispositivo (localStorage). La dettatura usa la voce integrata del browser dove disponibile.

## Monterey su Mac Pro 2013 (Trashcan): TIPS e WORKAROUND

Pensato per questo Mac: **Mac Pro 2013 (MacPro6,1, Trashcan) — Xeon 6-core, 64 GB di RAM, doppia AMD FirePro D500 — con macOS Monterey (12.x)**, l'ultimo macOS ufficiale per questa macchina. Catalina resta supportata: sotto trovi note aggiuntive per Monterey.

- **Browser**: su Monterey usa Chrome o Firefox aggiornati (Safari 16 va bene per le funzioni base; microfono e dettatura funzionano meglio su Chrome). Tutto gira in locale: apri `index.html` oppure `python3 server.py 808X` e vai su http://localhost:808X.
- **Microfono**: concedilo al browser in Impostazioni di Sistema → Privacy e Sicurezza; la dettatura usa la voce integrata del browser.
- **Installabile e offline**: su iPhone/Android Condividi → Aggiungi a Home; su Mac/PC funziona come pagina offline. Nessun account, nessun cloud.
- **WORKAROUND porte**: se la porta è occupata cambiala (`python3 server.py 8085`) o chiudi l'altra app — il Trashcan Pack usa 8081–8098.

## Licenza

**MIT © 2026 BoduareLabs** — testo completo in [`LICENSE`](LICENSE).









<p align="center">BoduareLabs ©</p>
