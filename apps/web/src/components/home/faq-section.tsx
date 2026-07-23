import { faqs } from "@/lib/home-data";
import { ChevronIcon } from "./icons";
import { Reveal } from "./reveal";

export function FaqSection() {
  return (
    <section
      id="faq"
      className="mx-auto max-w-[900px] px-[clamp(20px,5vw,72px)] py-[clamp(60px,8vw,120px)]"
    >
      <Reveal>
        <div className="mb-[52px] text-center">
          <div className="mb-3 text-[15px] font-bold tracking-wide text-accent-600">
            الأسئلة الشائعة
          </div>
          <h2 className="text-[clamp(32px,4.4vw,56px)] tracking-[-0.02em]">
            كل ما تريد معرفته
          </h2>
        </div>
      </Reveal>

      <Reveal>
        <div className="flex flex-col gap-3.5">
          {faqs.map((faq) => (
            <details
              key={faq.q}
              className="faq-details rounded-[20px] border border-divider bg-surface px-6 py-1 transition-shadow open:shadow-[0_12px_30px_-20px_rgba(12,48,31,.35)]"
            >
              <summary className="flex items-center justify-between gap-4 py-5 font-[family-name:var(--font-heading)] text-lg font-semibold">
                {faq.q}
                <ChevronIcon className="shrink-0 text-accent-600" />
              </summary>
              <p className="mt-0 mb-5 text-[15px] leading-[1.65] text-neutral-700">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
