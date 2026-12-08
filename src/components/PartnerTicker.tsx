"use client";

import { UAE_MARKETS_TICKER } from "@/data/content";

export function PartnerTicker() {
  return (
    <section
      aria-label="Top UAE Real Estate Markets"
      className="relative w-full overflow-hidden py-10 min-[810px]:py-14"
    >
      <div className="ticker-mask mx-auto w-full max-w-[1440px] overflow-hidden">
        <div className="animate-fintap-marquee flex items-center">
          {[0, 1].map((dupIndex) => (
            <ul
              key={dupIndex}
              aria-hidden={dupIndex === 1}
              className="flex shrink-0 items-center gap-[56px] pr-[56px] min-[810px]:gap-[84px] min-[810px]:pr-[84px]"
            >
              {UAE_MARKETS_TICKER.map((market) => (
                <li
                  key={`${dupIndex}-${market.id}`}
                  className="flex h-[56px] shrink-0 items-center justify-center"
                >
                  <span className="select-none text-[18px] font-bold tracking-[0.14em] text-[#C4C4C4] uppercase min-[810px]:text-[20px]">
                    {market.label}
                  </span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
