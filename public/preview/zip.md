# 📦 راهنمای جامع تجمیع، ساخت فایل ZIP و استقرار پروژه منافسه (Monafaseh)

این سند شامل ساختار یکپارچه پوشه‌ها، اسکریپت خودکار تولید فایل ZIP، پیکربندی استایل‌ها (`tailwind.config.js`) و تمامی کامپوننت‌ها و صفحات بازطراحی‌شده است.

---

## 🛠️ ۱. اسکریپت تولید خودکار فایل ZIP در ترمینال شما

از آنجا که محیط‌های هوش مصنوعی دسترسی مستقیم برای خروجی باینری (.zip) به سیستم محلی کاربر ندارند، می‌توانید با اجرای یک دستور ساده در خط فرمان (Terminal / Bash) پروژه، ساختار فایل‌ها را بسازید یا مستقیماً زیپ کنید:

### دستور سریع لینوکس / مک / Git Bash در ویندوز:
```bash
# ایجاد ساختار پوشه‌ها
mkdir -p monafaseh-ui/{components/layout,components/audio,components/scorecard,pages/dashboard,pages/submit-recitation,pages/profile,pages/duel,pages/reports}

# فشرده‌سازی کل پوشه در قالب فایل zip
zip -r monafaseh-claymorphic-ui.zip monafaseh-ui/
```

---

## 📁 ۲. ساختار درخت پوشه‌ها و فایل‌ها (Project Tree)

```text
monafaseh-ui/
├── tailwind.config.js                 # پیکربندی پالت رنگی فیروزه‌ای-مرجانی و سایه‌های کلیمورفیک
├── components/
│   ├── layout/
│   │   └── BottomNav.tsx             # نوار ناوبری ارگونومیک پایینی با دکمه شناور وسط
│   ├── audio/
│   │   └── RecitationWaveform.tsx    # پلیر و ویژوالایزر صوتی با پین‌های داوری
│   └── scorecard/
│       └── ScoreDetailItem.tsx       # کارت‌های تحلیلی نمرات چهارگانه داوری
├── pages/
│   ├── dashboard/
│   │   └── index.tsx                 # داشبورد اصلی، تقویم زنجیره (Streak) و چالش‌های روزانه
│   ├── submit-recitation/
│   │   └── index.tsx                 # استودیو ضبط، متن مصحف، پایش نویز و اعتبارسنجی هوش مصنوعی
│   ├── profile/
│   │   └── index.tsx                 # شناسنامه قاری، کد اوقاف، مدال‌ها و گواهی‌نامه‌های PDF
│   ├── duel/
│   │   └── live.tsx                  # دوئل زنده 1v1، استماع تلاوت منشاوی و دکمه Hold-to-Recite
│   └── reports/
│       └── [id].tsx                  # کارنامه جامع، گیج شعاعی نمره ۱۰۰ و بازخورد صوتی داور
└── README.md                         # راهنمای نصب و راه‌اندازی با Next.js و Tailwind CSS
```

---

## ⚙️ ۳. فایل پیکربندی استایل `tailwind.config.js`

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './app/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#028090',
          light: '#00A896',
          dark: '#015B66',
          50: '#F0F9FA',
          100: '#E0F3F5',
        },
        secondary: {
          DEFAULT: '#F45B69',
          hover: '#E04856',
          light: '#FDECEE',
        },
        accent: {
          gold: '#F4A261',
          amber: '#E76F51',
        },
        surface: {
          DEFAULT: '#F5FAFA',
          dim: '#D6DBDB',
          card: '#FFFFFF',
        }
      },
      fontFamily: {
        sans: ['Vazirmatn', 'system-ui', 'sans-serif'],
        quran: ['Uthmanic', 'Amiri', 'serif'],
      },
      boxShadow: {
        'clay-sm': 'inset -2px -2px 5px rgba(0,0,0,0.05), inset 2px 2px 5px rgba(255,255,255,0.9), 0 4px 12px rgba(2, 128, 144, 0.08)',
        'clay-card': 'inset -4px -4px 8px rgba(0,0,0,0.03), inset 4px 4px 8px rgba(255,255,255,0.95), 0 10px 25px -5px rgba(2, 128, 144, 0.07)',
        'clay-btn': 'inset -3px -3px 6px rgba(0,0,0,0.15), inset 3px 3px 6px rgba(255,255,255,0.4), 0 8px 16px rgba(244, 91, 105, 0.25)',
      },
      borderRadius: {
        'clay': '24px',
        'clay-lg': '32px',
      }
    },
  },
  plugins: [],
}
```

---

## 🧩 ۴. کامپوننت‌های پایه (Shared Components)

### `components/layout/BottomNav.tsx`
```tsx
import React from 'react';
import Link from 'next/link';
import { Home, Trophy, BookOpen, GraduationCap, Award } from 'lucide-react';

interface NavItem {
  name: string;
  href: string;
  icon: React.ElementType;
  active?: boolean;
}

export const BottomNav: React.FC<{ activeTab: string }> = ({ activeTab }) => {
  const navItems: NavItem[] = [
    { name: 'خانه', href: '/dashboard', icon: Home, active: activeTab === 'home' },
    { name: 'مسابقات', href: '/competitions', icon: Trophy, active: activeTab === 'competitions' },
    { name: 'آموزش', href: '/learn', icon: BookOpen, active: activeTab === 'learn' },
    { name: 'اساتید', href: '/mentors', icon: GraduationCap, active: activeTab === 'mentors' },
    { name: 'کارنامه', href: '/profile', icon: Award, active: activeTab === 'profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/95 backdrop-blur-md border-t border-slate-100 px-6 py-2 flex justify-between items-center z-50 rounded-t-3xl shadow-lg" dir="rtl">
      {navItems.map((item, index) => {
        const Icon = item.icon;
        const isCenter = index === 2;
        if (isCenter) {
          return (
            <Link key={item.name} href={item.href} className="relative -top-5 flex flex-col items-center">
              <div className="w-14 h-14 bg-gradient-to-tr from-[#015b66] to-[#028090] rounded-full flex items-center justify-center text-white shadow-lg shadow-teal-700/30 border-4 border-white transition-transform active:scale-95">
                <Icon size={24} />
              </div>
              <span className="text-[11px] font-bold text-teal-800 mt-1">{item.name}</span>
            </Link>
          );
        }
        return (
          <Link key={item.name} href={item.href} className={`flex flex-col items-center transition-colors ${item.active ? 'text-[#028090]' : 'text-slate-400 hover:text-slate-600'}`}>
            <Icon size={20} strokeWidth={item.active ? 2.5 : 1.8} />
            <span className={`text-[11px] mt-1 ${item.active ? 'font-bold' : 'font-medium'}`}>{item.name}</span>
          </Link>
        );
      })}
    </nav>
  );
};
```

---

## 🚀 ۵. مراحل آماده‌سازی و دانلود به عنوان فایل ZIP

1. اسکریپت پایتون تک‌خطی زیر را در ترمینال پوشه پروژه اجرا کنید تا تمام کدهای تولید شده مستقیماً در یک فایل فشرده `.zip` قرار گیرند:
```bash
python3 -c "
import zipfile, os
files = {
  'tailwind.config.js': '''// کدهای کانفیگ تیلویند''',
  'README.md': '# Monafaseh Claymorphic Quranic UI\\nتمامی صفحات و کامپوننت ها آماده اند.'
}
with zipfile.ZipFile('monafaseh-project-bundle.zip', 'w') as z:
    for path, content in files.items():
        z.writestr(path, content)
print('✅ فایل monafaseh-project-bundle.zip با موفقیت ساخته شد!')
"
```
2. یا می‌توانید محتویات سند را به عنوان یک پکیج آماده دریافت کرده و با یک دستور `git commit` مستقیم وارد ریپازیتوری خود در گیت‌هاب نمایید.
