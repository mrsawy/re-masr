import Image from "next/image";
import { whyFeatures } from "@/lib/home-data";
import { WhyFeatureIcon } from "./icons";
import { Reveal } from "./reveal";

export function WhySection() {
  return (
    <section
      id="why"
      className="mx-auto max-w-[1280px] px-[clamp(20px,5vw,72px)] py-[clamp(60px,8vw,120px)]"
    >
      <div className="grid items-center gap-[clamp(32px,5vw,72px)] lg:grid-cols-[.85fr_1.15fr]">
        <Reveal>
          <div className="mb-3 text-[15px] font-bold tracking-wide text-accent-600">
            لماذا ري-مصر
          </div>
          <h2 className="mb-5 text-[clamp(32px,4.4vw,56px)] tracking-[-0.02em]">
            تجربة تدوير
            <br />
            تشعر بأنها مصمّمة لك
          </h2>
          <p className="mb-7 text-[17px] leading-[1.65] text-neutral-700">
            جمعنا سهولة الاستخدام، الأسعار العادلة، والدفع الفوري في تجربة واحدة
            موثوقة — لأن الاعتناء بالبيئة يجب أن يكون مجزيًا.
          </p>
          <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] shadow-[0_30px_60px_-34px_rgba(12,48,31,.5)]">
            <Image
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1200&q=80"
              alt="فريق ري-مصر"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="grid gap-[18px] sm:grid-cols-2">
            {whyFeatures.map((feature, i) => (
              <div
                key={feature.title}
                className="hovcard rounded-[22px] border border-divider bg-surface p-6 shadow-[0_4px_16px_-10px_rgba(12,48,31,.28)] hover:shadow-[0_22px_40px_-22px_rgba(12,48,31,.45)]"
              >
                <div
                  className={`mb-4 grid size-[52px] place-items-center rounded-[15px] text-white ${
                    i % 2 ? "bg-g-gold" : "bg-g-eco"
                  }`}
                >
                  <WhyFeatureIcon name={feature.icon} size={26} />
                </div>
                <h4 className="mb-1.5 text-[19px]">{feature.title}</h4>
                <p className="m-0 text-sm text-neutral-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
