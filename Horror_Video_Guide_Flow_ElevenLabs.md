# راهنمای ساخت ویدیوی ترسناک سه‌بعدی
## کاراکتر سیاه‌وسفید، دنیای رنگی — با Google Flow و ElevenLabs

این راهنما یک قالب عمومی است و هیچ داستان یا کاراکتر مشخصی ندارد. هر جا `{...}` آمده، متن خودتان را بگذارید.

---

## ۱. هویت بصری

| عنصر | توضیح |
|---|---|
| کاراکترها | سه‌بعدی و کاملاً بی‌رنگ. شیدر کارتونی (Cel-shaded) با خط دور جوهری، هاشور در سایه‌ها، پوست سفید گچی، موی مشکی براق، چشم‌های گرد توخالی با مردمک ریز یا مارپیچی |
| هیولاها | سیاه‌وسفید با همان بافت جوهری: چشم‌های زیاد، دهان پر از دندان، دست‌های کشیده |
| محیط | رنگی و واقع‌گرا، با کیفیت رندر Unreal Engine 5 |
| نور | چراغ‌های نارنجی گرم، سایه‌های سبزآبی سرد، مه حجمی و زمین خیس براق |
| حس کلی | ویدیو همیشه زنده است: باران، مه، چراغ چشمک‌زن، پلک و نفس. هیچ فریمی کاملاً ثابت نیست |

**قانون طلایی:** کاراکتر و هیولا بی‌رنگ‌اند و محیط کاملاً رنگی است. یک نقطهٔ رنگی (مثلاً قرمز) فقط برای تأکید و حداکثر یک بار در هر ویدیو.

---

## ۲. ابزارها و مسیر کار

| مرحله | ابزار |
|---|---|
| تصویر مرجع کاراکتر و لوکیشن، فریم اول هر شات | **Google Flow** (ساخت تصویر) |
| متحرک‌سازی | **Google Flow** (Veo، حالت Frames to Video) |
| افکت، اتمسفر، موسیقی، صدای کاراکتر | **ElevenLabs** |
| تدوین و حذف رنگ از کاراکترها | DaVinci Resolve یا CapCut |

**مسیر کار:**
1. داستان را به شات‌ها بشکنید (بخش ۵).
2. تصاویر مرجع کاراکترها و لوکیشن‌ها را در Flow بسازید (بخش ۳ و ۴).
3. برای هر شات فریم اول را بسازید (بخش ۶).
4. فریم را با Frames to Video متحرک کنید (بخش ۶).
5. صداها را در ElevenLabs بسازید (بخش ۸).
6. تدوین کنید، رنگ را از کاراکترها بگیرید و خروجی بگیرید (بخش ۹).

> نام دکمه‌ها و مدل‌ها در Flow و ElevenLabs ممکن است با به‌روزرسانی عوض شود. منطق کار همین است.

---

## ۳. کاراکترها

### قالب شناسنامهٔ کاراکتر
این متن را برای هر کاراکتر یک بار بنویسید و بعد **کلمه به کلمه و بدون تغییر** در هر پرامپت کپی کنید. عوض شدن حتی یک کلمه ممکن است صورت را تغییر دهد.

```
{NAME}: {age / body type}, {hair: length, color, bangs/cut}, {eyes: shape, pupils}, {face details: shadows, mouth, marks}, {clothing: garment, collar, accessories}. Fully monochrome black-and-white ink style, bold outlines, crosshatched shadows.
```

برای هیولا:
```
{NAME}: {size and body shape}, {eyes: number, type}, {mouth and teeth}, {hands / limbs}. Fully monochrome ink, melting crosshatch texture, ink drips falling from its body.
```

### ساخت تصویر مرجع در Flow
برای هر کاراکتر سه تصویر **جدا** بسازید: نمای روبه‌رو، نمای سه‌رخ و تمام‌قد. از هر پرامپت ۴ نسخه بگیرید و بهترین را در Ingredients/Assets پروژه با نام مشخص ذخیره کنید (مثلاً `REF_{NAME}_front`).

```
A single 3D cel-shaded character rendered as a pure black-and-white horror manga ink drawing, bold black outlines, stable crosshatched shadows, chalk-white skin, glossy jet-black hair, absolutely zero color on the character. {CHARACTER SHEET}. {front view, head and shoulders | three-quarter view | full body standing, neutral pose}. Plain flat mid-grey background, even soft lighting, sharp detail, consistent design.
```

**چک‌لیست:**
- [ ] هیچ رنگی روی کاراکتر نیست، حتی رنگ پوست
- [ ] جزئیات کلیدی (مو، چشم، لباس) دقیقاً مثل شناسنامه است
- [ ] پس‌زمینه ساده است و چیز اضافه ندارد

---

## ۴. لوکیشن‌ها

برای هر لوکیشن یک تصویر مرجع بدون کاراکتر بسازید (۹:۱۶) و با نام `LOC_{NAME}` ذخیره کنید.

```
Vertical cinematic film still, photorealistic full-color Unreal Engine 5 environment, no people. {LOCATION DESCRIPTION}. Warm sodium-orange lamps against cold teal-green shadows, {rain / fog / moonlight}, volumetric fog, wet reflective ground, ray-traced reflections, 35mm anamorphic lens, subtle film grain.
```

**نمونه لوکیشن‌ها (از عکس‌های مرجع):**
- `An abandoned night train platform in heavy rain, an old rusted green passenger train with half-open doors and faded teal graffiti`
- `An old teal-lit brick booth at the end of a rainy platform, metal door slightly open with warm yellow light inside`
- `A wet forest road at night, a huge glowing full moon behind dark trees, a rusty triangular wolf warning sign`

---

## ۵. شکستن داستان به شات

- **مدت:** برای یک Short سی تا شصت ثانیه‌ای، ۸ تا ۱۲ شات ۳ تا ۶ ثانیه‌ای کافی است. کلیپ‌های Veo معمولاً ۸ ثانیه‌اند و در تدوین کوتاه می‌شوند.
- **یک شات، یک کار:** هر شات فقط یک عمل و یک احساس دارد و حداکثر **۲ تا ۳ حرکت**.
- **قلاب:** دو ثانیهٔ اول باید چیزی عجیب باشد، مثل کلوزآپ چشم یا خیره شدن به دوربین. با نمای باز شروع نکنید.
- **ساختار ترس:** سکوت و حرکت آرام، بعد یک نشانه (صدا یا سایه)، بعد تأخیر، بعد شوک. هرچه سکوت طولانی‌تر باشد، شوک قوی‌تر است.
- **ترتیب نماها:** اول نمای باز برای نشان دادن مکان، بعد مدیوم و کلوزآپ برای احساس.

**جدول شات‌ها (قالب):**

| شات | زمان در تدوین | نما | حرکت دوربین | Ingredients | صداها |
|---|---|---|---|---|---|
| S01 | 0:00–0:03 | {ECU / CU / MS / WS} | {static / dolly-in / tracking} | {REF_..., LOC_...} | {AMB_..., SFX_..., VO_...} |
| S02 | ... | ... | ... | ... | ... |

---

## ۶. پرامپت‌های Google Flow

### روش کار برای هر شات
1. **ساخت فریم اول:** پرامپت تصویر = `STYLE_IMAGE` + توضیح شات. تصاویر مرجع کاراکتر و لوکیشن را به‌عنوان Ingredient بدهید. ۴ نسخه بسازید.
2. **چک کردن فریم:** کاراکتر کاملاً سیاه‌وسفید باشد و محیط رنگی.
3. **متحرک‌سازی:** حالت **Frames to Video** را انتخاب کنید و فریم را Start Frame بگذارید. پرامپت ویدیو = **فقط حرکت** + `STYLE_LOCK`.
4. **نسخه‌ها:** از هر شات ۲ تا ۴ نسخه بسازید. برای تست مدل سریع (Fast) و برای نسخهٔ نهایی کیفیت بالا (Quality).
5. **تنظیمات:** نسبت تصویر **۹:۱۶** باشد. صدای Veo در تدوین قطع می‌شود، چون صدای نهایی از ElevenLabs است.

> Flow کادر Negative Prompt ندارد. برای همین به جای «نه به X» آنچه را **می‌خواهید** صریح بنویسید. `STYLE_LOCK` همین کار را می‌کند.

### `STYLE_IMAGE` (اول هر پرامپت تصویر)
```
Vertical 9:16 cinematic film still. The characters are 3D cel-shaded figures rendered as pure black-and-white horror manga ink drawings: bold black outlines, stable crosshatched shadows, chalk-white skin, glossy jet-black hair, absolutely zero color on any character or creature, unaffected by the colored lights. The environment is photorealistic and full color, Unreal Engine 5 quality, warm sodium-orange lamps against cold teal-green shadows, rain, volumetric fog, wet reflective ground, 35mm anamorphic lens, shallow depth of field, subtle film grain.
```

### قالب پرامپت تصویر
```
{STYLE_IMAGE} {shot size and angle} of {who / what}, {where}, {pose and expression at the first moment}, {key lighting detail}. {CHARACTER SHEET}
```

### قالب پرامپت ویدیو (فقط حرکت)
```
{living-world motion}. {character motion 1}. Then {character motion 2}. {camera move}. {STYLE_LOCK}
```

### `STYLE_LOCK` (آخر هر پرامپت ویدیو)
```
Characters and creatures stay pure black-and-white ink with stable crosshatching and zero color throughout the shot; the environment stays full-color and photorealistic. Smooth, slow, natural, lifelike motion; consistent faces and hands with five fingers. Only ambient sound, no music, no speech, no text on screen.
```

> برای شاتی که کاراکتر باید **بدون پلک زدن** خیره شود، هیچ عبارتی دربارهٔ پلک زدن طبیعی ننویسید.

---

## ۷. کتابخانهٔ حرکت

هر بار ۲ تا ۳ مورد انتخاب کنید و ترتیبشان را با کلمات `slowly`، `then` و `suddenly` مشخص کنید.

### چهره
| احساس | عبارت |
|---|---|
| آرامش ترسناک | `blank stare, slow blinks, barely moving lips, head slowly tilting sideways` |
| ترس آرام | `eyes slowly widening, pupils shrinking, lower lip trembling, shallow fast breathing` |
| وحشت | `mouth dropping open in a silent scream, eyebrows shooting up, eyes shaking` |
| لبخند ترسناک | `corners of the mouth slowly stretching into an unnaturally wide grin, eyes not blinking` |
| شک | `eyes darting left and right, brows furrowing, holding breath` |
| خیره به دوربین | `slowly turning head to stare directly into the camera, eyes locked, no blinking` |

### دست
| حالت | عبارت |
|---|---|
| اضطراب | `trembling hand pressed against the chest` |
| لمس | `hand slowly reaching out, fingertips trembling` |
| پنهان شدن | `covering mouth with both shaking hands` |
| عصبی بودن | `fingers nervously twisting and interlocking` |
| دست هیولا | `long multi-jointed ink fingers slowly creeping over the character's shoulder` |

### بدن
- `chest rising and falling with heavy breathing`
- `slow step backward, weight shifting`
- `shoulders flinching at a sudden sound`
- `hair and clothes moving gently in the wind and rain`

### دنیای زنده
- `rain streaks falling diagonally, splashing in puddles`
- `volumetric fog rolling slowly across the ground`
- `street lamp flickering and buzzing`
- `dust particles floating in light beams`
- `puddle reflections rippling`
- `leaves and debris blown by the wind`
- `distant lights passing, shadows sweeping the walls`
- `clouds slowly covering the moon`

### دوربین
| حرکت | کاربرد |
|---|---|
| `slow dolly-in` | بالا بردن تنش و نزدیک شدن به صورت |
| `tracking shot from behind` | حس تعقیب شدن |
| `low angle looking up` | بزرگ و تهدیدآمیز نشان دادن هیولا |
| `slow rack focus to the background` | آشکار کردن چیزی پشت کاراکتر |
| `extreme close-up on the eyes` | لحظهٔ شوک |
| `subtle handheld drift` | حس واقعی و ناآرام |
| `static locked-off shot` | سکوت قبل از شوک |

---

## ۸. صدا با ElevenLabs

در ویدیوی ترسناک نصف ترس از صداست.

| بخش ElevenLabs | کاربرد |
|---|---|
| **Sound Effects** | افکت‌ها و اتمسفرها. مدت را دستی تنظیم کنید و برای اتمسفرها Loop را روشن کنید |
| **Music** | یک صدای بم و کشدار (درون) بی‌کلام برای کل ویدیو |
| **Voice Design + Text to Speech (v3)** | صدای کاراکترها |

از هر صدا ۳ تا ۴ نسخه بسازید و بهترین را با نام مشخص ذخیره کنید (`AMB_...`، `SFX_...`، `VO_...`).

### قالب پرامپت افکت
```
{what makes the sound}, {how: slow / sudden / distant / close}, {surface or space}, {mood: eerie / tense / ominous}
```

### کتابخانهٔ صداهای ترسناک
| نوع | پرامپت |
|---|---|
| باران نزدیک | `Close heavy rain falling, intimate dripping water, no thunder, no music` |
| باران در فضای باز | `Heavy night rain on an empty outdoor space, splashing on wet asphalt and metal, distant electric hum` |
| جنگل شب | `Quiet forest at night, cold wind through trees, rustling leaves, eerie stillness` |
| ضربهٔ درون | `Deep cinematic horror drone hit with a low sub-bass swell` |
| سکوت پرتنش | `Very quiet high-pitched ringing tone, tense silence` |
| شوک (Jump scare) | `Sudden horror stinger, distorted strings screech with a loud impact, then cut to silence` |
| چراغ | `Old street lamp buzzing and flickering, electric crackle` |
| خاموش شدن چراغ | `Electric lamp flickering twice then popping off, sudden silence` |
| در | `Heavy old metal door slowly creaking open by itself` |
| زمزمه‌ها | `Many overlapping unintelligible creepy whispers, layered, horror` |
| چکه | `Thick black liquid dripping slowly onto a wet surface` |
| مفصل‌ها | `Long bony fingers slowly bending, joints cracking and creaking` |
| ضربهٔ بم پایانی | `Deep cinematic sub-bass drop, ominous, ending in silence` |

### موسیقی
```
Instrumental dark ambient horror score, {duration} seconds. Slow evolving low drone, distant detuned music-box notes, sparse eerie high strings, no drums, no vocals. Very slow build of tension, ending abruptly into silence.
```

### صدای کاراکتر
**قالب Voice Design:**
```
{age and gender}, {voice texture: soft / breathy / trembling / hollow}, {emotion}, speaks in a {slow / nervous} {whisper / voice}, close-mic.
```

**Text to Speech v3:** با تگ‌هایی مثل `[whispers]`، `[gasps]`، `[heavy breathing]` و `[trembling]` احساس را مشخص کنید. برای زمزمه‌ها پایداری صدا (Stability) را پایین‌تر بگذارید. در ویدیوی ترسناک دیالوگ کم و زمزمه‌ای بهتر جواب می‌دهد.

### سطح صداها در میکس
| لایه | سطح تقریبی |
|---|---|
| دیالوگ و زمزمه | بلندترین لایه، همیشه واضح |
| افکت‌های شوک | هم‌سطح دیالوگ یا کمی بلندتر |
| اتمسفرها | ‎-۱۲ تا ‎-۱۸ دسی‌بل پایین‌تر از دیالوگ |
| موسیقی | ‎-۱۸ تا ‎-۲۴ دسی‌بل پایین‌تر از دیالوگ |
| بلندی نهایی | حدود ‎-14 LUFS، بدون کلیپ شدن صدا |

---

## ۹. تدوین، حذف رنگ و خروجی

### تنظیمات پروژه
- تایم‌لاین **۱۰۸۰×۱۹۲۰** (عمودی)، با همان فریم‌ریت کلیپ‌های Flow
- صدای Veo را برای همهٔ کلیپ‌ها **Mute** کنید
- بیشتر برش‌ها مستقیم (Cut) باشند. قبل از شوک از سیاهی کوتاه یا سکوت استفاده کنید

### حذف رنگ از کاراکترها (مهم‌ترین مرحله)
نور رنگی محیط تقریباً همیشه کمی روی کاراکتر رنگ می‌اندازد. این رنگ باید در **کل شات** صفر شود.

**DaVinci Resolve (رایگان):**
1. به صفحهٔ Color بروید و یک Node جدید بسازید.
2. دور کاراکتر یک **Power Window** بکشید و با **Tracker** آن را در کل شات دنبال کنید.
3. لبه‌های Window را نرم کنید (Softness) و مقدار **Saturation = 0** بگذارید.
4. اگر Window روی محیط هم افتاده، از منحنی **Hue vs Sat** استفاده کنید و فقط نارنجی و سبزآبی را پایین بیاورید.

**DaVinci Resolve Studio (پولی):** ابزار **Magic Mask** کاراکتر را خودکار جدا می‌کند. آن را Track کنید و Saturation را صفر کنید.

**CapCut:** با ابزار جداکردن خودکار کاراکتر (Remove Background) یک نسخهٔ بدون رنگ از کاراکتر روی کلیپ اصلی بیندازید.

### ظاهر نهایی
- **Film Grain** ملایم. کمک می‌کند لرزش هاشورها کمتر دیده شود.
- **Vignette** (تیره کردن گوشه‌ها)
- سیاه‌های عمیق، بدون از دست رفتن جزئیات سایه‌ها

### خروجی
- H.264، رزولوشن **۱۰۸۰×۱۹۲۰**، صدای AAC با ۴۸ کیلوهرتز
- قبل از خروجی کامل، ۱۰ ثانیه تست بگیرید

---

## ۱۰. رفع مشکلات

| مشکل | راه‌حل |
|---|---|
| کاراکتر رنگ گرفته | جملهٔ `zero color on the character` را اول پرامپت بیاورید و در تدوین رنگ را صفر کنید |
| محیط هم سیاه‌وسفید شده | `full-color photorealistic environment` را تکرار کنید و رنگ‌ها را اسم ببرید (نارنجی، سبزآبی) |
| صورت عوض شده | از Frames to Video و همان Ingredientها استفاده کنید و شناسنامهٔ کاراکتر را کامل کپی کنید |
| صورت بی‌روح است | حرکت صورت را دقیق بنویسید (پلک، لرزش لب) و نما را نزدیک‌تر کنید |
| دست خراب شده | فقط یک حرکت دست بنویسید و شات را کوتاه‌تر کنید |
| حرکت لرزان یا عجیب است | `smooth, slow motion` اضافه کنید و تعداد حرکت‌ها را کم کنید |
| هاشورها می‌لرزند | `stable crosshatching` را تکرار کنید و در تدوین Grain بگذارید |
| محیط مرده است | حداقل دو عنصر زنده اضافه کنید، مثلاً باران و چراغ چشمک‌زن |
| هیولا بامزه شده | از کلماتی مثل `unsettling`، `dripping` و `impossible grin` استفاده کنید |

## چک‌لیست قبل از انتشار
- [ ] کاراکترها در همهٔ شات‌ها بی‌رنگ و یکسان‌اند
- [ ] در هر شات حداقل یک چیز زنده حرکت می‌کند
- [ ] دو ثانیهٔ اول قلاب دارد
- [ ] صدا و شوک‌ها دقیقاً هماهنگ‌اند و هیچ صدایی از Veo باقی نمانده
- [ ] دیالوگ‌ها واضح‌اند و صدا کلیپ نمی‌کند
- [ ] فایل خروجی ۱۰۸۰×۱۹۲۰ و عمودی است
