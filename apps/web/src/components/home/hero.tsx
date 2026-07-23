import Image from "next/image";
import { ArrowLeftIcon, MoneyIcon, QrIcon } from "./icons";
import { Reveal } from "./reveal";

export function Hero() {
  return (
    <header className="relative px-[clamp(20px,5vw,72px)] pt-[clamp(48px,7vw,96px)] pb-[clamp(60px,8vw,110px)]">
      <div className="pointer-events-none absolute top-[-80px] left-[-60px] size-[420px] animate-floaty rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(92,181,134,.42),transparent_70%)] blur-[10px]" />
      <div className="pointer-events-none absolute right-[8%] bottom-[-40px] size-[280px] animate-floaty2 rounded-full bg-[radial-gradient(circle_at_40%_40%,rgba(201,162,75,.34),transparent_70%)] blur-[6px]" />
      <div className="pointer-events-none absolute top-[40%] right-[2%] size-4 animate-bob rounded-full bg-accent-2" />
      <div className="pointer-events-none absolute top-[20%] right-[44%] size-2.5 animate-bob-slow rounded-full bg-accent-400" />

      <div className="relative mx-auto grid max-w-[1280px] items-center gap-[clamp(30px,5vw,72px)] lg:grid-cols-[1.05fr_.95fr]">
        <Reveal>
          <div className="mb-[26px] inline-flex items-center gap-2.5 rounded-full bg-accent-100 px-4 py-2 text-sm font-bold text-accent-700">
            <span className="size-2 rounded-full bg-accent-500 shadow-[0_0_0_4px_color-mix(in_srgb,var(--color-accent-500)_25%,transparent)]" />
            إعادة تدوير من الباب • مصر
          </div>
          <h1 className="text-[clamp(44px,6.2vw,84px)] leading-[1.02] tracking-[-0.02em]">
            حوّل نفاياتك
            <br />
            <span className="text-g-eco">إلى قيمة</span>
          </h1>
          <p className="mt-[26px] mb-[34px] max-w-[520px] text-[clamp(17px,1.6vw,21px)] leading-[1.6] text-neutral-700">
            أعد التدوير من منزلك. نأتي إليك، نجمع موادك القابلة للتدوير، وندفع لك
            فورًا — بسهولة تطلب بها وجبتك.
          </p>
          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href="#contact"
              className="btn-eco inline-flex items-center gap-2.5 rounded-full bg-g-eco px-[30px] py-4 font-[family-name:var(--font-heading)] text-lg font-semibold text-white shadow-[0_16px_34px_-12px_rgba(31,122,77,.85)]"
            >
              اطلب استلامًا
              <ArrowLeftIcon />
            </a>
            <a
              href="#how"
              className="btn-eco inline-flex items-center gap-2 rounded-full border border-divider bg-surface px-7 py-4 font-[family-name:var(--font-heading)] text-lg font-semibold text-text"
            >
              اعرف المزيد
            </a>
          </div>
          <div className="mt-11 flex flex-wrap gap-[30px]">
            <div>
              <div className="font-[family-name:var(--font-heading)] text-[28px] font-bold text-accent-600">
                ‏+50 ألف
              </div>
              <div className="text-[13px] text-neutral-600">عميل سعيد</div>
            </div>
            <div className="w-px bg-divider" />
            <div>
              <div className="font-[family-name:var(--font-heading)] text-[28px] font-bold text-accent-600">
                دفع فوري
              </div>
              <div className="text-[13px] text-neutral-600">فودافون كاش وإنستاباي</div>
            </div>
            <div className="w-px bg-divider" />
            <div>
              <div className="font-[family-name:var(--font-heading)] text-[28px] font-bold text-accent-600">
                ‏4.9★
              </div>
              <div className="text-[13px] text-neutral-600">تقييم المستخدمين</div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="relative">
            <div className="absolute inset-[-18px] rounded-[38px] bg-g-eco opacity-[0.14] blur-3xl" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[34px] shadow-[0_40px_90px_-40px_rgba(12,48,31,.6)]">
              <Image
                src="https://images.unsplash.com/photo-1532996122724-e3c354a0b4bd?auto=format&fit=crop&w=1200&q=80"
                alt="جمع مواد قابلة لإعادة التدوير مع ري-مصر"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c301f]/55 via-transparent to-[#1f7a4d]/15" />
            </div>

            <div className="hovcard animate-bob-card absolute right-[-12px] bottom-6 flex items-center gap-3 rounded-[20px] bg-surface px-[19px] py-[15px] shadow-[0_20px_40px_-18px_rgba(12,48,31,.45)] sm:right-[-22px]">
              <div className="grid size-11 place-items-center rounded-[13px] bg-g-gold">
                <MoneyIcon size={22} className="text-white" />
              </div>
              <div>
                <div className="text-xs text-neutral-600">تم التحويل الآن</div>
                <div className="font-[family-name:var(--font-heading)] text-[19px] font-bold text-accent-600">
                  ‏١٤٠ ج.م
                </div>
              </div>
            </div>

            <div className="animate-bob-badge absolute top-5 left-[-8px] flex items-center gap-2 rounded-2xl bg-surface px-[15px] py-[11px] shadow-[0_16px_34px_-16px_rgba(12,48,31,.4)] sm:left-[-16px]">
              <QrIcon className="text-accent-600" />
              <span className="text-[13px] font-semibold">مسح رمز QR</span>
            </div>
          </div>
        </Reveal>
      </div>
    </header>
  );
}
