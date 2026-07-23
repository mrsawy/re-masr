"use client";

import { useState } from "react";
import { contacts, materialChips } from "@/lib/home-data";
import { ContactIcon, RecycleIcon } from "./icons";
import { Reveal } from "./reveal";

const socialPaths = [
  "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",
  null,
  "M22 4a10 10 0 0 1-3 1.4A4.6 4.6 0 0 0 12 9v1A11 11 0 0 1 3 4s-4 9 5 13a12 12 0 0 1-7 2c9 5 20 0 20-11.5 0-.3 0-.6-.1-.8A7.7 7.7 0 0 0 22 4Z",
  null,
] as const;

export function ContactSection() {
  const [selected, setSelected] = useState<string[]>([
    materialChips[0],
    materialChips[1],
  ]);

  function toggle(mat: string) {
    setSelected((prev) =>
      prev.includes(mat) ? prev.filter((m) => m !== mat) : [...prev, mat],
    );
  }

  return (
    <section
      id="contact"
      className="mx-auto max-w-[1280px] px-[clamp(20px,5vw,72px)] py-[clamp(60px,8vw,120px)]"
    >
      <div className="grid items-stretch gap-[clamp(28px,4vw,56px)] lg:grid-cols-2">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] bg-g-eco px-[clamp(28px,4vw,48px)] py-[clamp(28px,4vw,48px)] text-white">
            <div className="absolute bottom-[-70px] left-[-40px] size-[240px] rounded-full bg-white/[0.08]" />
            <h2 className="relative mb-4 text-[clamp(28px,3.4vw,42px)] text-white">
              اطلب استلامك الأول اليوم
            </h2>
            <p className="relative mb-9 text-[17px] leading-[1.6] text-white/85">
              فريقنا جاهز في القاهرة والجيزة والإسكندرية. تواصل معنا بأي طريقة
              تناسبك.
            </p>
            <div className="relative flex flex-col gap-5">
              {contacts.map((item) => (
                <div key={item.title} className="flex items-center gap-[15px]">
                  <div className="grid size-12 shrink-0 place-items-center rounded-[14px] bg-white/14">
                    <ContactIcon name={item.icon} size={23} className="text-white" />
                  </div>
                  <div>
                    <div className="text-[13px] text-white/70">{item.title}</div>
                    <div
                      dir="ltr"
                      className="font-[family-name:var(--font-heading)] text-lg font-semibold text-white"
                    >
                      {item.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="relative mt-9 flex gap-3">
              {socialPaths.map((path, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="حساب التواصل"
                  className="btn-eco grid size-[46px] place-items-center rounded-[14px] bg-white/14 hover:bg-white/28"
                >
                  {path ? (
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#fff"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d={path} />
                    </svg>
                  ) : i === 1 ? (
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#fff"
                      strokeWidth="2"
                    >
                      <rect x="2" y="2" width="20" height="20" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="1.2" fill="#fff" stroke="none" />
                    </svg>
                  ) : (
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#fff"
                      strokeWidth="2"
                    >
                      <path d="M22.5 6.5a3 3 0 0 0-2.1-2.1C18.6 4 12 4 12 4s-6.6 0-8.4.4A3 3 0 0 0 1.5 6.5 31 31 0 0 0 1 12a31 31 0 0 0 .5 5.5 3 3 0 0 0 2.1 2.1C5.4 20 12 20 12 20s6.6 0 8.4-.4a3 3 0 0 0 2.1-2.1A31 31 0 0 0 23 12a31 31 0 0 0-.5-5.5Z" />
                      <path d="m10 15 5-3-5-3z" fill="#1F7A4D" stroke="none" />
                    </svg>
                  )}
                </a>
              ))}
            </div>
            <div className="relative mt-[34px] aspect-[16/8] overflow-hidden rounded-[20px] bg-[linear-gradient(135deg,#175f3c,#2f9463_50%,#c9a24b33)]">
              <div className="absolute inset-0 opacity-50 [background-image:linear-gradient(#ffffff22_1px,transparent_1px),linear-gradient(90deg,#ffffff22_1px,transparent_1px)] [background-size:36px_36px]" />
              <div className="absolute top-1/3 right-1/3 size-3 rounded-full bg-accent-2 shadow-[0_0_0_8px_rgba(201,162,75,.25)]" />
              <div className="absolute top-1/2 left-1/4 size-2.5 rounded-full bg-white shadow-[0_0_0_6px_rgba(255,255,255,.2)]" />
              <div className="absolute right-4 bottom-3 flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold backdrop-blur">
                <RecycleIcon size={14} />
                تغطية القاهرة الكبرى
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <form
            className="rounded-[32px] border border-divider bg-surface px-[clamp(28px,4vw,48px)] py-[clamp(28px,4vw,48px)] shadow-[0_30px_70px_-40px_rgba(12,48,31,.4)]"
            onSubmit={(e) => e.preventDefault()}
          >
            <h3 className="mb-1.5 text-[26px]">نموذج طلب الاستلام</h3>
            <p className="mb-[26px] text-[15px] text-neutral-600">
              املأ بياناتك وسنتواصل معك خلال دقائق.
            </p>
            <div className="mb-4 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold">الاسم</span>
                <input
                  placeholder="أحمد محمد"
                  className="w-full rounded-[14px] border border-divider bg-neutral-100 px-4 py-3.5 text-[15px] text-text outline-none focus:border-accent-500"
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold">رقم الهاتف</span>
                <input
                  placeholder="‏01x xxxx xxxx"
                  className="w-full rounded-[14px] border border-divider bg-neutral-100 px-4 py-3.5 text-[15px] text-text outline-none focus:border-accent-500"
                />
              </label>
            </div>
            <label className="mb-4 block">
              <span className="mb-1.5 block text-sm font-semibold">العنوان</span>
              <input
                placeholder="المدينة، الحي، الشارع"
                className="w-full rounded-[14px] border border-divider bg-neutral-100 px-4 py-3.5 text-[15px] text-text outline-none focus:border-accent-500"
              />
            </label>
            <div className="mb-[18px]">
              <span className="mb-2.5 block text-sm font-semibold">المواد</span>
              <div className="flex flex-wrap gap-2">
                {materialChips.map((mat) => {
                  const on = selected.includes(mat);
                  return (
                    <button
                      key={mat}
                      type="button"
                      onClick={() => toggle(mat)}
                      className={`rounded-full border px-[15px] py-2 text-sm transition-colors ${
                        on
                          ? "border-accent-600 bg-accent-600 text-white"
                          : "border-divider bg-neutral-100 text-text"
                      }`}
                    >
                      {mat}
                    </button>
                  );
                })}
              </div>
            </div>
            <label className="mb-[22px] block">
              <span className="mb-1.5 block text-sm font-semibold">ملاحظات</span>
              <textarea
                placeholder="أي تفاصيل إضافية..."
                className="min-h-[84px] w-full resize-y rounded-[14px] border border-divider bg-neutral-100 px-4 py-3.5 text-[15px] text-text outline-none focus:border-accent-500"
              />
            </label>
            <button
              type="submit"
              className="btn-eco w-full cursor-pointer rounded-full border-0 bg-g-eco py-4 font-[family-name:var(--font-heading)] text-lg font-semibold text-white shadow-[0_16px_34px_-14px_rgba(31,122,77,.8)]"
            >
              تأكيد طلب الاستلام
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
