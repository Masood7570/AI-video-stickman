# 🎬 AI Video Studio

A personal video studio that runs entirely in the cloud and is built with [Remotion](https://www.remotion.dev) (videos written in React). You don't need a computer: you can control everything from an iPhone.

## What's inside

| | |
|---|---|
| **Video** | `HORIZONS`, a 60-second cinematic film at 1920×1080, 30 fps, H.264 + AAC (plays natively on iPhone) |
| **Scenes** | Opening title · I. Dawn · II. Motion · III. Neon City · IV. Ocean · Finale |
| **Effects** | Letter-by-letter blur reveals, kinetic word pops, parallax, slow camera push-ins, light leaks, film grain, vignette, 2.39:1 letterbox |
| **Transitions** | fade · wipe · spring slide · clock wipe |
| **Subtitles** | Burned-in narration subtitles plus a separate `.srt` file |
| **Music** | An original synthesized score (no copyright issues) that builds with the scenes |
| **Rendered file** | [`out/cinematic-video.mp4`](out/cinematic-video.mp4) |

```
src/
  Root.tsx              composition registry (CinematicVideo, 1080p, 60 s)
  CinematicVideo.tsx    timeline: scenes, transitions, overlays, music
  scenes/               Opening, Dawn, Motion, City, Ocean, Finale
  components/           AnimatedText, Effects (grain, vignette, letterbox, light leak, particles), Subtitles
public/                 music.mp3, fonts/
scripts/                make-music.py (score generator), make-srt.mjs (subtitle export)
.agents/skills/         official Remotion Agent Skills (npx skills add remotion-dev/skills)
.github/workflows/      render.yml: cloud rendering on GitHub Actions
```

## 📱 Running it from your iPhone

### Watch or download the video
- **In the Claude app:** tap the MP4 card that Claude sent → Share → **Save Video**. The video goes into Photos.
- **In the GitHub app or Safari:** open this repo → `out/cinematic-video.mp4` → **View raw** / Download → Share → **Save Video**.
- **After a cloud render:** go to the repo's **Releases** → *Latest video* → tap `cinematic-video.mp4`. It plays in Safari; tap Share → Save Video.

### Change the video
Open a Claude Code session on this repo (claude.ai/code or the Claude app) and describe what you want. For example:
- *"Change the title to MY STORY and make the Dawn chapter orange."*
- *"Replace the subtitles with this script: …"*
- *"Make a 30-second vertical 1080×1920 version for Instagram Reels."*

Claude edits the code, renders the result in the cloud, and sends you the MP4.

### Render on GitHub (no Claude session needed)
GitHub app → this repo → **Actions** → **Render video** → **Run workflow**. In about 5–10 minutes the MP4 shows up under **Releases → Latest video** and as a downloadable artifact of the run. The workflow also runs on its own whenever video code changes on `main`.

### Use your own music
Upload a royalty-free MP3 as `public/music.mp3`: in the GitHub app, or in Safari on github.com, use Add file → Upload. You can also just send it to Claude.

## Commands (for Claude or a computer)
```bash
npm install
npm run studio      # live preview editor
npm run render      # → out/cinematic-video.mp4
npm run music       # regenerate the original score
node scripts/make-srt.mjs
```
