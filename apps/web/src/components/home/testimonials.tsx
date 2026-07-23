import { reviews } from "@/lib/home-data";
import { StarFilledIcon } from "./icons";
import { Reveal } from "./reveal";

export function Testimonials() {
  return (
    <section className="bg-surface px-[clamp(20px,5vw,72px)] py-[clamp(60px,8vw,120px)]">
      <div className="mx-auto max-w-[1280px]">
        <Reveal>
          <div className="mb-14 text-center">
            <div className="mb-3 text-[15px] font-bold tracking-wide text-accent-600">
              آراء عملائنا
            </div>
            <h2 className="text-[clamp(32px,4.4vw,56px)] tracking-[-0.02em]">
              أحبّها آلاف المصريين
            </h2>
          </div>
        </Reveal>

        <Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {reviews.map((review) => (
              <div
                key={review.name}
                className="hovcard rounded-[26px] border border-divider bg-bg p-[30px] shadow-[0_6px_20px_-12px_rgba(12,48,31,.3)] hover:shadow-[0_26px_46px_-24px_rgba(12,48,31,.45)]"
              >
                <div className="mb-4 flex gap-0.5 text-accent-2-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <StarFilledIcon key={i} />
                  ))}
                </div>
                <p className="mb-[22px] text-base leading-[1.6] text-text">
                  ”{review.quote}“
                </p>
                <div className="flex items-center gap-3">
                  <div className="grid size-[52px] shrink-0 place-items-center rounded-2xl bg-g-eco font-[family-name:var(--font-heading)] text-sm font-bold text-white">
                    {review.initials}
                  </div>
                  <div>
                    <div className="font-[family-name:var(--font-heading)] text-base font-semibold">
                      {review.name}
                    </div>
                    <div className="text-[13px] text-neutral-600">{review.region}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
