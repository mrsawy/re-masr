"use client";

import { useEffect, useRef, useState } from "react";
import { chartBars, chartMonths, impactStats } from "@/lib/home-data";
import { Reveal } from "./reveal";

function useCountUp(target: number, active: boolean) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    const duration = 1700;
    const start = performance.now();
    let frame = 0;

    const tick = (t: number) => {
      let p = Math.min((t - start) / duration, 1);
      p = 1 - Math.pow(1 - p, 3);
      setValue(Math.floor(target * p));
      if (p < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, target]);

  return value.toLocaleString("en-US");
}

function Stat({
  value,
  suffix,
  label,
  active,
}: {
  value: number;
  suffix: string;
  label: string;
  active: boolean;
}) {
  const display = useCountUp(value, active);

  return (
    <div className="text-center">
      <div className="font-[family-name:var(--font-heading)] text-[clamp(30px,3.6vw,48px)] leading-none font-bold text-white">
        <span>{display}</span>
        <span className="text-accent-2-200">{suffix}</span>
        <span className="text-accent-2-200">+</span>
      </div>
      <div className="mt-2 text-sm text-white/72">{label}</div>
    </div>
  );
}

export function ImpactSection() {
  const statsRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<HTMLDivElement>(null);
  const [statsActive, setStatsActive] = useState(false);
  const [chartActive, setChartActive] = useState(false);

  useEffect(() => {
    const statsEl = statsRef.current;
    const chartEl = chartRef.current;
    if (!statsEl || !chartEl) return;

    const statsIo = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setStatsActive(true);
          statsIo.disconnect();
        }
      },
      { threshold: 0.4 },
    );

    const chartIo = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setChartActive(true);
          chartIo.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    statsIo.observe(statsEl);
    chartIo.observe(chartEl);
    return () => {
      statsIo.disconnect();
      chartIo.disconnect();
    };
  }, []);

  return (
    <section
      id="impact"
      className="relative overflow-hidden bg-g-eco px-[clamp(20px,5vw,72px)] py-[clamp(64px,8vw,120px)] text-white"
    >
      <div className="absolute top-[-60px] right-[-40px] size-[340px] animate-spin-slow rounded-full bg-white/[0.06]" />
      <div className="absolute bottom-[-90px] left-[-30px] size-[260px] rounded-full bg-[rgba(201,162,75,.18)] blur-[4px]" />

      <div className="relative mx-auto max-w-[1280px]">
        <Reveal>
          <div className="mb-[60px] text-center">
            <div className="mb-3 text-[15px] font-bold tracking-wide text-accent-2-300">
              أثرنا البيئي
            </div>
            <h2 className="text-[clamp(32px,4.4vw,56px)] tracking-[-0.02em] text-white">
              معًا نبني مصر أنظف
            </h2>
          </div>
        </Reveal>

        <Reveal>
          <div
            ref={statsRef}
            className="mb-16 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-5"
          >
            {impactStats.map((stat) => (
              <Stat
                key={stat.label}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                active={statsActive}
              />
            ))}
          </div>
        </Reveal>

        <Reveal>
          <div className="rounded-[28px] border border-white/[0.16] bg-white/[0.08] px-[34px] py-8 backdrop-blur-sm">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="text-[22px] text-white">النمو الشهري للكيلوغرامات المجمّعة</h4>
              <span className="text-[15px] font-semibold text-accent-2-200">‏2026 ↑ 218%</span>
            </div>
            <div ref={chartRef} className="flex h-[200px] items-end gap-3.5">
              {chartBars.map((h, i) => {
                const height = Math.round(h / 1.2);
                return (
                  <div
                    key={chartMonths[i]}
                    className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                  >
                    <div
                      className={`w-full rounded-t-[9px] rounded-b-sm transition-[height] duration-[1200ms] ease-[cubic-bezier(.2,.7,.2,1)] ${
                        i === chartBars.length - 1
                          ? "bg-g-gold"
                          : "bg-linear-to-t from-white/35 to-white/85"
                      }`}
                      style={{ height: chartActive ? `${height}%` : "0%" }}
                    />
                    <span className="text-[11px] text-white/60">{chartMonths[i]}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
