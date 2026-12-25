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

All six missions are playable:

1. Lakeside exploration · 2. Rainy-day barefoot walk · 3. Photo jigsaw · 4. Escape room · 5. Choices (door code: `MISSION_FIVE_CODE` in `src/config.ts`) · 6. Anniversary letter

To write the Mission 06 letter, edit `src/data/letter.ts`.


## Title illustration and sound

- `public/images/characters/couple-illustration.png` — hand-drawn couple illustration used on the title screen.
- The character selection confirmation now opens a dark, single-card gacha-style reveal using the selected photo, with a rotating 3D card, glow, and sparkles.
- UI sound effects are synthesized in the browser (click, whoosh, spin, and reveal chime), so no third-party sound files are needed. Use the speaker button in the top bar to toggle sound; the preference is saved locally.

## Font

Thai text uses nura-bingbing-thin (`src/assets/fonts/nura-bingbing-thin.ttf`). Its embedded metadata credits the BoonUni template by Sungsit Sawaiwan / F0nt.com community, licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The project copy was modified: out-of-range character mappings (U+110002–U+11001F) were removed because browsers reject the original file. Keep using this copy.
