// Writes out/cinematic-video.srt from the subtitle cues in src/components/Subtitles.tsx
import fs from 'node:fs';
const src = fs.readFileSync(new URL('../src/components/Subtitles.tsx', import.meta.url), 'utf8');
const re = /\{startMs:\s*(\d+),\s*endMs:\s*(\d+),\s*text:\s*'((?:[^'\\]|\\.)*)'\}/g;
const ts = (ms) => {
  const h = String(Math.floor(ms / 3600000)).padStart(2, '0');
  const m = String(Math.floor((ms % 3600000) / 60000)).padStart(2, '0');
  const s = String(Math.floor((ms % 60000) / 1000)).padStart(2, '0');
  return `${h}:${m}:${s},${String(ms % 1000).padStart(3, '0')}`;
};
let i = 0, out = '';
for (const [, a, b, t] of src.matchAll(re)) out += `${++i}\n${ts(+a)} --> ${ts(+b)}\n${t}\n\n`;
fs.mkdirSync(new URL('../out/', import.meta.url), {recursive: true});
fs.writeFileSync(new URL('../out/cinematic-video.srt', import.meta.url), out);
console.log(`wrote out/cinematic-video.srt (${i} cues)`);
