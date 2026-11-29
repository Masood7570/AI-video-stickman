# Complete Guide: 3D Horror Video — Monochrome Characters, Color World

*As of 2026-11-29*

---

## 1. Style and Visual Identity

The identity of these videos is a contrast: **3D black-and-white characters with a manga ink texture**, placed inside a **full-color, realistic, cinematic world**. That contrast is what sets the work apart.

| Element | Description |
| --- | --- |
| Characters | 3D but completely colorless; toon/cel-shaded render with ink outlines, crosshatching in the shadows, chalk-white skin, glossy black hair, round hollow eyes with tiny or spiral pupils |
| Environment | Full color and realistic, like an Unreal Engine 5 render: abandoned train station, forest road under the moon, brick booth |
| Lighting | Warm orange lamps + cold teal shadows, volumetric fog, wet reflective ground |
| Overall feel | The video is always alive: rain, fog, flickering lights, blinking and breathing characters; no frame is ever fully still |
| Creatures | Black-and-white monsters with many eyes, mouths full of teeth, elongated hands — same ink texture as the characters |

**Golden rule:** characters and monsters = no color. Environment = full color. A spot of color (e.g. red eyes) only for emphasis, and very rarely.

---

## 2. Full Master Prompt

This prompt is the base for every scene. Swap only the [SCENE] block each time and keep everything else fixed.

```
[STYLE]
Cinematic 3D horror animation, mixed-media look. Characters are fully 3D-animated but rendered as living black-and-white horror manga ink drawings: cel-shaded 3D models with bold black ink outlines, hand-drawn crosshatching in the shadows, paper-white chalky skin, glossy jet-black hair, pure monochrome with zero color on characters and creatures. Environment is photorealistic, full color, Unreal Engine 5 cinematic quality.

[CHARACTER]
{paste character sheet here}

[SCENE]
{paste scene description here}

[FACIAL PERFORMANCE]
Highly expressive, lifelike facial animation: natural eye blinks every few seconds, subtle eye darts and pupil dilation, trembling lower lip, slow breathing visible in nostrils and chest, micro-expressions shifting from calm to dread, eyebrows tensing, jaw tightening, slow unsettling head tilt. Eyes always alive and reflective.

[HAND & BODY PERFORMANCE]
Expressive hand acting: fingers slowly curling and uncurling, trembling hands pressed to chest, nervous finger tapping, hand reaching slowly toward something unseen. Natural weight shifts, shoulders rising with breath, hair and clothing reacting to wind and movement. Never stiff, never frozen.

[LIVING ENVIRONMENT]
The world is constantly alive: rain falling and splashing on wet ground, drifting volumetric fog, flickering lamps, dust particles in light beams, leaves and debris moving in the wind, puddle reflections rippling, distant lights pulsing. Warm sodium-orange lamps against cold teal-green shadows, deep blacks, ray-traced reflections.

[CAMERA]
Slow cinematic camera: creeping dolly-in, gentle handheld sway, rack focus between character and background, anamorphic lens, shallow depth of field, subtle film grain, light lens flares.

[MOOD & TECH]
Slow-burn psychological dread, eerie silence, unsettling stillness broken by sudden motion. 9:16 vertical, 4K, 24fps, smooth motion, consistent character design, high detail.
```

**Short version (for tools with a prompt length limit):**

```
3D cel-shaded horror animation. Monochrome black-and-white manga ink character with bold outlines and crosshatching, zero color on character, inside a photorealistic full-color Unreal Engine 5 night environment. {SCENE}. Lifelike facial animation: blinking, breathing, trembling lips, shifting fearful micro-expressions. Expressive trembling hands. Living world: rain, fog, flickering lamps, rippling reflections. Slow dolly-in, shallow depth of field, film grain. 9:16, 4K, 24fps.
```

---

## 3. Character Sheet

Paste each character description **word for word, unchanged** into the [CHARACTER] block of every scene. Changing a single word can be enough to change the face.

**Character 1 — Girl (suggested name: MIRA)**

```
MIRA: a pale teenage girl, long straight jet-black hair with sharp blunt bangs, large round hollow white eyes with tiny black pupils, dark ink shadows under the eyes, small expressionless mouth, thin neck. Wears a dark school uniform dress with a white collar and a thin black ribbon tie, short puffed sleeves. Fully monochrome black-and-white ink style, bold outlines, crosshatched shadows.
```

**Character 2 — Boy (suggested name: LEO)**

```
LEO: a thin pale boy around 12, short messy black bowl-cut hair, wide terrified white eyes with pinpoint pupils, open-mouthed frightened expression, sweat drops on forehead. Wears a loose light shirt and a striped scarf over one shoulder. Fully monochrome black-and-white ink style, bold outlines, crosshatched shadows.
```

**Monster — THE WATCHER**

```
THE WATCHER: a towering shapeless ink creature made of dripping black-and-white strokes, dozens of round staring eyes with spiral irises scattered over its body, a huge mouth full of long needle teeth stretched into an impossible grin, long bony fingers with too many joints. Fully monochrome ink, melting crosshatch texture, ink drips falling from its body.
```

**For extra consistency:** first generate a reference image of each character (front, three-quarter and full body) and upload it to your tool as a Character Reference or Element.

```
Character turnaround sheet of {CHARACTER}, front view, three-quarter view, side view, full body, neutral pose, plain mid-grey background, 3D cel-shaded black-and-white manga ink style, consistent design.
```

---

## 4. Motion Library — Making the Video Feel Alive

Add these phrases to any scene like building blocks. Give each shot only **2–3 movements**; too many and the AI gets confused.

### Facial expressions

| Emotion | Prompt phrase |
| --- | --- |
| Eerie calm | blank stare, slow blinks, barely moving lips, head slowly tilting sideways |
| Quiet fear | eyes slowly widening, pupils shrinking, lower lip trembling, shallow fast breathing |
| Terror | mouth dropping open in a silent scream, eyebrows shooting up, eyes shaking, tears forming |
| Creepy smile | corners of the mouth slowly stretching into an unnaturally wide grin, eyes not blinking |
| Suspicion | eyes darting left and right, brows furrowing, holding breath, ear turning toward sound |
| Direct stare | slowly turning head to stare directly into the camera, eyes locked, no blinking |

### Hand acting

| State | Prompt phrase |
| --- | --- |
| Anxiety | trembling hand pressed against chest, fingers clutching the ribbon |
| Touching | hand slowly reaching out, fingertips brushing the wet train door |
| Hiding | covering mouth with both shaking hands to stay silent |
| Nervousness | fingers nervously twisting and interlocking, knuckles whitening |
| Monster hand | long multi-jointed ink fingers slowly creeping over the character's shoulder |

### Body

- chest rising and falling with heavy breathing
- slow step backward, weight shifting, knees slightly bending
- shoulders flinching at a sudden sound
- hair and clothes moving gently in the wind and rain

### Living world

- rain streaks falling diagonally, splashing in puddles
- volumetric fog rolling slowly across the ground
- street lamp flickering and buzzing
- dust and ash particles floating in light beams
- puddle reflections rippling
- leaves and paper debris blown by wind
- distant train lights passing, shadows sweeping the walls
- moon slowly covered by drifting clouds

### Camera

| Move | Use it for |
| --- | --- |
| slow dolly-in | Building tension, moving closer to the face |
| tracking shot from behind | The feeling of being followed |
| low angle looking up | Making the monster look huge and threatening |
| rack focus to background | Revealing something behind the character |
| extreme close-up on eyes | The moment of shock |
| subtle handheld shake | A real, uneasy feeling |
| static locked-off shot | Silence before a jump scare |

---

## 5. Ready-Made Scenes (from the reference images)

Each scene runs 5–10 seconds. Paste them into the [SCENE] block of the master prompt.

**Scene 1 — Train platform (opening / hook)**

```
Abandoned night train platform in the rain. An old rusted green Soviet-style passenger train stands with its doors half open, warm orange sodium lamps glowing above, wet asphalt reflecting the light, teal fog drifting along the tracks. MIRA stands alone in the center, breathing slowly, rain dripping from her hair. She blinks once, then her eyes slowly widen as she hears something. Camera: slow dolly-in from wide shot to medium close-up.
```

**Scene 2 — Faces behind the window**

```
Close-up of MIRA's face, rain on her cheeks, lower lip trembling. Behind her, out of focus, the dark train windows. Rack focus to the windows: dozens of black-and-white ink faces with white staring eyes and wide grins slowly press against the glass, fogging it with their breath. MIRA's pupils shrink; she presses a trembling hand to her chest.
```

**Scene 3 — Brick booth**

```
Teal-lit old brick booth at the end of the platform, its metal door half open, warm yellow light inside. Overhead lamp flickers and buzzes. MIRA slowly walks toward it, hand reaching out, fingers trembling. The door creaks open by itself an inch. Static camera, low angle, long silence.
```

**Scene 4 — Forest road under the moon**

```
Wet forest roadside at night, a huge glowing full moon behind dark trees, a rusty triangular wolf warning sign, low fog over the asphalt, puddles reflecting moonlight, leaves drifting in the wind. LEO walks along the road clutching his scarf, glancing nervously over his shoulder, breath visible in the cold air. Camera tracks behind him at shoulder height.
```

**Scene 5 — The monster appears**

```
LEO freezes in the middle of the road. Behind him, THE WATCHER slowly leans out from between the trees, its many eyes opening one by one, ink dripping onto the wet asphalt. Long multi-jointed fingers creep toward LEO's shoulder. LEO slowly turns his head, eyes shaking, mouth falling open in a silent scream. Clouds cover the moon and the scene darkens. Camera: low angle, slow push-in.
```

**Scene 6 — Ending (stare into the camera)**

```
Extreme close-up of MIRA in the rain under the orange lamp. Her face is calm again. Slowly, without blinking, she turns her head and stares directly into the camera. The corners of her mouth stretch into an unnaturally wide grin. The lamp flickers off. Black screen.
```

**First-frame image prompt (for Midjourney / Flux)**

```
{SCENE}, 3D cel-shaded black-and-white manga ink character with bold outlines and crosshatching, zero color on the character, photorealistic full-color Unreal Engine 5 environment, cinematic lighting, warm orange lamps and teal shadows, rain, fog, wet reflections, 35mm anamorphic, film still --ar 9:16 --style raw
```

---

## 6. Negative Prompt

Put this in your tool's Negative Prompt field. If the tool has no such field, add the most important items at the end of the master prompt as "no ...".

```
colored characters, skin tones, colorful clothing, colored hair, colored monster, cartoon, chibi, cute, kawaii, Pixar style, plastic 3D look, smooth realistic human skin on characters, frozen face, static pose, stiff body, no blinking, dead eyes, robotic movement, jittery motion, morphing face, changing character design, extra fingers, fused fingers, deformed hands, extra limbs, bright daylight, flat lighting, oversaturated, washed out, blurry, low resolution, text, subtitles, watermark, logo
```

---

## 7. Step-by-Step Workflow

The best results come from **Image-to-Video**; generating straight from text loses the style very quickly.

1. **Break the story into shots.** For a 30–60 second Short, 5–8 shots of 5–10 seconds each is enough. One shot = one action and one emotion.
2. **Build the character sheet.** Use the turnaround prompt (section 3) in Midjourney or Flux, generate several views of each character and keep the best.
3. **Generate the first frame of each shot.** Use the first-frame prompt (section 5) and give the character image as a reference (in Midjourney: `--cref`). Use your own environment images as a Style Reference too.
4. **Check the frame.** The character must be fully black-and-white and the environment in color. If color has crept onto the character, regenerate, or set the character's saturation to zero in Photoshop with a mask.
5. **Animate the frame.** In Kling, Runway, Veo or Hailuo choose Image-to-Video. Upload the frame and describe only the **motion** (face, hands, environment, camera from section 4) + the negative prompt.
6. **Generate 3–4 versions of each shot** and pick the best. If the tool offers Start/End Frame, use it for precise motion control.
7. **Add sound.** Rain, lamp buzz, distant train, breathing and jump-scare hits via ElevenLabs Sound Effects or free sound libraries. In horror, half the fear is sound.
8. **Edit.** In CapCut or DaVinci Resolve, assemble the shots, add a film-grain layer and a vignette (darkened corners), and export at 1080×1920.

| Stage | Suggested tools |
| --- | --- |
| Images and characters | Midjourney, Flux |
| Animation | Kling, Runway, Veo, Hailuo |
| Sound | ElevenLabs, free sound libraries |
| Editing | CapCut, DaVinci Resolve |
| Removing color from characters | Photoshop (Hue/Saturation with a mask) |

---

## 8. Pro Tips and Troubleshooting

### Pro tips

- **Structure of fear:** silence and slow motion → small cue (a sound, a shadow) → delay → shock. The longer the silence, the stronger the shock.
- **The first 2 seconds of a Short are critical:** open on something strange or the character staring into the camera, not on a wide establishing shot.
- **Something always moves:** even in a static shot, write in rain, fog or the character's breathing. That is the secret to the video feeling alive.
- **One shot = one action:** "turns around, runs, screams" in a single shot breaks faces and hands. Split it up.
- **Timing words:** use slowly, then, suddenly to tell the tool the order of movements.
- **Keep the palette fixed:** repeat "warm orange + cold teal" in every scene so the channel builds a visual identity.
- **Describe the style instead of naming an artist.** It makes the work more your own, and some tools restrict artist names.

### Troubleshooting

| Problem | Fix |
| --- | --- |
| Character came out in color | Put `pure monochrome ink character, zero color on character` at the start of the prompt; fix the first frame in Photoshop |
| Environment also turned black-and-white | Repeat `full color photorealistic environment` and name the colors (orange, teal) |
| Face is stiff and lifeless | Spell out the facial motion (blinks, trembling lip); frame the shot closer |
| Face changes between shots | Use a Character Reference and the identical description; always use Image-to-Video |
| Hands get deformed | Simplify the hand motion to one action, shorten the shot, generate another version |
| Motion is jittery | Add `smooth motion`, reduce the number of movements, slow the camera |
| Environment feels dead | Add at least two living-world elements (rain + flickering lamp) |
| Monster looks cute | Put `cute, cartoon` in the negative; use words like unsettling, dripping, impossible grin |

### Pre-publish checklist

- [ ] Characters are colorless and consistent in every shot
- [ ] Every shot has at least one living movement
- [ ] The first 2 seconds have a hook
- [ ] Sound and jump scares are in sync
- [ ] Exported at 1080×1920, vertical
