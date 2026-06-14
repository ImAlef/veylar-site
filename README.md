# ANITA TECHNOLOGY — VEYLAR Site

سایت معرفی استودیوی بازی‌سازی انیتا تکنولوژی و بازی کارتی فانتزی **VEYLAR: Rise of Shadows**.

ساخته‌شده با Vite + React + TypeScript، انیمیشن با CSS/Canvas، تم نئونی بنفش/آبی/قرمز، RTL فارسی.

## اجرا
```bash
npm install
node scripts/prepare-assets.mjs   # کپی آرت کارت‌ها/اسکرین‌شات‌ها از ../Reference به public/
npm run dev                        # محیط توسعه
npm run build                      # خروجی production در dist/
npm run preview                    # پیش‌نمایش build
```

## صفحات
- `/` خانه — هیرو سینمایی، آمار، معرفی استودیو، حالت‌های بازی، چرخه نگه‌داشت
- `/game` معرفی کامل بازی VEYLAR (محتوا از Veylar-Present.pdf)
- `/cards` گالری ۱۰۰+ کارت در ۶ فکشن با انیمیشن پخش‌شدن و تیلت ۳بعدی
- `/contact` اطلاعات تماس

## اطلاعات تماس
در `src/data/site.ts` نگه‌داری می‌شود و دقیقاً مطابق سایت قبلی است (تغییر داده نشده).

## مدیای AI
`public/gen/hero-bg.png` با MCP Higgsfield ساخته شده. برای افزودن ویدیو/مدل ۳بعدی به شارژ کردیت Higgsfield نیاز است.

## دیپلوی
خروجی `dist/` استاتیک است؛ روی Netlify/Vercel/هر هاست استاتیک قابل آپلود است.
فایل‌های `_redirects` و `vercel.json` برای routing سمت کلاینت (SPA) قرار داده شده‌اند.
