<div dir="rtl">

# 🧪 منافسه ۲ — نسخهٔ آزمایشی (Sandbox) 🌙

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?logo=next.js" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-149ECA?logo=react" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Prisma-SQLite-2D3748?logo=prisma" alt="Prisma" />
  <img src="https://img.shields.io/badge/status-sandbox-orange" alt="Sandbox" />
</p>

> ⚠️ نسخهٔ **مستقل و کامل** پلتفرم «منافسه» برای آزمایش ایده‌ها و تغییرات بزرگ.
> هر چیزی اینجا خراب یا شکست بخورد، به **منافسهٔ اصلی هیچ آسیبی نمی‌زند** — دو سیستم کاملاً جدایند. 🛡

🌐 **سایت اصلی:** [monafaseh.vodda.ir](https://monafaseh.vodda.ir) · 📦 **ریپوی اصلی:** [Mhabib70/monafaseh](https://github.com/Mhabib70/monafaseh) · 👤 **مالک:** Mhabib70

## 🆕 آخرین به‌روزرسانی (نوامبر ۲۰۲۶)

- 📸 **snapshot کامل production (۱۷ نوامبر ۲۰۲۶)** — همهٔ قابلیت‌های زندهٔ منافسه تا این تاریخ داخل این نسخه است، شامل پروفایل اینستاگرامی، لوگوی برند v2 و آیکون‌های جدید PWA

## ✨ قابلیت‌ها (تمام امکانات منافسه)

- 🎙 **محافل زندهٔ تلاوت** — نوبت‌دهی خودکار بین حاضران، نمایش همزمان متن قرآن، صدا و تصویر (WebRTC/Jitsi)
- ⚔️ **چالش رقابت آنلاین** — رقابت ۱به‌۱ بین قاریان
- 🏅 **احراز قاری با تیک‌های سطح‌بندی** — 🥉 برنزی (استانی) / 🥈 نقره‌ای (کشوری) / 🥇 طلایی (بین‌المللی)
- 👤 **پروفایل اینستاگرامی هر قاری** — گالری تصاویر (فشرده‌سازی خودکار)، شبکه‌های اجتماعی، مدارج، آمار
- 💼 **جلسات خصوصی پولی** — قاری قیمت می‌گذارد، دانشجو با امتیاز رزرو می‌کند، تسویهٔ بانکی
- 💳 **خرید امتیاز** — درگاه سامان کیش (SEP شاپرک، توکن‌محور) + حمایت مالی
- 💬 **تالار گفتگو** با پیام صوتی
- 📰 **فید اجتماعی** + بلاگ
- 📱 **PWA** — نصب روی گوشی با لوگوی اختصاصی + تم روشن/تاریک
- 🛡 **پنل ادمین** — احراز قاریان، پرداخت‌ها، تسویه

## 🏗 تکنولوژی

| لایه | ابزار |
| --- | --- |
| 🖥 فرانت‌اند | Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · shadcn/ui · Zustand |
| ⚙️ بک‌اند | API Routes · NextAuth + bcryptjs |
| 🗄 دیتابیس | SQLite + Prisma ORM (۲۶ مدل) |
| 🎥 رسانهٔ زنده | WebRTC / Jitsi |
| 💳 پرداخت | درگاه سامان کیش — `src/lib/payment/` |

## 🚀 راه‌اندازی

```bash
npm install
npx prisma generate
npx prisma db push
cp .env.example .env   # و مقادیر را تنظیم کنید
npm run dev
```

سپس 🌐 `http://localhost:3000`

## 🗂 ساختار

```
src/app/          صفحات و API (App Router)
src/components/   کامپوننت‌های UI
src/lib/payment/  درگاه سامان کیش (token → callback → verify)
prisma/           اسکیمای دیتابیس (SQLite)
public/icons/     آیکون‌های PWA (نسخه v2)
```

## 🧪 نحوهٔ آزمایش

- ✅ این ریپو کاملاً مستقل است: هر تغییری را اینجا کامیت کنید و تست کنید
- 🔁 اگر آزمایش موفق بود، تغییرات را به اطلاع منافسهٔ اصلی برسانید تا ادغام شود
- 🔒 هرگز فایل‌های `.env` واقعی، `db/` و `public/uploads/` کامیت نشوند (gitignore آماده است)

</div>

---

<div dir="ltr">

## 🌍 English Summary

**Monafaseh 2** — a fully independent **experimental sandbox** of the Monafaseh Quran recitation & competition platform. Breaking things here never affects the production site ([monafaseh.vodda.ir](https://monafaseh.vodda.ir)) or the [main repo](https://github.com/Mhabib70/monafaseh).

- 📸 Built from a **full production snapshot (Nov 17, 2026)** — every live feature is included: live WebRTC/Jitsi recitation circles with automatic turn-taking, 1-on-1 competitions, tiered reciter verification (bronze/silver/gold), Instagram-style profiles, paid private master sessions with bank settlement, Saman Kish (SEP) credit payments, voice-message lounges, social feed + blog, installable PWA and an admin panel.
- 🧱 **Stack:** Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · shadcn/ui · Prisma + SQLite (26 models) · NextAuth.
- 🧪 **Workflow:** commit & test freely here → if the experiment succeeds, propose it for merge into the main platform. Never commit real `.env`, `db/` or `public/uploads/`.

**Quick start:** `npm install` → `npx prisma generate && npx prisma db push` → `cp .env.example .env` → `npm run dev` → http://localhost:3000

</div>
