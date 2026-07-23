import { materials } from "@/lib/home-data";
import { MoneyIcon } from "./icons";
import { Reveal } from "./reveal";

export function CollectSection() {
  return (
    <section id="collect" className="bg-surface px-[clamp(20px,5vw,72px)] py-[clamp(60px,8vw,120px)]">
      <div className="mx-auto max-w-[1280px]">
        <Reveal>
          <div className="mb-[52px] flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="mb-3 text-[15px] font-bold tracking-wide text-accent-600">
                ما الذي نجمعه
              </div>
              <h2 className="max-w-[560px] text-[clamp(32px,4.4vw,56px)] tracking-[-0.02em]">
                كل ما هو قابل لإعادة التدوير
                <br />
                له قيمة عندنا
              </h2>
            </div>
            <p className="m-0 max-w-[340px] text-base text-neutral-600">
              أسعار محدّثة يوميًا وشفافة. اطلع على السعر قبل أن تطلب الاستلام.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div className="grid gap-[22px] sm:grid-cols-2 lg:grid-cols-4">
            {materials.map((item) => (
              <div
                key={item.name}
                className="hovcard rounded-3xl border border-divider bg-bg px-4 pt-4 pb-5 shadow-[0_4px_16px_-10px_rgba(12,48,31,.3)] hover:shadow-[0_26px_46px_-24px_rgba(12,48,31,.5)]"
              >
                <div
                  className={`mb-3.5 aspect-square overflow-hidden rounded-[18px] ${
                    item.tone === "accent" ? "bg-accent-100" : "bg-accent-2-100"
                  }`}
                >
                  <div className="grid h-full place-items-center">
                    <div
                      className={`grid size-16 place-items-center rounded-2xl text-white shadow-md ${
                        item.tone === "accent" ? "bg-g-eco" : "bg-g-gold"
                      }`}
                    >
                      <MoneyIcon size={28} />
                    </div>
                  </div>
                </div>
                <h4 className="text-[17px]">{item.name}</h4>
                <div className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-bold text-accent-600">
                  <MoneyIcon size={15} />
                  {item.price}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
