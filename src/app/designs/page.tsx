import fs from "node:fs";
import path from "node:path";
import Link from "next/link";

const DESIGNS_DIR = path.join(process.cwd(), "designs");

const LABELS: Record<string, string> = {
  "1v1_live_duel": "⚔️ دوئل زندهٔ قرآنی ۱v۱",
  "monafaseh_quran_learning_and_mentorship_app": "🏠 داشبورد — تصحیح تلاوت",
  "three.js_1": "🎲 قرعهٔ راند دوم (سه‌بعدی)",
  "three.js_2": "📊 داشبورد + استودیو ارسال تلاوت",
  "_1": "👤 پروفایل + کارنامهٔ مهارت قرآنی",
  "_2": "👨‍🏫 فهرست اساتید و داوران",
  "_3": "📅 رزرو جلسهٔ تخصصی تلاوت",
  "_4": "🏠 داشبورد — سورهٔ مریم",
  "_5": "🎙 اتاق زندهٔ منافسه — داوری برخط",
  "_6": "🏆 جام سراسری رمضان ۱۴۰۳",
  "_7": "📤 ارسال تلاوت و ثبت‌نام مسابقه",
  "_8": "👤 پروفایل علیرضا صادقی",
  "_9": "⚔️ دوئل زنده — جام ستارگان ترتیل",
  "_10": "⚖️ سامانهٔ داوری هوشمند — کارنامهٔ جامع",
  "_11": "🏆 جام بزرگ سراسری رمضان",
  "_12": "📤 ثبت‌نام و ارسال اثر (فاطر)",
  "_13": "⚖️ سامانهٔ داوری — کارنامهٔ اوقاف",
  "_14": "📋 شناسنامه و کارنامهٔ قاری",
};

export default function DesignsIndex() {
  let cards: { dir: string; label: string; thumb: string }[] = [];
  try {
    for (const d of fs.readdirSync(DESIGNS_DIR, { withFileTypes: true })) {
      if (!d.isDirectory()) continue;
      const dp = path.join(DESIGNS_DIR, d.name);
      const pngs = fs.readdirSync(dp).filter((f) => f.endsWith(".png"));
      cards.push({
        dir: d.name,
        label: LABELS[d.name] ?? d.name,
        thumb: pngs.length ? `/designs/${d.name}/${pngs[0]}` : "",
      });
    }
  } catch {
    cards = [];
  }
  cards.sort((a, b) => a.label.localeCompare(b.label, "fa"));

  return (
    <div className="min-h-screen bg-[#101418] text-white">
      <div className="max-w-6xl mx-auto px-5 py-12">
        <h1 className="text-3xl font-black mb-2">منافسه ۲ — طرح‌های جدید Stitch</h1>
        <p className="text-white/60 mb-8">
          {cards.length} صفحه طراحی‌شده — روی هر کارت کلیک کن تا تمام‌صفحه باز شود.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {cards.map((c) => (
            <Link
              key={c.dir}
              href={`/designs/${c.dir}/code.html`}
              className="block bg-white/5 rounded-2xl p-4 hover:bg-white/10 transition"
            >
              {c.thumb ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={`/designs/${c.dir}/${fs.readdirSync(path.join(DESIGNS_DIR, c.dir)).find((f) => f.endsWith(".png")) ?? ""}`}
                  alt={c.label}
                  className="w-full h-44 object-cover object-top rounded-xl mb-3 border border-white/10"
                  loading="lazy"
                />
              ) : (
                <div className="w-full h-44 rounded-xl mb-3 bg-white/5 grid place-items-center text-3xl">🎨</div>
              )}
              <div className="font-bold text-sm leading-6">{c.label}</div>
              <div className="text-[11px] text-white/40 mt-1">مشاهدهٔ تمام‌صفحه ↗</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
