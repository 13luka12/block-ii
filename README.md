# Block II Trainer

Personal strength and hypertrophy training app (installable PWA, works offline).

- **Programs**: built-in blocks (`js/programs.js`) plus custom programs made in the app.
- **Exercise library**: `js/exercises.js` (form steps, cues, mistakes, muscles).
- **Quick workouts**: one-off sessions (blank, template or repeat of a recent one) from Home. Templates live in `QUICK_TEMPLATES` in `js/programs.js`. They count toward history and coaching but not program progress.
- **Bands**: exercises flagged `band` log a band level (1 = lightest) instead of kg, progress one band at a time, and are left out of kg totals.
- **Engine**: `js/engine.js`: progression, analytics, coaching insights, gamification (pure, unit-tested).
- **Storage**: `js/store.js`: IndexedDB plus a localStorage mirror, rolling snapshots. Training data never leaves the phone unless you export it.

## Tests
```
cd tests && npm install && npm test
```

## Releasing
Bump `APP_VERSION` in `index.html` and `VERSION` in `sw.js`.
