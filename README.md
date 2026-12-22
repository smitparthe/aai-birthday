# A Little World Called Aai 🌸

A magical birthday website for Aai, built with React + Vite.

**Flow:** Welcome → Memory Garden (8 photo flowers) → Aai's Adventures (20-photo swipe gallery) → The Family Album →
**The Sky the Night You Were Born** (a real star map for 23 Dec 1977, Bhilar) → Letter → Cake, confetti and your video message. Music plays throughout.

## 1. Run it locally

You need [Node.js](https://nodejs.org) (version 18 or newer).
Open the folder that directly contains `package.json` in VS Code, then in the terminal:

```bash
npm install
npm run dev
```

Open the link it prints (usually http://localhost:5173). The **Network** link opens on your phone (same Wi-Fi).

## 2. Make it yours

- **All words live in `src/config.js`**: captions, adventure captions, star messages, the letter, the Marathi lines.
- **Photos** are already placed in `public/photos/` (`g` = garden, `a` and `b` = adventures, `f` = family album; `f2` is the welcome portrait). To swap one, replace the file with a JPG of the same name.
- **Video message**: already in `public/video/message.mp4` (the thumbnail is `public/video/poster.jpg`). To replace it, use an H.264 MP4 with the same name.
- **Music**: `public/music/aai-lullaby.mp3` plays softly from the moment she taps Enter (an original lullaby-style track), with a 🎵 mute button in the corner. It softens while the video plays. To use a favourite song instead, replace that file with your own MP3 of the same name.
- **Birth time**: in `config.js` under `birthSky`, set `birthHour` (e.g. `4.25` for 4:15 AM, `22.5` for 10:30 PM) so the map opens at her exact time. Until then it shows 10:00 PM.
- **Surprise lock**: set `lock.enabled: true` and the site shows a countdown until the unlock time (default 23 Dec 2026, 12:00 AM IST). Add `?preview` to the link to peek early.
- **Days counter**: `birthSky.showDays: false` hides the "days ago" line.

## 3. Host it on GitHub Pages (free)

1. Create a new **public** repository on GitHub (e.g. `aai-birthday`).
2. In this folder:
   ```bash
   git init
   git add .
   git commit -m "Birthday website"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/aai-birthday.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Open the **Actions** tab, wait for the green tick (about a minute).
5. Your link: `https://YOUR-USERNAME.github.io/aai-birthday/`

Every `git push` updates the site.

> A public repo means your photos and letter are visible to anyone who finds the repository.

## About the sky

Stars come from the Hipparcos/Yale bright-star catalogue, precessed to 1977. The Sun, Moon and planets are calculated with
[astronomy-engine](https://github.com/cosinekitty/astronomy). Location used: Bhilar (17.924°N, 73.774°E), India Standard Time.

## Troubleshooting

- **`package.json` not found:** you are one folder too high. `cd` into the inner `mum-birthday` folder.
- **Blank page after deploy:** set Pages source to *GitHub Actions*.
- **Photos missing on GitHub:** file names are case-sensitive.
