# اكتشف قهوتك — نكهة المشروب

موقع ثابت (HTML وCSS وJavaScript داخل `public/index.html`) بدون أي مكتبات خارجية.

## هيكل المشروع
```
public/            ← ملفات الموقع كما هي (مطابقة للنسخة المعتمدة)
  index.html       ← الصفحة كاملة: التصميم (CSS) والاختبار (JavaScript) وبيانات المحاصيل والأدوات
  logo.webp        ← شعار المتجر
  favicon.ico      ← أيقونة تبويب المتصفح (من شعار المتجر)
  apple-touch-icon.png ← أيقونة الموقع عند إضافته لشاشة الجوال
  og-image.jpg     ← صورة المعاينة عند مشاركة الرابط (واتساب، Google، X)
  fonts/           ← خطوط Amiri وVazirmatn وPingAR LT
  img/             ← صور الواجهة والأسئلة، img/s و img/p صور المنتجات
scripts/build.mjs  ← يتحقق أن كل صورة وخط موجود ثم ينسخ public إلى dist ويولّد robots.txt و sitemap.xml
scripts/serve.mjs  ← خادم معاينة محلي
package.json       ← أوامر التشغيل والبناء (لا توجد مكتبات للتثبيت)
vercel.json        ← إعدادات Vercel: البناء npm run build والمخرجات dist
```

## التشغيل محلياً (اختياري، يحتاج Node.js 18 أو أحدث)
```
npm run build
npm start          ← افتح http://localhost:3000
```

## النشر على Vercel
الإعدادات جاهزة في `vercel.json`، فلا تغيّر شيئاً في شاشة الإعدادات:
- Framework Preset: Other
- Build Command: `npm run build`
- Output Directory: `dist`

لإضافة رابط الموقع إلى sitemap.xml تلقائياً يستخدم البناء متغير Vercel `VERCEL_PROJECT_PRODUCTION_URL`.
وعند ربط دومين خاص يمكن إضافة متغير بيئة `SITE_URL` (مثل https://coffee.drinks-aroma.com).

وسوم المشاركة في index.html تحتوي %SITE_URL%، ويستبدلها البناء بالرابط الكامل للموقع حتى تظهر صورة المعاينة في واتساب.

## عدّاد من أكمل الاختبار
- `api/quiz-count.js` دالة Vercel: `GET` يرجع العدد، `POST` يزيده واحداً (مرة واحدة لكل زيارة).
- يحتاج قاعدة Upstash Redis مربوطة بالمشروع: Vercel → المشروع → Storage → Upstash for Redis (مجاني) → Connect. تضاف المتغيرات `KV_REST_API_URL` و`KV_REST_API_TOKEN` تلقائياً، ثم Redeploy.
- قبل الربط يبقى العدّاد مخفياً في الصفحة.
