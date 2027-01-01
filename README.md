# eFootball Card Rating System

**Current version: 0.1.0 (public beta)**

[Open the app](https://mectre.github.io/eFootballCardRatingSystem/) · [Configuration guide](CONFIGURATION.md) · [Changelog](CHANGELOG.md)

An in-browser tool for rating eFootball player cards by position. The score belongs to a specific card: different cards for the same player can have different attributes, skills, and scores.

## Available positions

- Shadow Striker (SS): scoring calculator available
- Center Forward, Cut-in Winger, Crossing Winger, Attacking Midfielder, Central Midfielder, Defensive Midfielder, Offensive Full-back, Defensive Full-back, Center Back, and Goalkeeper: position pages are ready; scoring rules are being defined

## OCR

The app uses PaddleOCR in the browser for Chinese wide reports and English player-details screenshots. It reads stat value boxes for attacking, defending/goalkeeping, and physical attributes, and crops out red progression bonuses. OCR results remain editable before scoring.

PaddleOCR needs an HTTP(S) page. On GitHub Pages it is ready to use. For local development, run `start-local-server.bat` and open `http://127.0.0.1:8000/`.

## Versioning and updates

The project uses Semantic Versioning. While it is in beta, versions use `0.y.z`; the current version is `0.1.0`. Updates are recorded in [CHANGELOG.md](CHANGELOG.md) and the Git commit history. A Git tag can mark a particular version; a GitHub Release page is optional. New work goes under `Unreleased` until it is included in a version.

To use your own Shadow Striker weights and breakpoints, edit [`positions/ss/config.js`](positions/ss/config.js). See the [configuration guide](CONFIGURATION.md) for tier sharing, per-attribute overrides, and bonus formulas.

## Project structure

- `index.html` — bilingual position index
- `positions/ss/index.html` — Shadow Striker calculator
- `positions/ss/config.js` — Shadow Striker weights, breakpoints, bonus rules, labels, and skill aliases
- `positions/*/index.html` — position pages
- `CONFIGURATION.md` — how to customize scoring rules
- `CHANGELOG.md` — release notes
- `VERSION` — current application version

