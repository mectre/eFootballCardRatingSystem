# eFootball Card Rating System

**Current version: 0.1.0 (public beta)**

[Open the app](https://mectre.github.io/eFootballCardRatingSystem/) · [GitHub Releases](https://github.com/mectre/eFootballCardRatingSystem/releases) · [Changelog](CHANGELOG.md)

An in-browser tool for rating eFootball player cards by position. The score belongs to a specific card: different cards for the same player can have different attributes, skills, and scores.

## Available positions

- Shadow Striker (SS): scoring calculator available
- Center Forward, Cut-in Winger, Crossing Winger, Attacking Midfielder, Central Midfielder, Defensive Midfielder, Offensive Full-back, Defensive Full-back, Center Back, and Goalkeeper: position pages are ready; scoring rules are being defined

## OCR

The app uses PaddleOCR in the browser for Chinese wide reports and English player-details screenshots. It reads stat value boxes for attacking, defending/goalkeeping, and physical attributes, and crops out red progression bonuses. OCR results remain editable before scoring.

PaddleOCR needs an HTTP(S) page. On GitHub Pages it is ready to use. For local development, run `start-local-server.bat` and open `http://127.0.0.1:8000/`.

## Versioning and updates

The project uses Semantic Versioning. While it is in beta, versions use `0.y.z`; the current release is `0.1.0`. Each release has a matching Git tag and a dated section in [CHANGELOG.md](CHANGELOG.md). New work goes under `Unreleased` until it is published.

## Project structure

- `index.html` — bilingual position index
- `positions/ss/index.html` — Shadow Striker calculator
- `positions/*/index.html` — position pages
- `CHANGELOG.md` — release notes
- `VERSION` — current application version

