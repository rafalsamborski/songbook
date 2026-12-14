# Songbook

An ad-free songbook for playing guitar around the campfire. Installable PWA that works offline. The UI is in Polish.

Features:
- chords above the lyrics in every verse and chorus (missing chords are auto-filled from the first verse/chorus; shown in italics)
- auto-scroll paced to the original song length (`{duration: 3:20}`), adjustable ±5%
- transposition, Polish (a, H) or international (Am, B) chord notation
- "what next" suggestions based on play history (transitions, tags, favourites)
- add your own songs: ChordPro or chords-over-lyrics text, import from .txt/.cho files

The built-in songs are public-domain only. User songs and history live in the browser's localStorage.

## Run locally

```
python3 -m http.server 8000
```

Open http://localhost:8000. After changing any file, bump `VERSION` in `sw.js` so installed clients pick up the update.
