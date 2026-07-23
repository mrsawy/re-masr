import { appFeatures } from "@/lib/home-data";
import {
  AppFeatureIcon,
  AppleIcon,
  CalendarIcon,
  ClockIcon,
  MoneyIcon,
  PlayStoreIcon,
  PlusIcon,
  TruckIcon,
} from "./icons";
import { Reveal } from "./reveal";

function PhoneShell({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative z-1 w-[262px] rounded-[46px] bg-[#0e1a14] p-[11px] shadow-[0_40px_80px_-30px_rgba(12,48,31,.7)] ${className}`}>
      <div className="relative h-[540px] overflow-hidden rounded-[36px] bg-bg">
        <div className="absolute top-3 left-1/2 z-5 h-[26px] w-24 -translate-x-1/2 rounded-full bg-[#0e1a14]" />
        {children}
      </div>
    </div>
  );
}

function HomePhone() {
  return (
    <PhoneShell className="translate-y-6 -rotate-4">
      <div className="flex h-full flex-col overflow-hidden">
        <div className="rounded-b-[26px] bg-g-eco px-5 pt-11 pb-4 text-white">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <div className="text-xs opacity-85">صباح الخير 👋</div>
              <div className="font-[family-name:var(--font-heading)] text-[19px] font-bold">
                أحمد محمود
              </div>
            </div>
            <div className="size-[38px] rounded-xl bg-white/20" />
          </div>
          <div className="rounded-[18px] border border-white/20 bg-white/15 px-4 py-3.5">
            <div className="text-[11px] opacity-85">أرباحك المقدّرة هذا الشهر</div>
            <div className="mt-0.5 font-[family-name:var(--font-heading)] text-[26px] font-bold">
              ‏٤٨٠ ج.م
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3.5 px-[18px] py-4">
          <div className="flex gap-2">
            {[
              { label: "اطلب استلام", icon: <PlusIcon className="text-accent-600" />, bg: "bg-accent-100" },
              { label: "الأسعار", icon: <MoneyIcon size={18} className="text-accent-2-600" />, bg: "bg-accent-2-100" },
              { label: "السجل", icon: <ClockIcon className="text-accent-600" />, bg: "bg-accent-100" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex-1 rounded-[15px] border border-divider bg-surface p-[11px] text-center"
              >
                <div className={`mx-auto mb-1.5 grid size-[34px] place-items-center rounded-[11px] ${item.bg}`}>
                  {item.icon}
                </div>
                <div className="text-[10px] font-semibold">{item.label}</div>
              </div>
            ))}
          </div>
          <div className="rounded-[18px] border border-divider bg-surface p-3.5">
            <div className="mb-2.5 flex items-center justify-between">
              <div className="font-[family-name:var(--font-heading)] text-sm font-bold">
                استلام اليوم
              </div>
              <span className="rounded-full bg-accent-100 px-2.5 py-0.5 text-[10px] font-bold text-accent-700">
                جارٍ
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <div className="grid size-10 place-items-center rounded-xl bg-g-eco text-white">
                <TruckIcon size={20} />
              </div>
              <div>
                <div className="text-[13px] font-semibold">السائق في الطريق</div>
                <div className="text-[11px] text-neutral-600">يصل خلال ‏١٢ دقيقة</div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-auto flex justify-around border-t border-divider bg-surface px-0 pt-[11px] pb-4">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="var(--color-accent-600)">
            <path d="M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" />
          </svg>
          <CalendarIcon size={22} className="text-neutral-500" />
          <MoneyIcon size={22} className="text-neutral-500" strokeWidth={2} />
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--color-neutral-500)" strokeWidth="2">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21a8 8 0 0 1 16 0" />
          </svg>
        </div>
      </div>
    </PhoneShell>
  );
}

function TrackingPhone() {
  return (
    <PhoneShell className="-translate-y-3.5 rotate-3">
      <div className="flex h-full flex-col">
        <div className="relative flex-1 bg-[linear-gradient(160deg,#d7ebe0_0%,#b7d8c4_45%,#e8f2ea_100%)]">
          <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(circle_at_20%_30%,#1f7a4d33_0_2px,transparent_2px),radial-gradient(circle_at_70%_60%,#1f7a4d22_0_2px,transparent_2px)] [background-size:28px_28px]" />
          <div className="absolute top-[28%] right-[22%] size-3 rounded-full bg-accent-600 shadow-[0_0_0_8px_rgba(31,122,77,.2)]" />
          <div className="absolute top-[48%] left-[30%] grid size-11 place-items-center rounded-2xl bg-g-eco text-white shadow-lg">
            <TruckIcon size={22} />
          </div>
          <div className="absolute right-4 bottom-4 left-4 rounded-2xl border border-divider bg-surface/95 p-3.5 backdrop-blur">
            <div className="mb-1 text-[11px] text-neutral-600">تتبع الاستلام</div>
            <div className="font-[family-name:var(--font-heading)] text-base font-bold">
              على بعد ‏١.٨ كم
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-neutral-200">
              <div className="h-full w-2/3 rounded-full bg-g-eco" />
            </div>
          </div>
        </div>
      </div>
    </PhoneShell>
  );
}

export function AppPreview() {
  return (
    <section
      id="app"
      className="mx-auto max-w-[1280px] px-[clamp(20px,5vw,72px)] py-[clamp(60px,8vw,120px)]"
    >
      <div className="grid items-center gap-[clamp(32px,5vw,64px)] lg:grid-cols-2">
        <Reveal>
          <div className="mb-3 text-[15px] font-bold tracking-wide text-accent-600">
            التطبيق بين يديك
          </div>
          <h2 className="mb-[22px] text-[clamp(32px,4.4vw,56px)] tracking-[-0.02em]">
            كل شيء يبدأ
            <br />
            بلمسة واحدة
          </h2>
          <p className="mb-[30px] text-[17px] leading-[1.65] text-neutral-700">
            اطلب الاستلام، تابع سائقك على الخريطة مباشرةً، واستلم أرباحك — كله من
            تطبيق واحد أنيق.
          </p>
          <div className="mb-8 flex flex-col gap-4">
            {appFeatures.map((feature) => (
              <div key={feature.title} className="flex items-start gap-[15px]">
                <div className="grid size-[46px] shrink-0 place-items-center rounded-[14px] bg-accent-100 text-accent-600">
                  <AppFeatureIcon name={feature.icon} size={23} />
                </div>
                <div>
                  <h4 className="mb-0.5 text-[17px]">{feature.title}</h4>
                  <p className="m-0 text-sm text-neutral-600">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-3.5">
            <a
              href="#"
              className="btn-eco inline-flex items-center gap-2.5 rounded-2xl bg-text px-[22px] py-[13px] text-white"
            >
              <AppleIcon />
              <div className="text-right leading-tight">
                <div className="text-[10px] opacity-70">حمّله من</div>
                <div className="font-[family-name:var(--font-heading)] text-base font-semibold">
                  App Store
                </div>
              </div>
            </a>
            <a
              href="#"
              className="btn-eco inline-flex items-center gap-2.5 rounded-2xl bg-text px-[22px] py-[13px] text-white"
            >
              <PlayStoreIcon />
              <div className="text-right leading-tight">
                <div className="text-[10px] opacity-70">حمّله من</div>
                <div className="font-[family-name:var(--font-heading)] text-base font-semibold">
                  Google Play
                </div>
              </div>
            </a>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="relative flex min-h-[520px] items-center justify-center gap-[22px]">
            <div className="absolute inset-[6%_10%] rounded-[60px] bg-g-eco opacity-10 blur-[30px]" />
            <div className="hidden sm:block">
              <HomePhone />
            </div>
            <TrackingPhone />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
