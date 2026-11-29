# ۰۲ — کاراکترها و تصاویر مرجع در Google Flow

> **قانون طلایی:** توضیح هر کاراکتر را **کلمه به کلمه و بدون تغییر** در هر پرامپت کپی کنید.

## توضیح کاراکترها (ثابت)

**MIRA**
```
MIRA: a pale teenage girl, long straight jet-black hair with sharp blunt bangs, large round hollow white eyes with tiny black pupils, dark ink shadows under the eyes, small expressionless mouth, thin neck. Wears a dark school uniform dress with a white collar and a thin black ribbon tie, short puffed sleeves. Fully monochrome black-and-white ink style, bold outlines, crosshatched shadows.
```

**LEO**
```
LEO: a thin pale boy around 12, short messy black bowl-cut hair, wide terrified white eyes with pinpoint pupils, open-mouthed frightened expression, sweat drops on forehead. Wears a loose light shirt and a striped scarf over one shoulder. Fully monochrome black-and-white ink style, bold outlines, crosshatched shadows.
```

**THE WATCHER**
```
THE WATCHER: a towering shapeless ink creature made of dripping black-and-white strokes, dozens of round staring eyes with spiral irises scattered over its body, a huge mouth full of long needle teeth stretched into an impossible grin, long bony fingers with too many joints. Fully monochrome ink, melting crosshatch texture, ink drips falling from its body.
```

---

## مرحلهٔ ۱: ساخت تصاویر مرجع در Flow

در Flow یک پروژهٔ جدید بسازید و بخش ساخت تصویر را باز کنید. نسبت تصویر را برای کاراکترها **۱:۱** یا **۹:۱۶** بگذارید.
از هر پرامپت ۴ نسخه بسازید، بهترین را انتخاب کنید و در بخش Ingredients/Assets پروژه با نام مشخص ذخیره کنید.

> نام دکمه‌ها و مدل‌ها در Flow ممکن است با به‌روزرسانی عوض شود. منطق کار همین است: یک تصویر مرجع ثابت برای هر کاراکتر و هر لوکیشن.

### کاراکترها (هر نما جدا ساخته شود)

برای هر کاراکتر **سه تصویر** بسازید: `front view`، `three-quarter view` و `full body`.

```
A single 3D cel-shaded character rendered as a pure black-and-white horror manga ink drawing, bold black outlines, stable crosshatched shadows, chalk-white skin, glossy jet-black hair, absolutely zero color on the character. {CHARACTER DESCRIPTION}. {front view, head and shoulders | three-quarter view | full body standing, neutral pose}. Plain flat mid-grey background, even soft lighting, sharp detail, consistent design.
```

نام فایل‌ها:
`REF_MIRA_front`، `REF_MIRA_34`، `REF_MIRA_full`، `REF_LEO_front`، `REF_LEO_34`، `REF_LEO_full`، `REF_WATCHER_full`

**چک‌لیست تصویر مرجع:**
- [ ] هیچ رنگی روی کاراکتر نیست، حتی رنگ پوست
- [ ] چشم‌ها سفید و توخالی‌اند و مردمک ریز دارند
- [ ] چتری MIRA صاف و تیز است. موی LEO کاسه‌ای و شالش راه‌راه است
- [ ] پس‌زمینه ساده است و چیز اضافه ندارد

### لوکیشن‌ها (بدون کاراکتر، ۹:۱۶)

**`LOC_PLATFORM`**
```
Vertical cinematic film still, photorealistic full-color Unreal Engine 5 environment, no people. An abandoned night train platform in heavy rain. An old rusted green passenger train with half-open doors and faded teal graffiti on its side stands on the left. Warm sodium-orange lamps glow above the wet asphalt, cold teal-green shadows, volumetric fog drifting along the tracks, ray-traced puddle reflections, 35mm anamorphic lens, subtle film grain.
```

**`LOC_BOOTH`**
```
Vertical cinematic film still, photorealistic full-color Unreal Engine 5 environment, no people. An old brick booth at the end of a rainy night train platform, lit by cold teal light, its metal door slightly open with warm yellow light inside, a single overhead lamp, wet concrete, fog, low camera angle, 35mm anamorphic lens, subtle film grain.
```

**`LOC_FOREST_ROAD`**
```
Vertical cinematic film still, photorealistic full-color Unreal Engine 5 environment, no people. A wet forest road at night, a huge glowing full moon behind dark trees, a rusty triangular wolf warning sign at the roadside, low fog over the asphalt, puddles reflecting the cold moonlight, leaves on the ground, 35mm anamorphic lens, subtle film grain.
```
