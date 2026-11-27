<div align="center">

<img src="assets/readme/banner.svg" alt="zeyad@portfolio: ~ — زياد حجازي، مهندس برمجيات" width="100%">

<br>

**بورتفوليو لمطوّر بتصميم التيرمنال / الهاكر.**
HTML و CSS و JavaScript عادي. من غير build ومن غير مكتبات.

<br>

![HTML5](https://img.shields.io/badge/HTML5-0b110e?style=flat-square&logo=html5&logoColor=4dff9b)
![CSS3](https://img.shields.io/badge/CSS3-0b110e?style=flat-square&logo=css3&logoColor=4dff9b)
![JavaScript](https://img.shields.io/badge/JavaScript-0b110e?style=flat-square&logo=javascript&logoColor=4dff9b)
![i18n](https://img.shields.io/badge/i18n-EN%20%7C%20AR-0b110e?style=flat-square&labelColor=0b110e&color=ffb454)
![RTL](https://img.shields.io/badge/RTL-ready-0b110e?style=flat-square&color=62d6ff)
![Responsive](https://img.shields.io/badge/responsive-320px%20→%204K-0b110e?style=flat-square&color=4dff9b)
![Dependencies](https://img.shields.io/badge/dependencies-0-0b110e?style=flat-square&color=4dff9b)

[نظرة عامة](#نظرة-عامة) ·
[التشغيل](#التشغيل-السريع) ·
[الهيكل](#هيكل-المشروع) ·
[إزاي بيشتغل](#إزاي-بيشتغل) ·
[التصميم](#التصميم) ·
[التجاوب](#التجاوب-مع-الشاشات) ·
[التعديل](#التعديل) ·
[النشر](#النشر) ·
[التواصل](#التواصل)

[**English ↗**](README.md)

</div>

---

## نظرة عامة

`$ whoami`

<div dir="rtl">

صفحة واحدة لعرض أعمال **زياد أيمن حجازي**، مهندس برمجيات بيشتغل بـ Laravel و Node.js.
فيها نفس أقسام البورتفوليو المعروفة (المقدمة، نبذة، الخبرة، المشاريع، المهارات، التواصل) لكن بشكل جلسة تيرمنال.

| | |
| --- | --- |
| **الثيم** | أخضر فوسفوري على أسود، وخطوط CRT، وفواصل متقطعة زي التيرمنال |
| **اللغات** | English (LTR) وعربي (RTL)، وتقدر تبدّل في أي وقت |
| **الخطوط** | IBM Plex Mono للحروف اللاتينية، و IBM Plex Sans Arabic للعربي |
| **المحتوى** | 3 وظائف، 10 مشاريع، 5 مجموعات مهارات، تواصل، وتحميل السيرة الذاتية |
| **التقنيات** | HTML5 · CSS3 · JavaScript عادي (من غير modules) |
| **الحجم** | حوالي 70 KB كود (HTML و CSS و JS واللغتين)، غير الصورة والخطوط |

</div>

### خريطة الصفحة

```mermaid
flowchart LR
  H["Header<br/>nav · EN/AR · menu"] --> HERO["Hero<br/>typed terminal + portrait"]
  HERO --> T["Tech ticker"]
  T --> A["About<br/>bio + stats"]
  A --> W["Work<br/>git-log timeline"]
  W --> P["Projects<br/>10 terminal cards"]
  P --> S["Skills<br/>5 groups"]
  S --> C["Contact<br/>contact.sh + copy"]
  C --> F["Footer"]
```

### الخط الزمني للخبرة

```mermaid
gantt
  title Jobs and recent projects
  dateFormat YYYY-MM
  axisFormat %Y
  section Jobs
  Pixbyte - Full Stack     :2024-04, 2024-11
  Dotbytes - Laravel       :2024-06, 2025-03
  Barmagli - Backend       :2025-03, 2026-03
  section Projects
  JPRR Journal Platform    :2026-03, 2026-10
  ScopeLock                :2026-05, 2026-11
```

### المشاريع حسب التقنية الأساسية

```mermaid
pie showData
  title 10 projects
  "Laravel / PHP" : 5
  "React" : 2
  "Node / Express" : 1
  "Electron" : 1
  "Website" : 1
```

---

## التشغيل السريع

`$ ./run.sh`

```bash
# 1. افتح الملف مباشرة
open index.html            # macOS
xdg-open index.html        # Linux
start index.html           # Windows

# 2. أو سيرفر محلي
python3 -m http.server 8000     # http://localhost:8000

# 3. أو Node
npx serve .
```

> [!TIP]
> مفيش ES modules، فالموقع بيشتغل كمان لو فتحته من الجهاز مباشرة (`file://`).

---

## هيكل المشروع

`$ tree .`

```text
portfolio/
├── index.html                  الملف الرئيسي، كل الـ markup
├── README.md / README.ar.md
└── assets/
    ├── css/
    │   ├── variables.css       الألوان والخطوط والأحجام
    │   ├── base.css            reset والـ body والـ scanlines
    │   ├── layout.css          الهيدر والهيرو والأقسام والـ grids
    │   ├── components.css      نافذة التيرمنال والأزرار والكروت
    │   └── responsive.css      كل الـ breakpoints (بيتحمّل آخر ملف)
    ├── js/
    │   ├── boot.js             بيشتغل في الـ head: علم js واللغة المحفوظة
    │   ├── main.js             تبديل اللغة والقائمة والـ scroll-spy والكتابة
    │   └── i18n/
    │       ├── en.js           النصوص الإنجليزي
    │       └── ar.js           النصوص العربي
    ├── images/                 profile.webp و favicon.svg
    ├── files/                  السيرة الذاتية (PDF)
    └── readme/                 صور الـ README دي
```

### ترتيب التحميل

```mermaid
flowchart LR
  idx(["index.html"])
  subgraph CSS["styles, in this order"]
    direction LR
    v["variables"] --> b["base"] --> l["layout"] --> c["components"] --> r["responsive"]
  end
  subgraph JS["scripts"]
    direction LR
    boot["boot.js<br/>in head"] --> en["en.js"] --> ar["ar.js"] --> main["main.js<br/>defer"]
  end
  idx --> CSS
  idx --> JS
```

<div dir="rtl">

ملف `responsive.css` بيتحمّل آخر واحد قصدًا، عشان الـ media queries بتاعته تقدر تغلب أي حاجة قبله.

</div>

---

## إزاي بيشتغل

### تبديل اللغة (EN / AR)

<div dir="rtl">

كل عنصر قابل للترجمة عنده سمة `data-i18n="key"`. النصوص نفسها في `en.js` و `ar.js`، وملف `main.js` هو اللي بيبدّلها.

</div>

```mermaid
flowchart TD
  A(["Page load"]) --> B["boot.js reads localStorage<br/>sets html lang + dir"]
  B --> C["main.js: applyLanguage(lang)"]
  K(["Click EN / AR button"]) --> C
  C --> D["html lang and dir<br/>ltr or rtl"]
  C --> E["data-i18n<br/>replaces textContent"]
  C --> F["data-i18n-attr<br/>aria-label, alt"]
  C --> G["title + meta description"]
  C --> H["save choice<br/>to localStorage"]
```

<div dir="rtl">

التصميم معتمد على خصائص CSS المنطقية (`margin-inline-start` و `inset-inline-end` وغيرها)، فلما تحوّل لـ RTL الصفحة كلها بتتعكس من غير stylesheet تاني. الأوامر وأسماء الملفات والـ tags بتفضل LTR قصدًا.

</div>

### كتابة الأوامر في الهيرو

```mermaid
stateDiagram-v2
  [*] --> Typing: page load
  Typing --> Reveal: command finished
  Reveal --> Typing: next command
  Reveal --> Idle: last command
  Idle --> [*]
  note right of Typing
    click or key press skips the animation
    prefers-reduced-motion skips it too
  end note
```

<div dir="rtl">

الأوامر التلاتة (`whoami` و `cat role.txt` و `cat intro.txt`) مش مرتبطة بلغة، فالأنيميشن مبيتعادش لما تبدّل اللغة. والمحتوى الحقيقي موجود في الـ HTML من الأول، فمحركات البحث وقارئات الشاشة بتشوفه فورًا.

</div>

---

## التصميم

### الألوان

<img src="assets/readme/palette.svg" alt="لوحة الألوان: الخلفية، الكروت، الحدود، النص الخافت، النص، الأخضر، العنبري، السماوي" width="100%">

<div dir="rtl">

عدّل أي لون منهم في `assets/css/variables.css`.

### الخطوط

| الدور | الخط | ملاحظات |
| --- | --- | --- |
| كل الحروف اللاتينية | IBM Plex Mono | أوزان 400 / 500 / 600 / 700 |
| الحروف العربية | IBM Plex Sans Arabic | بيتاخد لكل حرف من قايمة الخطوط |
| بديل احتياطي | `ui-monospace` و Menlo و Consolas | لو Google Fonts اتحجب |

### التأثيرات

| التأثير | مكانه | بيحترم تقليل الحركة |
| --- | --- | --- |
| Scanlines و vignette | الصفحة كلها، `body::after` | مش متحرك |
| كتابة الأوامر | الهيرو | أيوه، بيعرض النتيجة النهائية فورًا |
| المؤشر الوامض ونقطة الحالة | الهيرو وشريط الصورة | أيوه |
| شريط التقنيات المتحرك | تحت الهيرو | أيوه، بيتحوّل لقايمة |
| تلوين الصورة | صورة الهيرو | مش متحرك، وبيخف عند الـ hover |

</div>

---

## التجاوب مع الشاشات

<img src="assets/readme/breakpoints.svg" alt="شكل الصفحة عند 1600px وأكتر، من 901 لـ 1599px، من 900px ونازل، وعروض الموبايل" width="100%">

<div dir="rtl">

| العرض | اللي بيتغيّر |
| --- | --- |
| `≥ 1600px` | حاوية أعرض وخط أساسي أكبر |
| `≤ 900px` | الهيرو والنبذة فوق بعض، والقائمة بتبقى dropdown، والصورة مربعة |
| `≤ 680px` | تواريخ الخبرة فوق المحتوى، وصفوف التواصل فوق بعض |
| `≤ 400px` | أزرار بعرض كامل وإحصائيات في عمود واحد وهيدر أضيق |
| landscape ارتفاع `< 480px` | مسافات رأسية أقل |
| `hover: none` | تلوين الصورة ثابت، لأن شاشات اللمس مفيهاش hover |

مظبوط كمان: الـ notch وشريط الـ home بـ `env(safe-area-inset-*)`، والإيميلات والروابط الطويلة بـ `overflow-wrap`، وشبكة المشاريع بـ `minmax(min(100%, 26rem), 1fr)` اللي عمرها ما بتعمل overflow على شاشة ضيقة.

</div>

---

## التعديل

`$ vim`

<details>
<summary><b>تغيير نص</b></summary>

<br>

```html
<p data-i18n="about.p1">…</p>
```

<div dir="rtl">

عدّل نفس المفتاح في **الملفين** `assets/js/i18n/en.js` و `assets/js/i18n/ar.js`.

</div>

</details>

<details>
<summary><b>إضافة مشروع</b></summary>

<br>

<div dir="rtl">

1. انسخ بلوك `<article class="card">` في `index.html`.
2. اديله مفاتيح نصوص جديدة، مثلًا `p.myapp.desc` و `p.myapp.b1`.
3. ضيف المفاتيح دي في `en.js` و `ar.js`.

</div>

</details>

<details>
<summary><b>إضافة خبرة عملية</b></summary>

<br>

<div dir="rtl">

انسخ `<li class="entry">` جوه `<ol class="timeline">` وضيف مفاتيحه في ملفي اللغة.

</div>

</details>

<details>
<summary><b>تغيير الألوان</b></summary>

<br>

```css
:root {
  --bg:     #060908;   /* الخلفية          */
  --text:   #cfe8d9;   /* النص             */
  --accent: #4dff9b;   /* الأخضر الفوسفوري */
  --amber:  #ffb454;   /* زر اللغة         */
  --cyan:   #62d6ff;   /* الروابط والأسماء */
}
```

</details>

<details>
<summary><b>إضافة لغة جديدة</b></summary>

<br>

<div dir="rtl">

1. اعمل `assets/js/i18n/xx.js` بنفس المفاتيح.
2. حمّله في `index.html` قبل `main.js`.
3. ضيف الكود في `SUPPORTED` جوه `assets/js/main.js`، واظبط الاتجاه لو اللغة RTL.

</div>

</details>

<details>
<summary><b>تحديث السيرة الذاتية أو الصورة</b></summary>

<br>

<div dir="rtl">

بدّل `assets/files/Zeyad-Hegazy-CV.pdf` و `assets/images/profile.webp` وخلّي أسماء الملفات زي ما هي. لو الصورة الجديدة بقص مختلف، عدّل `object-position` في `.portrait-frame img` (ملف `components.css`).

</div>

</details>

---

## قايمة الجودة

<div dir="rtl">

| | |
| --- | --- |
| ✅ **إمكانية الوصول** | skip link، و focus واضح للكيبورد، و `aria-current` في القائمة، و `aria-expanded` للمنيو، ونص بديل للصورة باللغتين |
| ✅ **الحركة** | كل الأنيميشن بيقف مع `prefers-reduced-motion` |
| ✅ **SEO** | محتوى حقيقي في الـ HTML، وسمة `lang` بتتغيّر مع التبديل، وعنوان ووصف مترجمين |
| ✅ **الأداء** | من غير framework ولا build، وصورة واحدة فوق بـ `fetchpriority="high"` وأبعاد صريحة |
| ✅ **المرونة** | بيشتغل من غير JS (المحتوى بيفضل ظاهر)، ومن غير Google Fonts، ومع حجب `localStorage` |

</div>

---

## النشر

<div dir="rtl">

الموقع static، فأي استضافة static تنفع.

| الاستضافة | الطريقة |
| --- | --- |
| **GitHub Pages** | اعمل push، وبعدها *Settings ← Pages ← Deploy from a branch ← `main` / `(root)`* |
| **Netlify** | اسحب الفولدر على [app.netlify.com/drop](https://app.netlify.com/drop) |
| **Vercel** | `vercel --prod` من فولدر المشروع |

</div>

---

## التواصل

`$ ./contact.sh`

[![Email](https://img.shields.io/badge/Email-zhegazy409%40gmail.com-0b110e?style=for-the-badge&logo=gmail&logoColor=4dff9b)](mailto:zhegazy409@gmail.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-zeyad--hegazy-0b110e?style=for-the-badge&logo=linkedin&logoColor=62d6ff)](https://www.linkedin.com/in/zeyad-hegazy/)
[![GitHub](https://img.shields.io/badge/GitHub-zeyad--heegazy-0b110e?style=for-the-badge&logo=github&logoColor=cfe8d9)](https://github.com/zeyad-heegazy)

<div align="center">

<br>

`exit 0`

</div>
