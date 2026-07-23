import { steps } from "@/lib/home-data";
import { CalendarIcon, MoneyIcon, TruckIcon } from "./icons";
import { Reveal } from "./reveal";

function StepVisual({ icon }: { icon: (typeof steps)[number]["icon"] }) {
  const content = {
    collect: (
      <div className="flex h-full items-end justify-center gap-1.5 pb-4">
        <div className="h-10 w-5 rounded-md bg-accent-400/80" />
        <div className="h-14 w-6 rounded-md bg-accent-600" />
        <div className="h-8 w-5 rounded-md bg-accent-2-400" />
      </div>
    ),
    schedule: (
      <div className="grid h-full place-items-center">
        <div className="grid size-14 place-items-center rounded-2xl bg-white/80 text-accent-600 shadow-sm">
          <CalendarIcon size={28} />
        </div>
      </div>
    ),
    truck: (
      <div className="grid h-full place-items-center text-accent-700">
        <TruckIcon size={40} />
      </div>
    ),
    scale: (
      <div className="grid h-full place-items-center">
        <div className="w-16 rounded-xl bg-white/85 px-2 py-3 text-center shadow-sm">
          <div className="mx-auto mb-2 h-1 w-10 rounded bg-accent-300" />
          <div className="font-[family-name:var(--font-heading)] text-lg font-bold text-accent-600">
            12.4
          </div>
        </div>
      </div>
    ),
    pay: (
      <div className="grid h-full place-items-center text-accent-2-700">
        <MoneyIcon size={36} />
      </div>
    ),
  }[icon];

  return (
    <div className="mb-[18px] size-[112px] overflow-hidden rounded-[28px] bg-gradient-to-br from-accent-100 to-accent-200 shadow-[0_16px_30px_-16px_rgba(12,48,31,.4)]">
      {content}
    </div>
  );
}

export function HowItWorks() {
  return (
    <section
      id="how"
      className="mx-auto max-w-[1280px] px-[clamp(20px,5vw,72px)] py-[clamp(60px,8vw,120px)]"
    >
      <Reveal>
        <div className="mb-16 text-center">
          <div className="mb-3 text-[15px] font-bold tracking-wide text-accent-600">
            كيف نعمل
          </div>
          <h2 className="text-[clamp(32px,4.4vw,56px)] tracking-[-0.02em]">
            خمس خطوات بسيطة نحو أثر أكبر
          </h2>
        </div>
      </Reveal>

      <div className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
        <div className="pointer-events-none absolute top-14 right-[8%] left-[8%] z-0 hidden h-0.5 bg-[repeating-linear-gradient(to_left,var(--color-accent-300)_0_10px,transparent_10px_20px)] lg:block" />
        {steps.map((step, i) => (
          <Reveal key={step.n} delay={i * 80}>
            <div className="relative z-1 text-center">
              <div className="mx-auto">
                <StepVisual icon={step.icon} />
              </div>
              <div
                className={`mb-2.5 inline-grid size-[30px] place-items-center rounded-full font-[family-name:var(--font-heading)] text-[15px] font-bold text-white ${
                  step.tone === "gold" ? "bg-g-gold" : "bg-g-eco"
                }`}
              >
                {step.n}
              </div>
              <h4 className="mb-1.5 text-[19px]">{step.title}</h4>
              <p className="m-0 text-sm text-neutral-600">{step.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
