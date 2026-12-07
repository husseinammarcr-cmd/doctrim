# تشغيل AdSense على DocTrim — شنو جاهز وشنو أحتاج منك

الحالة: **الدومين `doctrim.com` حي، والكود منشور عليه. المتبقي: معرّفات حساب AdSense.**

### حقائق مقاسة (بعد الربط)
- `https://doctrim.com/` و`/compress-pdf` و`/blog` → `<link rel="canonical">` على `doctrim.com` (فحص curl).
- `www.doctrim.com` → 301 إلى الـapex بقاعدة Cloudflare (مع الحفاظ على الـquery).
- `robots.txt` يعلن `Sitemap: https://doctrim.com/sitemap.xml`، والـsitemap فيه **82** عنوان.
- 82 عنوان أُرسلت لـ**IndexNow** (Bing/Yandex/Seznam) → رد `202 Accepted`.
- `test-meta`: **82 routes clean** (title/description/canonical/hreflang/json-ld لكل مسار).
- `ads.txt` **غير منشور** — ينتظر `ADSENSE_PUB`.


---

## ١) شنو صار بالكود (منجز)

| الشي | الملف | الحالة |
|---|---|---|
| مكتبة AdSense (تتحمّل مرة وحدة، وبس إذا موجود client id) | `src/lib/ads.ts` | ✅ |
| وحدة إعلان قابلة للاستخدام بأي صفحة | `src/components/AdSlot.tsx` | ✅ |
| وحدة إعلان تحت كل أداة (27 صفحة) | `src/pages/ToolPage.tsx` | ✅ |
| وحدة إعلان فوق متن كل مقال | `src/pages/BlogPost.tsx` | ✅ |
| ads.txt يتولّد تلقائياً من `ADSENSE_PUB` | `scripts/gen-ads.mjs` | ✅ |
| robots.txt بالدومين الجديد تلقائياً | `scripts/gen-ads.mjs` | ✅ |
| الدومين من متغير واحد `SITE_URL` (بدل 1161 موضع ثابت) | `scripts/gen-sitemap.mjs`, `gen-meta.mjs`, `src/lib/seo.ts` | ✅ |
| تحقق Search Console تلقائي من `VITE_GSC_TOKEN` | `vite.config.ts` | ✅ |
| سياسة الخصوصية: إعلانات + DoubleClick + opt-out + consent | `src/pages/Privacy.tsx` | ✅ (موجودة من قبل) |

**اختبار فعلي:** build بالدومين الوهمي → 82 عنوان sitemap، `ads.txt` صحيح، ميتا التحقق ظهرت بالـ`index.html`، والموقع يفتح بلا أخطاء (console = 0 errors). وبلا متغيرات → صفر إعلانات، صفر طلبات لـGoogle.

---

## ٢) شنو أرسل لي (بالترتيب)

1. **اسم الدومين** اللي شريته (وإذا تحب أختارلك اسم قبل الشراء، قلّي).
2. **AdSense publisher ID**: يبدي بـ `ca-pub-...` (من AdSense → Account → Settings → Account information).
3. **Ad unit slot ID** (رقم 10 خانات): أنشئ وحدتين — وحدة "In-article" ووحدة "Display" — من AdSense → Ads → By ad unit.
4. **Search Console token** (اختياري بس مهم): الميتا `<meta name="google-site-verification" content="...">` — أرسل القيمة بس.
5. تأكيد إنك ضفت الدومين بـCloudflare (Nameservers) — أو أضيفه أنا عبر الـAPI إذا الـzone موجود بحسابك.

---

## ٣) الخطوات بالترتيب (شنو تسوي أنت)

1. اشترِ الدومين (Namecheap/Cloudflare Registrar — الأرخص عادة).
2. ضيف الدومين على Cloudflare (Free plan) وغيّر الـnameservers عند المسجّل.
3. Cloudflare Pages → مشروع `doctrim` → **Custom domains → Add** → الدومين (+ `www`).
4. AdSense → **Sites → Add site** → الدومين → اختر التحقق بـ**ads.txt snippet** (أسهل من الميتا).
5. أرسل لي الأرقام (٢ و٣ فوق) — أضبط متغيرات البيئة على Cloudflare Pages وأطلق النشر.
6. Search Console → أضف الدومين → أرسل الـsitemap.

## ٤) متغيرات البيئة اللي أضبطها على Cloudflare Pages

```
SITE_URL=https://YOUR-DOMAIN
VITE_SITE_URL=https://YOUR-DOMAIN
ADSENSE_PUB=pub-XXXXXXXXXXXX
VITE_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXX
VITE_ADSENSE_SLOT_TOOL=XXXXXXXXXX
VITE_ADSENSE_SLOT_ARTICLE=XXXXXXXXXX
VITE_GSC_TOKEN=xxxxxxxxxxxxxxxx
```

---

## ٥) القيد الحقيقي: القبول والمحتوى

- AdSense يقبل المواقع اللي عندها **محتوى أصلي كافي**. عندك 27 صفحة أداة + 7 مقالات + 41 صفحة عربية — بس صفحات الأدوات لحالها رقيقة (thin) بعين المراجع.
- الخطة: 8–10 مقالات إضافية (كل واحدة تخدم أداة: "كيف تصغّر PDF للحكومة"، "تحويل صور لهوية إلكترونية"…) — أكتبها أنا، وأنت تراجع 10 دقائق.
- الوقت المتوقع للقبول: **2–4 أسابيع** بعد الإرسال.
- الترافيك هو المتغير الوحيد بعد القبول: RPM للزائر الأمريكي/الأوروبي 8–22$، للعربي/العراقي 0.5–3.5$.
