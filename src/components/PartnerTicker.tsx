"use client";

import Image from "next/image";
import { UAE_DEVELOPERS_TICKER } from "@/data/content";

export function PartnerTicker() {
  return (
    <section
      aria-label="Top UAE Real Estate Developers"
      className="relative w-full overflow-hidden py-10 min-[810px]:py-14"
    >
      <div className="ticker-mask mx-auto w-full max-w-[1440px] overflow-hidden">
        <div className="animate-fintap-marquee flex items-center">
          {[0, 1].map((dupIndex) => (
            <ul
              key={dupIndex}
              aria-hidden={dupIndex === 1}
              className="flex shrink-0 items-center gap-[56px] pr-[56px] min-[810px]:gap-[88px] min-[810px]:pr-[88px]"
            >
              {UAE_DEVELOPERS_TICKER.map((logo) => (
                <li
                  key={`${dupIndex}-${logo.id}`}
                  className="flex h-[72px] shrink-0 items-center justify-center overflow-visible"
                >
                  <Image
                    src={logo.src}
                    alt={dupIndex === 0 ? logo.alt : ""}
                    width={logo.width}
                    height={logo.height}
                    unoptimized
                    loading="lazy"
                    style={{
                      width: `${logo.renderWidth}px`,
                      height: `${logo.renderHeight}px`,
                    }}
                    className="select-none object-contain opacity-95 transition-[filter,opacity] duration-300 dark:opacity-85 dark:brightness-0 dark:invert"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
