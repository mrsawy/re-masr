import { RecycleIcon } from "./icons";

export function SiteFooter() {
  return (
    <footer className="bg-neutral-900 px-[clamp(20px,5vw,72px)] pt-[clamp(48px,6vw,80px)] pb-8 text-neutral-300">
      <div className="mx-auto grid max-w-[1280px] gap-9 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="mb-[18px] flex items-center gap-2.5">
            <div className="grid size-[38px] place-items-center rounded-xl bg-g-eco">
              <RecycleIcon size={20} className="text-white" />
            </div>
            <span className="font-[family-name:var(--font-heading)] text-[22px] font-bold text-white">
              ري-مصر
            </span>
          </div>
          <p className="m-0 max-w-[300px] text-[15px] leading-[1.6] text-neutral-400">
            نجعل إعادة التدوير سهلة ومجزية لكل بيت مصري. معًا نحو مصر أنظف.
          </p>
        </div>
        <div>
          <h5 className="mb-4 font-[family-name:var(--font-heading)] text-base text-white">
            الشركة
          </h5>
          <div className="flex flex-col gap-[11px] text-sm">
            <a href="#" className="text-neutral-300 hover:text-white">
              من نحن
            </a>
            <a href="#" className="text-neutral-300 hover:text-white">
              وظائف
            </a>
            <a href="#" className="text-neutral-300 hover:text-white">
              المدونة
            </a>
            <a href="#" className="text-neutral-300 hover:text-white">
              الشركاء
            </a>
          </div>
        </div>
        <div>
          <h5 className="mb-4 font-[family-name:var(--font-heading)] text-base text-white">
            المنتج
          </h5>
          <div className="flex flex-col gap-[11px] text-sm">
            <a href="#collect" className="text-neutral-300 hover:text-white">
              الأسعار
            </a>
            <a href="#app" className="text-neutral-300 hover:text-white">
              التطبيق
            </a>
            <a href="#why" className="text-neutral-300 hover:text-white">
              المكافآت
            </a>
            <a href="#faq" className="text-neutral-300 hover:text-white">
              الأسئلة
            </a>
          </div>
        </div>
        <div>
          <h5 className="mb-4 font-[family-name:var(--font-heading)] text-base text-white">
            تواصل
          </h5>
          <div className="flex flex-col gap-[11px] text-sm text-neutral-300">
            <span>‏16 ‏ري-مصر</span>
            <span>hello@remasr.eg</span>
            <span>القاهرة، مصر</span>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-[38px] flex max-w-[1280px] flex-wrap justify-between gap-3 border-t border-white/10 pt-6 text-[13px] text-neutral-500">
        <span>© 2026 ري-مصر. جميع الحقوق محفوظة.</span>
        <div className="flex gap-[22px]">
          <a href="#" className="text-neutral-500 hover:text-neutral-300">
            الخصوصية
          </a>
          <a href="#" className="text-neutral-500 hover:text-neutral-300">
            الشروط
          </a>
        </div>
      </div>
    </footer>
  );
}
