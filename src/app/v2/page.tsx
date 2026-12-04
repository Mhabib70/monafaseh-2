"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Me {
  id: string;
  fullName: string;
  city?: string;
  recitationType?: string;
  noorPoints: number;
  streak: number;
  sessionsAttended: number;
  profileCompletion: number;
  avatarColor?: string;
  qariRank?: string | null;
}

const fa = (n: number) => n.toLocaleString("fa-IR");

export default function V2Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState<Me | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      let me = await fetch("/api/auth/me", { cache: "no-store" }).then((r) => r.json()).catch(() => null);
      if (!me?.ok || !me?.user) {
        // ورود خودکار کاربر دمو (فقط سندباکس)
        await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: "demo@monafaseh.ir", password: "demo1234" }),
        }).catch(() => null);
        me = await fetch("/api/auth/me", { cache: "no-store" }).then((r) => r.json()).catch(() => null);
      }
      if (me?.ok && me?.user) setUser(me.user);
      setReady(true);
    })();
  }, []);

  const first = user?.fullName?.split(" ")[0] ?? "قاری";
  const streak = user?.streak ?? 7;
  const points = user?.noorPoints ?? 0;
  const completion = user?.profileCompletion ?? 75;
  const mahfil = user?.sessionsAttended ?? 0;

  return (
    <div className="min-h-screen pb-28" style={{ background: "var(--v2-surface)" }}>
      {/* هدر ثابت */}
      <header className="fixed top-0 inset-x-0 z-50 pt-[env(safe-area-inset-top,0px)]" style={{ background: "rgba(245,250,250,0.85)", backdropFilter: "blur(16px)", boxShadow: "0 1px 8px rgba(2,128,144,0.06)" }}>
        <div className="h-16 px-4 flex items-center justify-between max-w-md mx-auto">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full grid place-items-center text-lg" style={{ background: "linear-gradient(140deg,var(--v2-tertiary-fixed),var(--v2-primary-container))" }}>🌙</div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="text-[15px] font-bold" style={{ color: "var(--v2-primary)" }}>منافسه</span>
                <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold" style={{ background: "rgba(253,136,99,0.2)", color: "var(--v2-secondary)" }}>قرآنی</span>
              </div>
              <span className="text-[10px] font-medium" style={{ color: "var(--v2-on-surface-variant)" }}>پیشخوان نسخهٔ ۲</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button aria-label="اعلان‌ها" className="relative w-11 h-11 rounded-full flex items-center justify-center" style={{ background: "var(--v2-surface-low)", color: "var(--v2-on-surface-variant)" }}>
              <span className="ms">notifications</span>
              <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full ring-2" style={{ background: "var(--v2-secondary)" }} />
            </button>
            <button aria-label="پروفایل من" onClick={() => router.push("/v2/profile")} className="w-11 h-11 p-0.5 rounded-full flex items-center justify-center" style={{ boxShadow: "0 0 0 2px rgba(0,101,114,0.25)" }}>
              <div className="w-8 h-8 rounded-full grid place-items-center text-white text-xs font-bold" style={{ background: "var(--v2-primary-container)" }}>
                {(user?.fullName || "م")[0]}
              </div>
            </button>
          </div>
        </div>
      </header>

      <main className="pt-16 pb-28">
        <div className="max-w-md mx-auto px-4 space-y-5 pt-3">
          {/* سلام + زنجیره */}
          <div className="flex items-center justify-between pt-1">
            <div>
              <h1 className="text-[22px] font-bold tracking-tight" style={{ color: "var(--v2-on-surface)" }}>
                سلام {first} عزیز 👋
              </h1>
              <p className="text-sm mt-0.5" style={{ color: "var(--v2-on-surface-variant)" }}>
                امروز ۳۰ دقیقه تلاوت و تمرین تجوید دارید
              </p>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full shadow-sm cursor-pointer" style={{ background: "var(--v2-secondary-fixed)", color: "#3a0b00" }}>
              <span className="ms text-[20px]" style={{ color: "var(--v2-secondary)" }}>local_fire_department</span>
              <span className="text-sm font-bold">{fa(streak)} روز زنجیره</span>
            </div>
          </div>

          {/* جستجو */}
          <div className="flex items-center w-full h-12 px-4 rounded-full shadow-inner" style={{ background: "var(--v2-surface-low)", color: "var(--v2-on-surface-variant)", boxShadow: "inset 0 2px 4px rgba(2,128,144,0.06), inset 0 -1px 2px rgba(255,255,255,0.9)" }}>
            <span className="ms ml-2" style={{ color: "var(--v2-primary)" }}>search</span>
            <input className="w-full bg-transparent border-0 outline-none text-sm font-medium placeholder:text-[#6e797b]" placeholder="جستجوی دوره، استاد، سوره یا مسابقه..." />
            <button className="w-8 h-8 rounded-full grid place-items-center" style={{ background: "var(--v2-surface-container)", color: "var(--v2-primary)" }}>
              <span className="ms text-[18px]">tune</span>
            </button>
          </div>

          {/* کارت ارزیابی پیشرفت روزانه */}
          <div className="relative overflow-hidden rounded-2xl p-4 space-y-4" style={{ background: "#ffffff", boxShadow: "0 12px 28px -6px rgba(2,128,144,0.08), 0 2px 0 0 rgba(255,255,255,0.9)" }}>
            <div className="absolute -top-12 -left-12 w-40 h-40 rounded-full blur-2xl pointer-events-none" style={{ background: "rgba(121,247,227,0.3)" }} />
            <div className="absolute top-1/2 -right-16 w-36 h-36 rounded-full blur-2xl pointer-events-none" style={{ background: "rgba(255,219,208,0.25)" }} />
            <div className="relative z-10 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl grid place-items-center shadow-md" style={{ background: "linear-gradient(140deg,var(--v2-tertiary-fixed),var(--v2-primary-container))" }}>
                    <span className="ms text-[26px] text-white">menu_book</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-lg font-bold" style={{ color: "var(--v2-on-surface)" }}>ارزیابی پیشرفت روزانه</span>
                    <span className="text-[10px] font-bold tracking-wide" style={{ color: "var(--v2-tertiary)" }}>برنامه جزء ۲۹ • سوره ملک</span>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-lg font-bold" style={{ color: "var(--v2-primary)" }}>{fa(completion)}٪</span>
                  <span className="text-[10px]" style={{ color: "var(--v2-outline)" }}>تکمیل شده</span>
                </div>
              </div>
              <div className="w-full h-3 rounded-full overflow-hidden p-0.5" style={{ background: "var(--v2-surface-container)", boxShadow: "inset 0 1px 3px rgba(0,0,0,0.08)" }}>
                <div className="h-full rounded-full" style={{ width: `${completion}%`, background: "linear-gradient(90deg,var(--v2-tertiary-fixed),var(--v2-primary-container))", boxShadow: "0 1px 3px rgba(2,128,144,0.4)" }} />
              </div>
              <div className="grid grid-cols-3 gap-2.5 pt-1">
                <Metric icon="headphones" label="محافل تلاوت" value={fa(mahfil)} />
                <Metric icon="workspace_premium" label="امتیاز نور" value={fa(points)} accent />
                <Metric icon="graphic_eq" label="دقت تجوید" value="۹۴٪" accentGreen />
              </div>
            </div>
          </div>

          {/* امتیاز منافسه */}
          <div className="flex items-center justify-between rounded-2xl px-4 py-3" style={{ background: "var(--v2-surface-low)" }}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl grid place-items-center" style={{ background: "var(--v2-primary-container)" }}>
                <span className="ms text-white text-[20px]">eco</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold tracking-wide" style={{ color: "var(--v2-tertiary)" }}>امتیاز منافسه</span>
                <span className="text-xl font-bold" style={{ color: "var(--v2-on-surface)" }}>{fa(points)}</span>
              </div>
            </div>
            <button className="text-xs font-bold px-3 py-1.5 rounded-full" style={{ color: "var(--v2-primary)", background: "rgba(2,128,144,0.1)" }}>
              خرید امتیاز
            </button>
          </div>

          {/* دسترسی سریع */}
          <div className="pt-1">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-base font-bold" style={{ color: "var(--v2-on-surface)" }}>دسترسی سریع</h2>
              <button className="text-xs font-bold" style={{ color: "var(--v2-primary)" }}>مشاهده همه</button>
            </div>
            <div className="grid grid-cols-4 gap-2.5">
              {[
                { i: "sports_kabaddi", t: "مسابقه برخط", href: "/v2/duel" },
                { i: "graphic_eq", t: "تمرین تجوید", href: "/v2" },
                { i: "headphones", t: "استماع ترتیل", href: "/v2/mentors" },
                { i: "forum", t: "پرسش و داوری", href: "/v2/profile" },
              ].map((q) => (
                <button key={q.t} onClick={() => router.push(q.href)} className="flex flex-col items-center gap-1.5 p-3 rounded-2xl" style={{ background: "#ffffff", boxShadow: "0 4px 12px -2px rgba(2,128,144,0.06)" }}>
                  <div className="w-10 h-10 rounded-xl grid place-items-center" style={{ background: "var(--v2-surface-low)" }}>
                    <span className="ms text-[20px]" style={{ color: "var(--v2-primary)" }}>{q.i}</span>
                  </div>
                  <span className="text-[10px] font-bold text-center leading-3" style={{ color: "var(--v2-on-surface-variant)" }}>{q.t}</span>
                </button>
              ))}
            </div>
          </div>

          {/* جلسه پیش‌رو با استاد */}
          <div className="rounded-2xl p-4 space-y-3" style={{ background: "#ffffff", boxShadow: "0 12px 28px -6px rgba(2,128,144,0.08)" }}>
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold" style={{ color: "var(--v2-on-surface)" }}>جلسه پیش‌رو با استاد</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ background: "var(--v2-secondary-fixed)", color: "var(--v2-secondary)" }}>فردا ۱۸:۰۰</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full grid place-items-center text-white font-bold" style={{ background: "var(--v2-tertiary-container)" }}>م‌ر</div>
              <div className="flex flex-col">
                <span className="text-sm font-bold">استاد مهدی رضایی</span>
                <span className="text-[11px]" style={{ color: "var(--v2-on-surface-variant)" }}>بررسی انفرادی تجوید، صوت و لحن</span>
              </div>
              <button className="ms-auto text-xs font-bold px-3 py-1.5 rounded-full text-white" style={{ background: "var(--v2-primary-container)" }}>
                ورود به جلسه
              </button>
            </div>
          </div>

          {/* تصحیح تلاوت */}
          <div className="rounded-2xl p-4 space-y-3" style={{ background: "#ffffff", boxShadow: "0 12px 28px -6px rgba(2,128,144,0.08)" }}>
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold" style={{ color: "var(--v2-on-surface)" }}>تصحیح تلاوت سوره مریم</span>
              <span className="text-xs font-bold" style={{ color: "var(--v2-primary)" }}>۷۵٪</span>
            </div>
            <div className="w-full h-2 rounded-full overflow-hidden" style={{ background: "var(--v2-surface-container)" }}>
              <div className="h-full rounded-full" style={{ width: "75%", background: "var(--v2-primary-container)" }} />
            </div>
            <div className="flex items-center justify-between text-[11px]" style={{ color: "var(--v2-on-surface-variant)" }}>
              <span>۳ آیه مانده تا تسکین</span>
              <button className="font-bold" style={{ color: "var(--v2-primary)" }}>ادامه</button>
            </div>
          </div>

          {/* جام رمضان */}
          <div className="relative overflow-hidden rounded-2xl p-5 text-white" style={{ background: "linear-gradient(140deg,var(--v2-primary-container),var(--v2-primary))" }}>
            <div className="absolute -top-8 -left-8 w-28 h-28 rounded-full blur-xl" style={{ background: "rgba(121,247,227,0.35)" }} />
            <div className="relative z-10 flex items-center gap-3">
              <span className="text-3xl">🏆</span>
              <div>
                <div className="font-black text-lg">جام بزرگ منافسه — رمضان</div>
                <div className="text-xs opacity-80 mt-0.5">ثبت‌نام دورهٔ جدید باز است</div>
              </div>
              <button className="ms-auto text-xs font-bold px-3 py-1.5 rounded-full bg-white" style={{ color: "var(--v2-primary)" }}>
                شرکت
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* نوار پایین */}
      <nav className="fixed bottom-0 inset-x-0 z-50 pb-safe" style={{ background: "rgba(245,250,250,0.92)", backdropFilter: "blur(16px)", borderTop: "1px solid rgba(2,128,144,0.1)" }}>
        <div className="max-w-md mx-auto flex items-end justify-around px-6 py-2">
          <NavHome active />
          <NavLink icon="school" label="اساتید" href="/v2/mentors" router={router} />
          <div className="w-14" />
          <NavLink icon="leaderboard" label="کارنامه" href="/v2/profile" router={router} />
          <NavLink icon="forum" label="گفتگو" href="/v2/profile" router={router} />
        </div>
      </nav>
    </div>
  );
}

function Metric({ icon, label, value, accent, accentGreen }: { icon: string; label: string; value: string; accent?: boolean; accentGreen?: boolean }) {
  return (
    <div className="flex flex-col p-2.5 rounded-xl" style={{ background: "var(--v2-surface-low)", boxShadow: "0 4px 12px -2px rgba(2,128,144,0.05)" }}>
      <div className="flex items-center justify-between mb-1">
        <span className="text-[10px] font-medium" style={{ color: "var(--v2-on-surface-variant)" }}>{label}</span>
        <span className="ms text-[16px]" style={{ color: accentGreen ? "var(--v2-tertiary)" : "var(--v2-primary)" }}>{icon}</span>
      </div>
      <span className="text-lg font-bold" style={{ color: accentGreen ? "var(--v2-tertiary)" : "var(--v2-on-surface)" }}>{value}</span>
    </div>
  );
}



function NavHome({ active }: { active?: boolean }) {
  return (
    <div className="flex flex-col items-center gap-0.5 px-2" style={{ color: active ? "var(--v2-primary)" : "var(--v2-outline)" }}>
      <span className="ms text-[22px]">home</span>
      <span className="text-[9px] font-bold">خانه</span>
    </div>
  );
}

function NavLink({ icon, label, href, router }: { icon: string; label: string; href: string; router: { push: (p: string) => void } }) {
  return (
    <button className="flex flex-col items-center gap-0.5 px-2" style={{ color: "var(--v2-outline)" }} onClick={() => router.push(href)}>
      <span className="ms text-[22px]">{icon}</span>
      <span className="text-[9px] font-bold">{label}</span>
    </button>
  );
}
