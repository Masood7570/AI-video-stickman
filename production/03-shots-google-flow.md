# ۰۳ — شات‌ها در Google Flow

## روش کار برای هر شات

1. **ساخت فریم اول (تصویر):** پرامپت تصویر = `STYLE_IMAGE` + متن «تصویر» همان شات.
   تصاویر مرجع کاراکتر و لوکیشن را به‌عنوان Ingredient به Flow بدهید. ۴ نسخه بسازید.
2. **چک کردن فریم:** کاراکتر کاملاً سیاه‌وسفید باشد و محیط رنگی. اگر نبود، دوباره بسازید.
3. **متحرک‌سازی:** حالت **Frames to Video** را انتخاب کنید و فریم را به‌عنوان Start Frame بدهید.
   پرامپت ویدیو = متن «ویدیو» شات + `STYLE_LOCK`.
4. **نسخه‌ها:** از هر شات ۲ تا ۴ نسخه بسازید. برای تست از مدل سریع (Fast) استفاده کنید و برای نسخهٔ نهایی از کیفیت بالا (Quality).
5. **تنظیمات:** نسبت تصویر **۹:۱۶** باشد. کلیپ‌های Veo معمولاً ۸ ثانیه‌اند و ستون «زمان در تدوین» نشان می‌دهد چه مقدار از هر کلیپ استفاده می‌شود.
6. **صدای Veo:** Veo خودش صدا هم می‌سازد، ولی صدای نهایی از ElevenLabs است. صدای Veo را در تدوین قطع کنید یا فقط برای هماهنگ کردن زمان‌بندی نگه دارید.

> Flow کادر Negative Prompt ندارد. برای همین به جای «نه به X» آنچه را **می‌خواهیم** صریح می‌نویسیم. `STYLE_LOCK` همین کار را می‌کند.

### `STYLE_IMAGE` (اول هر پرامپت تصویر)
```
Vertical 9:16 cinematic film still. The characters are 3D cel-shaded figures rendered as pure black-and-white horror manga ink drawings: bold black outlines, stable crosshatched shadows, chalk-white skin, glossy jet-black hair, absolutely zero color on any character or creature, unaffected by the colored lights. The environment is photorealistic and full color, Unreal Engine 5 quality, warm sodium-orange lamps against cold teal-green shadows, rain, volumetric fog, wet reflective ground, 35mm anamorphic lens, shallow depth of field, subtle film grain.
```

### `STYLE_LOCK` (آخر هر پرامپت ویدیو)
```
Characters and creatures stay pure black-and-white ink with stable crosshatching and zero color throughout the shot; the environment stays full-color and photorealistic. Smooth, slow, natural, lifelike motion; consistent faces and hands with five fingers. Only ambient sound, no music, no speech, no text on screen.
```

---

## جدول کلی

| شات | زمان در تدوین | نما | Ingredients |
|---|---|---|---|
| S01 | 0:00–0:03 | کلوزآپ شدید چشم MIRA | MIRA_front, LOC_PLATFORM |
| S02 | 0:03–0:08 | نمای باز جاده، از پشت | LEO_full, LOC_FOREST_ROAD |
| S03 | 0:08–0:13 | مدیوم کلوزآپ LEO | LEO_front, LOC_FOREST_ROAD |
| S04 | 0:13–0:19 | زاویهٔ پایین، ظاهر شدن هیولا | LEO_full, WATCHER_full, LOC_FOREST_ROAD |
| S05 | 0:19–0:23 | کلوزآپ دست هیولا روی شانه | LEO_34, WATCHER_full |
| S06 | 0:23–0:28 | کلوزآپ جیغ LEO | LEO_front |
| S07 | 0:28–0:34 | نمای باز ایستگاه، LEO و MIRA | LEO_full, MIRA_full, LOC_PLATFORM |
| S08 | 0:34–0:39 | مدیوم، LEO کنار قطار | LEO_34, LOC_PLATFORM |
| S09 | 0:39–0:44 | صورت‌ها پشت شیشهٔ قطار | LOC_PLATFORM |
| S10 | 0:44–0:49 | اتاقک آجری، زاویهٔ پایین | LOC_BOOTH |
| S11 | 0:49–0:55 | کلوزآپ شدید MIRA، خیره و لبخند | MIRA_front, LOC_PLATFORM |
| S12 | 0:55–0:58 | خاموشی و چشم‌های قرمز | — |

---

## S01 — قلاب (0:00–0:03)
**تصویر:**
```
Extreme close-up of MIRA's face filling the frame, only her eyes and sharp blunt bangs visible, raindrops running down her chalk-white skin, a warm orange platform lamp behind her blurred into soft bokeh. {MIRA description}
```
**ویدیو:**
```
Raindrops slowly run down her face. She blinks once, slowly. Then suddenly her pupils shrink to tiny pinpoints and her eyes widen slightly. Static extreme close-up with a very subtle handheld drift.
```
**صدا:** `AMB_RAIN_CLOSE` + `SFX_DRONE_HIT` + زمزمهٔ `VO_MIRA_01` («Leo...»)

## S02 — جاده (0:03–0:08)
**تصویر:**
```
Wide shot of a wet forest road at night, a huge glowing full moon behind dark trees, a rusty triangular wolf warning sign on the right, low fog over the asphalt, puddles reflecting moonlight. LEO, small in the center of the road, seen from behind, walking away from the camera. {LEO description}
```
**ویدیو:**
```
LEO walks slowly away along the road, clutching his scarf. Leaves drift across the asphalt in the wind and fog rolls low over the ground. The camera tracks behind him at shoulder height, slow and steady.
```
**صدا:** `AMB_FOREST_NIGHT` + `SFX_STEPS_WET` + `SFX_WOLF_FAR`

## S03 — نگاه به عقب (0:08–0:13)
**تصویر:**
```
Medium close-up of LEO from the front on the moonlit forest road, fog and dark trees behind him, his breath visible as white vapor in the cold air, sweat drops on his forehead. {LEO description}
```
**ویدیو:**
```
LEO walks forward breathing fast, his breath fogging in the cold air. Then he glances nervously over his shoulder, eyes darting. The camera slowly dollies backward in front of him.
```
**صدا:** `AMB_FOREST_NIGHT` + `VO_LEO_BREATH` + `SFX_BRANCH_SNAP` (لحظهٔ نگاه)

## S04 — ظاهر شدن هیولا (0:13–0:19)
**تصویر:**
```
Low angle shot on the forest road. LEO stands frozen in the foreground facing the camera, in focus. Far behind him, between the dark trees and the fog, the out-of-focus shape of THE WATCHER towers over the road, its body covered in closed eyes. Cold moonlight. {LEO description} {WATCHER description}
```
**ویدیو:**
```
LEO stands frozen, holding his breath. Behind him THE WATCHER slowly leans out from between the trees and its many eyes open one by one. Slow rack focus from LEO to the creature, black ink dripping onto the wet asphalt.
```
**صدا:** `SFX_SILENCE_TONE`، سپس `SFX_EYES_OPEN` + `SFX_INK_DRIP`

## S05 — دست (0:19–0:23)
**تصویر:**
```
Close-up of LEO's trembling shoulder and his striped scarf in cold moonlight. From the darkness behind him, long bony multi-jointed black-and-white ink fingers reach toward his shoulder. {LEO description} {WATCHER description}
```
**ویدیو:**
```
The long multi-jointed ink fingers slowly creep closer to his shoulder, dripping ink. His shoulder trembles. Static camera with a very slow push-in.
```
**صدا:** `SFX_FINGERS_CREAK` + `SFX_INK_DRIP` + `VO_LEO_BREATH`

## S06 — جیغ بی‌صدا (0:23–0:28)
**تصویر:**
```
Close-up of LEO's face in cold moonlight, eyes wide with pinpoint pupils, sweat on his forehead, fog behind him. {LEO description}
```
**ویدیو:**
```
LEO slowly turns his head toward his shoulder, eyes shaking, then his mouth falls open in a silent scream. Clouds slide over the moon and the light fades to complete black.
```
**صدا:** `SFX_STINGER_SCREAM`، بعد **سکوت کامل** در لحظهٔ سیاهی

## S07 — ایستگاه (0:28–0:34)
**تصویر:**
```
Wide shot of the abandoned night train platform in heavy rain, the old rusted green train with half-open doors and teal graffiti on the left, orange sodium lamps above wet asphalt, teal fog along the tracks. In the foreground LEO, seen from behind, out of breath. Far down the platform, under a single orange lamp, MIRA stands motionless facing away. {LEO description} {MIRA description}
```
**ویدیو:**
```
Rain falls diagonally and splashes in the puddles. LEO's shoulders rise and fall with heavy breathing. Far ahead, MIRA stands perfectly still under the flickering lamp. Slow dolly-in past LEO's shoulder.
```
**صدا:** `AMB_RAIN_PLATFORM` + `SFX_LAMP_BUZZ` + زمزمهٔ `VO_LEO_01` («Mira?»)

## S08 — کنار قطار (0:34–0:39)
**تصویر:**
```
Medium shot of LEO walking along the platform beside the dark train windows, rain dripping from his hair, orange lamplight on the wet ground, teal shadows. {LEO description}
```
**ویدیو:**
```
LEO walks slowly beside the train, lower lip trembling, one hand pressed to his chest. The dark train windows pass behind him. The camera tracks sideways with him.
```
**صدا:** `AMB_RAIN_PLATFORM` + `SFX_STEPS_WET` + `SFX_TRAIN_CREAK`

## S09 — صورت‌ها پشت شیشه (0:39–0:44)
**تصویر:**
```
Close-up of a dark train window streaked with rain, reflecting orange lamplight. Behind the glass, a crowd of black-and-white ink faces with hollow white eyes and wide grins, barely visible in the darkness.
```
**ویدیو:**
```
The ink faces slowly press against the glass one after another, fogging it with their breath, their grins stretching wider. Rain runs down the window. Static camera.
```
**صدا:** `SFX_GLASS_PRESS` + `SFX_WHISPERS_CROWD`

## S10 — اتاقک (0:44–0:49)
**تصویر:**
```
Low angle static shot of the old teal-lit brick booth at the end of the platform, its metal door slightly open with warm yellow light inside, a single overhead lamp. LEO's trembling black-and-white ink hand reaches into the frame toward the door.
```
**ویدیو:**
```
The overhead lamp flickers and buzzes. LEO's trembling hand reaches slowly toward the door. Then the door creaks open by itself, just an inch. Static camera.
```
**صدا:** `SFX_LAMP_BUZZ` + `SFX_DOOR_CREAK`. قبل از باز شدن در، ۲ ثانیه سکوت

## S11 — خیره شدن و لبخند (0:49–0:55)
**تصویر:**
```
Extreme close-up of MIRA's face in the rain under the orange lamp, calm and expressionless, looking slightly away from the camera. {MIRA description}
```
**ویدیو:**
```
Rain runs down her face. Slowly, without blinking, she turns her head and stares directly into the camera. Then the corners of her mouth slowly stretch into an unnaturally wide grin.
```
> برای این شات عبارت «پلک زدن طبیعی» را **ننویسید**. این شات باید بدون پلک باشد.

**صدا:** `AMB_RAIN_CLOSE` (کم‌کم قطع می‌شود) + زمزمهٔ `VO_MIRA_02` («You came back, Leo.»)

## S12 — خاموشی (0:55–0:58)
**تصویر:**
```
Near-total darkness on a rainy night platform, the last dim glow of a dying orange lamp, faint rain streaks, the silhouette of a girl barely visible.
```
**ویدیو:**
```
The orange lamp flickers twice and goes completely dark. In the blackness, two small deep crimson eyes slowly open and glow. Static camera.
```
> اگر Flow چشم‌ها را درست نساخت، دو نقطهٔ قرمز را در تدوین روی کادر سیاه اضافه کنید.

**صدا:** `SFX_LAMP_POP`، بعد سکوت، بعد `SFX_SUB_DROP`

---

## رفع مشکلات رایج در Flow

| مشکل | راه‌حل |
|---|---|
| کاراکتر رنگ گرفته | جملهٔ `zero color on the character` را اول پرامپت بیاورید. اگر درست نشد، در تدوین اصلاحش کنید (فایل ۰۵) |
| صورت عوض شده | از Frames to Video و همان Ingredientها استفاده کنید و توضیح کاراکتر را کامل کپی کنید |
| دست خراب شده | حرکت دست را ساده‌تر کنید و از کلیپ فقط ۳ تا ۴ ثانیه استفاده کنید |
| حرکت اضافه یا عجیب | تعداد حرکت‌ها را به دو تا کم کنید و از کلمات `slowly` و `then` برای ترتیب استفاده کنید |
| هاشورها می‌لرزند | `stable crosshatching` را تکرار کنید. در تدوین هم لایهٔ Grain بگذارید تا لرزش کمتر دیده شود |
