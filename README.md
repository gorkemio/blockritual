<div align="center">

<img src="public/icon-192.png" width="88" alt="Block Ritual icon" />

# Block Ritual

**PLACE • CLEAR • REPEAT**

A calm block-placement puzzle for the web.<br/>
Fit shapes on an 8×8 board, clear lines, build combos and settle into a steady rhythm.

![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-offline_ready-5a0fc8?logo=pwa&logoColor=white)
![Tests](https://img.shields.io/badge/tests-Vitest-6e9f18?logo=vitest&logoColor=white)

</div>

---

## Screenshots

<table>
  <tr>
    <td align="center"><img src="docs/screenshots/game-dark.png" width="260" alt="Block Ritual gameplay in dark theme" /></td>
    <td align="center"><img src="docs/screenshots/game-light.png" width="260" alt="Block Ritual gameplay in light theme" /></td>
    <td align="center"><img src="docs/screenshots/how-to-play.png" width="260" alt="Block Ritual rules and controls" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Dark theme</sub></td>
    <td align="center"><sub>Light theme</sub></td>
    <td align="center"><sub>Rules and controls</sub></td>
  </tr>
</table>

## How to play

1. Pick one of the three shapes in your tray, then tap a cell on the board to place it.
2. Fill a whole **row or column** to clear it.
3. Use all three shapes and a new set appears.
4. The game ends when none of your shapes fit anywhere on the board.

### Scoring

| Source | Points |
| --- | --- |
| Placing a shape | 1 point for each cell |
| Clearing a line | 10 points for each line |
| **Combo:** several lines at once | ×1.5 for 2 lines, ×2 for 3 lines, ×2.5 for 4 or more |
| **Streak:** clears on back-to-back turns | +2 more each turn the streak continues |

## Features

- 🧱 **14 shapes** in six colors. The shapes you get depend on difficulty weights and your current score.
- ↩️ **Undo the last 5 moves**, with `Ctrl/Cmd + Z` support.
- ⌨️ **Fully playable from the keyboard**, with a placement cursor. Dialogs keep focus inside them while open.
- 🌗 **Dark and light themes.** The first theme follows your system setting.
- 🔊 **Synthesized sound.** Each sound is generated live with the Web Audio API: a warm, ceramic tap when you place, a rising major chord when you clear, a soft falling tone on undo. There are no audio files, sound is **off by default**, and nothing is created while it is off.
- 💾 **Saved game and best score** in `localStorage`, checked when loaded.
- 🔌 **Installable PWA.** Workbox caches the files ahead of time, the app opens instantly offline, and a **Reload / Later** toast handles updates.

## Controls

| Action | Touch / Mouse | Keyboard |
| --- | --- | --- |
| Select a shape | Tap a shape in the tray | `Tab` |
| Move the placement cursor | — | Arrow keys |
| Place | Tap a cell | `Space` / `Enter` |
| Deselect / close | — | `Escape` |
| Undo | **Undo** button | `Ctrl/Cmd + Z` |

## Tech stack

| | |
| --- | --- |
| **UI** | React 19, TypeScript, plain CSS design tokens |
| **Build** | Vite 8, `vite-plugin-pwa` (Workbox) |
| **Audio** | Web Audio API with oscillators and gain nodes |
| **Quality** | Vitest, React Testing Library, Oxlint |

## Getting started

```bash
git clone https://github.com/gorkemio/blockritual.git
cd blockritual
npm install
npm run dev
```

Then open the local URL that Vite prints.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check and build for production |
| `npm run build:games` | Build for the `/games/blockritual/` path |
| `npm run build:subdomain` | Build for a root `/` deployment |
| `npm run preview` | Serve the production build locally |
| `npm test` | Run the unit and component tests |
| `npm run lint` | Lint with Oxlint |
| `npm run typecheck` | Run the TypeScript compiler with no output |

> **Note:** On Node.js 25 and later, the built-in `localStorage` hides the jsdom one. Run the tests with
> `NODE_OPTIONS=--no-experimental-webstorage npm test`.

### Hosting tips

- Serve `sw.js`, `manifest.webmanifest` and `index.html` with `Cache-Control: no-cache`.
- Serve the hashed files in `/assets/*` with `Cache-Control: public, max-age=31536000, immutable`.

## Project structure

```
src/
├── game/        # Pure logic: board, shapes, piece generator, placement, line clears, scoring, game over, storage
├── components/  # Board, PieceTray, ScorePanel, dialogs, UpdateToast
├── audio/       # Web Audio engine and sound presets
└── tests/       # Vitest test files
docs/            # Implementation plan, audio design, PWA audit, test and release checklists
```

## Part of a collection

Block Ritual is one of four calm, focus-friendly puzzle games built on the same foundations:

| Game | Genre | Tagline |
| --- | --- | --- |
| [**2048 Nova**](https://github.com/gorkemio/2048nova) | Number merging | Classic puzzle |
| [**Flow State**](https://github.com/gorkemio/flowstate) | Path connection | Connect • Breathe • Complete |
| **Block Ritual** | Block placement | Place • Clear • Repeat |
| [**Pixel Logic**](https://github.com/gorkemio/pixellogic) | Nonogram | Reveal • Reason • Rest |
