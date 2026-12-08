"use client";

import Image from "next/image";

const SAMPLE_LIVE_REQUESTS = [
  {
    area: "Dubai Creek Harbour • Off-Plan",
    budget: "3M–5M AED",
    offers: "17 Offers",
    fill: 78,
  },
  {
    area: "Al Barsha • 4BR Ready Villa",
    budget: "3M–4M AED",
    offers: "12 Offers",
    fill: 60,
  },
  {
    area: "JVC • 2BR High-ROI Apartment",
    budget: "1.4M–1.8M AED",
    offers: "9 Offers",
    fill: 42,
  },
];

export function DarkBentoSection() {
  return (
    <section
      aria-label="Duseat Platform Highlights"
      className="relative mx-auto w-full max-w-[1120px] px-5 py-16 min-[810px]:px-10 min-[1200px]:py-24"
    >
      {/* Ambient Blue Halo Blur */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[760px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-[1000px] bg-[#0887FF]/10 blur-[100px] min-[810px]:h-[1089px] min-[810px]:w-[1040px]"
      />

      {/* Bento Grid */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1040px] flex-col gap-6">
        {/* Card 1: Full-width Free for Investors Card + Real Duseat Offer Phone */}
        <article className="fintap-dark-card relative flex min-h-[540px] w-full flex-col justify-between overflow-hidden rounded-[24px] px-7 pt-10 min-[810px]:h-[500px] min-[810px]:min-h-0 min-[810px]:flex-row min-[810px]:items-center min-[810px]:px-16 min-[810px]:pt-0">
          <div className="relative z-10 max-w-[440px]">
            <h3 className="text-[40px] font-semibold leading-[1.1] tracking-[-0.03em] text-white min-[810px]:text-[52px] min-[1200px]:text-[58px]">
              100% free <span className="text-white/30">for</span> property{" "}
              <span className="text-white/30">investors</span>
            </h3>
          </div>

          <div className="relative mt-8 flex w-full justify-center min-[810px]:absolute min-[810px]:bottom-0 min-[810px]:right-0 min-[810px]:top-0 min-[810px]:mt-0 min-[810px]:w-[520px] min-[810px]:justify-center">
            <Image
              src="/images/duseat/screen-4.png"
              alt="Duseat app displaying 17 RERA verified agent offers on an investor request"
              width={1080}
              height={1920}
              sizes="(min-width: 810px) 380px, 82vw"
              className="h-auto w-[280px] rotate-[-6deg] object-contain drop-shadow-[0_24px_48px_rgba(0,0,0,0.55)] min-[810px]:absolute min-[810px]:top-[24px] min-[810px]:w-[360px]"
            />
          </div>
        </article>

        {/* Bottom 2-Column Row */}
        <div className="grid grid-cols-1 gap-6 min-[810px]:grid-cols-2">
          {/* Card 2: Live Investor Requests Stack */}
          <article className="fintap-dark-card relative flex flex-col justify-between overflow-hidden rounded-[24px] px-7 pb-10 pt-10 min-[810px]:h-[564px] min-[810px]:px-14 min-[810px]:pb-12 min-[810px]:pt-14">
            <p className="text-[20px] font-semibold leading-[1.24] tracking-[-0.03em] text-white/30 min-[810px]:text-[24px]">
              <span className="text-white">Verified offers in 1–3 hours.</span>{" "}
              Post your budget, Dubai area, payment plan, and ROI goals once —
              RERA-verified agents compete with structured proposals.
            </p>

            {/* Stacked Dark Live Request Cards matching FinTap BNPL card aesthetic */}
            <div className="mt-8 flex flex-col gap-2.5">
              {SAMPLE_LIVE_REQUESTS.map((req, idx) => (
                <div
                  key={req.area}
                  style={{ opacity: 1 - idx * 0.24 }}
                  className="rounded-[14px] border border-white/[0.08] bg-[#161822]/90 px-4 py-3.5 shadow-[0_10px_24px_rgba(0,0,0,0.35)]"
                >
                  <div className="flex items-center justify-between gap-2 text-[13px] font-medium text-white/80">
                    <span className="truncate">{req.area}</span>
                    <span className="shrink-0 text-[12px] text-[#0888FF]">
                      {req.offers}
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between text-[12px] font-semibold text-white">
                    <span>{req.budget}</span>
                    <span className="text-white/40">Cash / Off-plan</span>
                  </div>
                  <div className="mt-2.5 h-[4px] w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      style={{ width: `${req.fill}%` }}
                      className="h-full rounded-full bg-[#24FF7B]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </article>

          {/* Right Stacked Column: Card 3 + Card 4 */}
          <div className="flex flex-col gap-6">
            {/* Card 3: Solid Brand Blue Card */}
            <article className="relative flex min-h-[260px] flex-col justify-center overflow-hidden rounded-[24px] bg-[#0788FF] px-7 py-10 min-[810px]:h-[368px] min-[810px]:px-14">
              <h3 className="max-w-[390px] text-[36px] font-semibold leading-[1.1] tracking-[-0.03em] text-white/50 min-[810px]:text-[44px] min-[1200px]:text-[48px]">
                Designed for{" "}
                <span className="text-white">smart control</span> of your UAE
                deals.
              </h3>
            </article>

            {/* Card 4: Close Chats Anytime */}
            <article className="fintap-dark-card relative flex min-h-[150px] flex-col justify-center overflow-hidden rounded-[24px] px-7 py-10 min-[810px]:h-[172px] min-[810px]:px-10 min-[810px]:py-12">
              <h3 className="text-[22px] font-semibold leading-[1.2] tracking-[-0.03em] text-white min-[810px]:text-[28px] min-[1200px]:text-[32px]">
                <span className="block">Close chats anytime</span>
                <span className="block text-white/30">
                  with full investor privacy
                </span>
              </h3>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
