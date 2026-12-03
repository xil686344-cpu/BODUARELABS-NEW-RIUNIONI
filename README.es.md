[🇬🇧 English](README.md) | [🇮🇹 Italiano](README.it.md) | **🇪🇸 Español** | [🇫🇷 Français](README.fr.md) | [🇩🇪 Deutsch](README.de.md)

# ★ Riunioni

![Riunioni: Reuniones dentro, resumen-acciones-actas fuera](docs/screenshot-riunioni-es.png)

![Demo Riunioni: graba, decisiones y acciones, acta, panel — paso a paso](docs/demo-riunioni-es.gif)

Web app para **transcripción e índice de reuniones**: graba o importa audio, dicta el acta, obtén resumen automático, acciones, palabras clave, acta formateada (SRT/VTT/Markdown), búsqueda de texto y estadísticas. Todo queda en tu dispositivo. Funciona en **Mac, PC, iOS y Android**. ★ BoduareLabs ©.

## Funciones

- 🎙 Reuniones: importa audio (re-enlaza para escuchar), grabación en vivo, dictado o pega texto
- ✨ Resumen auto, acciones (heurística), palabras clave de cada transcripción
- 📄 Exporta en un clic: SRT, VTT, acta formateada en Markdown
- 🔍 Búsqueda de texto en títulos, asistentes y textos
- 📊 Panel: conteos, minutos, gráfico por mes, asistentes top
- 🌐 5 idiomas UI, cero dependencias, instalable, 100% offline

## Inicio rápido

```bash
git clone https://github.com/xil686344-cpu/BoduareLabs-NEW-Riunioni.git
cd BoduareLabs-NEW-Riunioni
```

1. Abre `index.html` (o `python3 server.py`), permite el micrófono.
2. Añade una reunión (+ Nueva): asistentes, audio, dicta o pega, guarda.
3. Abre una reunión para resumen, acciones, exportar acta.

## Privacidad

Todo queda en tu dispositivo (localStorage). El dictado usa la voz integrada del navegador donde esté disponible. La documentación interna está en italiano.

## Monterey en Mac Pro 2013 (Trashcan): TIPS y SOLUCIONES

Pensado para este Mac: **Mac Pro 2013 (MacPro6,1, Trashcan) — Xeon de 6 núcleos, 64 GB de RAM, doble AMD FirePro D500 — con macOS Monterey (12.x)**, el último macOS oficial para esta máquina. Catalina sigue siendo compatible: abajo hay notas adicionales para Monterey.

- **Navegador**: en Monterey usa Chrome o Firefox actualizados (Safari 16 vale para lo básico; micrófono y dictado van mejor en Chrome). Todo corre en local: abre `index.html` o `python3 server.py 808X` y ve a http://localhost:808X.
- **Micrófono**: concédelo al navegador en Ajustes del Sistema → Privacidad y Seguridad; el dictado usa la voz integrada del navegador.
- **Instalable y offline**: en iPhone/Android Compartir → Añadir a inicio; en Mac/PC funciona como página offline. Sin cuenta, sin nube.
- **WORKAROUND puertos**: si el puerto está ocupado cámbialo (`python3 server.py 8085`) o cierra la otra app — el Trashcan Pack usa 8081–8098.

## Licencia

**MIT © 2026 BoduareLabs** — texto completo en [`LICENSE`](LICENSE).









<p align="center">BoduareLabs ©</p>
