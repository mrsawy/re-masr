import { trustLogos } from "@/lib/home-data";

export function TrustStrip() {
  return (
    <div className="border-y border-divider bg-surface">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-center gap-[38px] px-[clamp(20px,5vw,72px)] py-[22px] text-[15px] font-semibold text-neutral-500">
        <span className="text-neutral-600">موثوق من:</span>
        {trustLogos.map((logo) => (
          <span key={logo}>{logo}</span>
        ))}
      </div>
    </div>
  );
}
