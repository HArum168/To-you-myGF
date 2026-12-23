# OUR LITTLE UNIVERSE ♡

A small anniversary adventure built with React, TypeScript, and Vite.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Mission 00 photos

Add your own original photos here (JPG, PNG, or WebP):

- `public/images/characters/player-a.jpg` — first choice card
- `public/images/characters/player-b.jpg` — second choice card
- `public/images/characters/surprise.jpg` — surprise reveal photo

If a file is not present, the game displays a friendly placeholder. To use a different filename, update `choicePhotos` and `surprisePhoto` near the top of `src/App.tsx`.

## Temporary access code

The current placeholder code is `OURSTORY`. Change `ACCESS_CODE` in `src/config.ts` before sharing the game. This is a playful gate, not real authentication.

## Current features

- Title screen
- Interactive Player A / Player B choice
- Different response for each selection
- Reveal scene showing both choices and a surprise-photo slot
- Configurable password gate
- Mission map with sequential unlocking and LocalStorage progress
- Responsive layout for mobile and desktop

Mission cards currently open a temporary mission overview. Actual interactive mission gameplay will be added one stage at a time.
