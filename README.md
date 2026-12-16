# For Resty

A small anniversary website: a locked opening (three questions and a date padlock), a letter,
a days-together counter, a timeline, open-when envelopes, a song player, the Scorpius
constellation, a vintage photo reel and a hidden finale.

## Run it
You need Node.js 18 or newer (https://nodejs.org). In this folder:

```
npm install
npm run dev
```

The browser opens automatically, and the page reloads every time you save a file.
Vite also prints a "Network" address you can open on your phone (same Wi-Fi).

## Build it for sharing
```
npm run build
```
This creates a `dist/` folder. Drag `dist` onto https://app.netlify.com/drop to get a link,
or upload it to GitHub Pages. `npm run preview` lets you test the built version locally.

## Folder layout
```
for-resty/
├── index.html           the page structure
├── package.json         npm scripts (dev, build, preview)
├── vite.config.js       Vite settings
├── src/
│   ├── config.js        EDIT THIS: names, letter, timeline, envelopes, song, photos, puzzle
│   ├── main.js          the behaviour (puzzle, lock, stars, reel, player)
│   └── style.css        all the styling
└── public/
    └── assets/
        ├── audio/       blue.mp3 (the song)
        └── images/      put your photos here
```

## Change the content
Open `src/config.js`. Everything is labelled:
- `LOVE`: names, letter, timeline, envelopes, song, photo reel, finale message
- `PUZZLE`: the three opening questions (list every spelling you will accept) and the date lock

## Add photos
1. Copy the photo into `public/assets/images/` (for example `us1.jpg`).
2. In `config.js`, set its path: `img: "assets/images/us1.jpg"`.
   Photos can go on the five stars (`LOVE.reasons`), the timeline (`LOVE.timeline`) and the reel (`LOVE.reel`).

## Before you share it
Check the puzzle answers and date in `src/config.js`. The preview bypasses are disabled, so only the configured answers and date unlock the page.
