[🇬🇧 English](README.md) | [🇮🇹 Italiano](README.it.md) | [🇪🇸 Español](README.es.md) | **🇫🇷 Français** | [🇩🇪 Deutsch](README.de.md)

# ★ Riunioni

![Riunioni: Réunions dedans, résumés-actions-comptes dehors](docs/screenshot-riunioni-fr.png)

![Démo Riunioni : enregistrez, décisions et actions, compte-rendu, tableau — pas à pas](docs/demo-riunioni-fr.gif)

Web app pour **transcription et index des réunions** : enregistre ou importe l’audio, dicte le compte-rendu, obtiens résumé auto, actions, mots-clés, compte-rendu formaté (SRT/VTT/Markdown), recherche plein texte et stats. Tout reste sur ton appareil. Tourne sur **Mac, PC, iOS et Android**. ★ BoduareLabs ©.

## Fonctionnalités

- 🎙 Réunions : importe l’audio (re-lie pour réécouter), enregistrement live, dictée ou colle
- ✨ Résumé auto, actions (heuristique), mots-clés de chaque transcription
- 📄 Export en un clic : SRT, VTT, compte-rendu formaté en Markdown
- 🔍 Recherche plein texte dans titres, participants et textes
- 📊 Tableau : compteurs, minutes, graphique par mois, top participants
- 🌐 5 langues UI, zéro dépendance, installable, 100% hors-ligne

## Démarrage rapide

```bash
git clone https://github.com/xil686344-cpu/BoduareLabs-NEW-Riunioni.git
cd BoduareLabs-NEW-Riunioni
```

1. Ouvre `index.html` (ou `python3 server.py`), autorise le micro.
2. Ajoute une réunion (+ Nouvelle) : participants, audio, dicte ou colle, enregistre.
3. Ouvre une réunion pour résumé, actions, export du compte-rendu.

## Confidentialité

Tout reste sur ton appareil (localStorage). La dictée utilise la voix intégrée du navigateur quand disponible. La doc interne est en italien.

## Monterey sur Mac Pro 2013 (Trashcan) : TIPS et SOLUTIONS

Pensé pour ce Mac : **Mac Pro 2013 (MacPro6,1, Trashcan) — Xeon 6 cœurs, 64 Go de RAM, double AMD FirePro D500 — sous macOS Monterey (12.x)**, le dernier macOS officiel pour cette machine. Catalina reste pris en charge : ci-dessous des notes pour Monterey.

- **Navigateur** : sur Monterey, Chrome ou Firefox à jour (Safari 16 suffit pour la base ; micro et dictée marchent mieux sur Chrome). Tout tourne en local : ouvre `index.html` ou `python3 server.py 808X`, puis http://localhost:808X.
- **Micro** : autorise-le pour le navigateur dans Réglages Système → Confidentialité et Sécurité ; la dictée utilise la voix intégrée du navigateur.
- **Installable et hors-ligne** : sur iPhone/Android Partager → Ajouter à l'accueil ; sur Mac/PC, page hors-ligne. Sans compte, sans cloud.
- **WORKAROUND ports** : si le port est pris, change-le (`python3 server.py 8085`) ou quitte l'autre app — le Trashcan Pack utilise 8081–8098.

## Licence

**MIT © 2026 BoduareLabs** — texte complet dans [`LICENSE`](LICENSE).









<p align="center">BoduareLabs ©</p>
