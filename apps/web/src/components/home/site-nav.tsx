"use client";

import { useState } from "react";
import { navLinks } from "@/lib/home-data";
import { CloseIcon, MenuIcon, RecycleIcon } from "./icons";

export function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-divider bg-[color-mix(in_srgb,var(--color-bg)_78%,transparent)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1280px] items-center gap-5 px-[clamp(20px,5vw,72px)] py-4 lg:gap-7">
        <div className="ml-auto flex items-center gap-2.5">
          <div className="grid size-10 place-items-center rounded-[13px] bg-g-eco shadow-[0_6px_16px_-6px_rgba(31,122,77,.7)]">
            <RecycleIcon size={22} className="text-white" />
          </div>
          <span className="font-[family-name:var(--font-heading)] text-[22px] font-bold tracking-tight">
            ري-مصر
          </span>
        </div>

        <div className="hidden items-center gap-[26px] text-[15px] font-medium md:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="navlink text-text">
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="btn-eco hidden rounded-full bg-g-eco px-[22px] py-[11px] font-[family-name:var(--font-heading)] text-[15px] font-semibold text-white shadow-[0_10px_24px_-10px_rgba(31,122,77,.8)] sm:inline-flex"
        >
          اطلب استلامًا
        </a>

        <button
          type="button"
          aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
          className="grid size-10 place-items-center rounded-xl border border-divider bg-surface text-text md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-divider bg-surface px-[clamp(20px,5vw,72px)] py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-xl px-3 py-2.5 text-[15px] font-medium text-text hover:bg-accent-100"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="btn-eco mt-1 rounded-full bg-g-eco px-5 py-3 text-center font-[family-name:var(--font-heading)] text-[15px] font-semibold text-white"
              onClick={() => setOpen(false)}
            >
              اطلب استلامًا
            </a>
          </div>
        </div>
      ) : null}
    </nav>
  );
}
