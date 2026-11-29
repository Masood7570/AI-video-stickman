# ۰۴ — صدا با ElevenLabs

> در ویدیوی ترسناک نصف ترس از صداست. همهٔ صداها با ElevenLabs ساخته می‌شوند و صدای Veo استفاده نمی‌شود.

| بخش ElevenLabs | استفاده |
|---|---|
| **Sound Effects** | همهٔ افکت‌ها و اتمسفرها. مدت را دستی تنظیم کنید. برای اتمسفرها گزینهٔ Loop را روشن کنید (اگر بود) |
| **Music** | یک صدای بم و کشدار (درون) ترسناک بی‌کلام برای کل ویدیو |
| **Voice Design + Text to Speech (v3)** | زمزمه‌های MIRA و LEO |

از هر صدا ۳ تا ۴ نسخه بسازید و بهترین را با نام همین جدول ذخیره کنید (مثلاً `AMB_RAIN_CLOSE.mp3`).

---

## ۱. اتمسفرها (Sound Effects، حدود ۲۰ ثانیه، Loop)

| نام | پرامپت |
|---|---|
| `AMB_RAIN_CLOSE` | `Close heavy rain falling on a person's hair and face, intimate, dripping water, no thunder, no music` |
| `AMB_RAIN_PLATFORM` | `Heavy night rain on an empty outdoor train platform, water splashing on wet asphalt and metal roof, distant hum of electric lines, eerie and empty` |
| `AMB_FOREST_NIGHT` | `Quiet forest at night, cold wind through trees, rustling leaves, distant crickets, eerie stillness` |

## ۲. افکت‌ها (Sound Effects)

| نام | مدت | پرامپت |
|---|---|---|
| `SFX_DRONE_HIT` | 3s | `Deep cinematic horror drone hit with a low sub-bass swell, dark and ominous` |
| `SFX_STEPS_WET` | 5s | `Slow footsteps of a child on wet asphalt, light splashes` |
| `SFX_WOLF_FAR` | 4s | `A single distant wolf howl echoing through a night forest` |
| `SFX_BRANCH_SNAP` | 1s | `A sharp dry branch snapping in a quiet forest, close` |
| `SFX_SILENCE_TONE` | 4s | `Very quiet high-pitched ringing tone, tense silence, tinnitus-like` |
| `SFX_EYES_OPEN` | 4s | `Many wet fleshy eyelids slowly opening one by one, sticky organic squelches, horror` |
| `SFX_INK_DRIP` | 4s | `Thick black liquid dripping slowly onto wet asphalt, heavy viscous drops` |
| `SFX_FINGERS_CREAK` | 4s | `Long bony fingers slowly bending, joints cracking and creaking, unsettling horror foley` |
| `SFX_STINGER_SCREAM` | 3s | `Sudden horror jump scare stinger, distorted strings screech with a loud impact, then cut to silence` |
| `SFX_LAMP_BUZZ` | 6s | `Old fluorescent street lamp buzzing and flickering, electric crackle` |
| `SFX_TRAIN_CREAK` | 5s | `Old rusty train carriage creaking and groaning in the rain, metal stress` |
| `SFX_GLASS_PRESS` | 4s | `Faces and hands pressing against wet glass, squeaking, muffled breathing behind the window` |
| `SFX_WHISPERS_CROWD` | 5s | `Many overlapping unintelligible creepy whispers, layered, distant and close, horror` |
| `SFX_DOOR_CREAK` | 3s | `Heavy old metal door slowly creaking open by itself, long eerie squeak` |
| `SFX_LAMP_POP` | 2s | `Electric lamp flickering twice then popping off, sudden silence` |
| `SFX_SUB_DROP` | 3s | `Deep cinematic sub-bass drop, ominous, ending in silence` |

## ۳. موسیقی (Music، حدود ۶۰ ثانیه)

`MUSIC_DRONE`:
```
Instrumental dark ambient horror score, 60 seconds. Slow evolving low drone, distant detuned music-box notes, sparse eerie high strings, no drums, no melody hooks, no vocals. Very slow build of tension, ending abruptly into silence.
```
موسیقی را در تدوین خیلی آرام زیر صدا بگذارید. در S06 (لحظهٔ سیاهی) و S12 کامل قطعش کنید.

## ۴. صدای کاراکترها (Voice Design و سپس Text to Speech v3)

### طراحی صدا (Voice Design)

**MIRA:**
```
A teenage girl with a soft, breathy, very calm and hollow voice. Speaks in a slow, eerie whisper with no emotion, slightly distant, close-mic intimate.
```

**LEO:**
```
A frightened 12-year-old boy, thin trembling voice, out of breath, whispering nervously, close-mic.
```

### دیالوگ‌ها

| نام | شات | متن (انگلیسی) | متن (فارسی) |
|---|---|---|---|
| `VO_MIRA_01` | S01 | `[whispers] Leo...` | `[whispers] لئو...` |
| `VO_LEO_BREATH` | S03, S05 | `[heavy breathing] [gasps]` | همان |
| `VO_LEO_01` | S07 | `[whispers, out of breath] Mira?` | `[whispers, out of breath] میرا؟` |
| `VO_MIRA_02` | S11 | `[whispers slowly] You came back, Leo.` | `[whispers slowly] برگشتی، لئو.` |

- تگ‌های داخل `[ ]` مخصوص مدل v3 هستند. اگر مدل دیگری انتخاب کردید، حذفشان کنید.
- برای صدای فارسی خروجی را چک کنید که لهجه طبیعی باشد. اگر نبود، از نسخهٔ انگلیسی استفاده کنید.
- برای زمزمه‌ها پایداری صدا (Stability) را پایین‌تر بگذارید تا صدا لرزان‌تر و زنده‌تر شود.

## ۵. سطح صداها در میکس

| لایه | سطح تقریبی |
|---|---|
| دیالوگ و زمزمه | بلندترین لایه، همیشه واضح |
| افکت‌های شوک (Stinger) | هم‌سطح دیالوگ یا کمی بلندتر |
| اتمسفرها | ‎-۱۲ تا ‎-۱۸ دسی‌بل پایین‌تر از دیالوگ |
| موسیقی | ‎-۱۸ تا ‎-۲۴ دسی‌بل پایین‌تر از دیالوگ |
| بلندی نهایی | حدود ‎-14 LUFS، بدون کلیپ شدن صدا |
