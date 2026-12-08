"use client";

import Image from "next/image";

export function DarkBentoSection() {
  return (
    <section
      aria-label="Dark Feature Highlights"
      className="relative mx-auto w-full max-w-[1120px] px-5 py-16 min-[810px]:px-10 min-[1200px]:py-24"
    >
      {/* Ambient Blue Halo Blur */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[760px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-[1000px] bg-[#0887FF]/10 blur-[100px] min-[810px]:h-[1089px] min-[810px]:w-[1040px]"
      />

      {/* Bento Grid */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1040px] flex-col gap-6">
        {/* Card 1: Full-width Transfer Commission Card */}
        <article className="fintap-dark-card relative flex min-h-[540px] w-full flex-col justify-between overflow-hidden rounded-[24px] px-7 pt-10 min-[810px]:h-[500px] min-[810px]:min-h-0 min-[810px]:flex-row min-[810px]:items-center min-[810px]:px-16 min-[810px]:pt-0">
          <div className="relative z-10 max-w-[420px]">
            <h3 className="text-[40px] font-semibold leading-[1.1] tracking-[-0.03em] text-white min-[810px]:text-[52px] min-[1200px]:text-[60px]">
              Low <span className="text-white/30">percent</span> commission{" "}
              <span className="text-white/30">for</span> transfers
            </h3>
          </div>

          <div className="relative mt-8 flex w-full justify-center min-[810px]:absolute min-[810px]:bottom-0 min-[810px]:right-0 min-[810px]:top-0 min-[810px]:mt-0 min-[810px]:w-[588px] min-[810px]:justify-start">
            <Image
              src="/images/dark-transfer-phone.png"
              alt="FinTap transfer interface showing $1000 transfer with 0.3% low commission"
              width={1206}
              height={1656}
              sizes="(min-width: 810px) 570px, 90vw"
              className="h-auto w-[310px] object-contain min-[810px]:absolute min-[810px]:left-0 min-[810px]:top-[18px] min-[810px]:w-[570px] min-[810px]:max-w-none"
            />
          </div>
        </article>

        {/* Bottom 2-Column Row */}
        <div className="grid grid-cols-1 gap-6 min-[810px]:grid-cols-2">
          {/* Card 2: Buy Now, Pay Later */}
          <article className="fintap-dark-card relative flex flex-col justify-between overflow-hidden rounded-[24px] px-7 pb-10 pt-10 min-[810px]:h-[564px] min-[810px]:px-16 min-[810px]:pb-14 min-[810px]:pt-16">
            <p className="text-[20px] font-semibold leading-[1.22] tracking-[-0.03em] text-white/30 min-[810px]:text-[24px]">
              <span className="text-white">Buy now, pay later.</span> Make
              purchases now and pay in small, easy parts later. Great for big
              buys, making them easy to afford without paying all at once.
            </p>

            <div className="mt-10 flex w-full justify-center min-[810px]:mt-8">
              <Image
                src="/images/dark-bnpl-cards.png"
                alt="Buy now pay later installment schedule cards"
                width={1520}
                height={908}
                sizes="(min-width: 810px) 380px, 85vw"
                className="h-auto w-full max-w-[380px] object-contain"
              />
            </div>
          </article>

          {/* Right Stacked Column: Card 3 + Card 4 */}
          <div className="flex flex-col gap-6">
            {/* Card 3: Solid Brand Blue Card */}
            <article className="relative flex min-h-[260px] flex-col justify-center overflow-hidden rounded-[24px] bg-[#0788FF] px-7 py-10 min-[810px]:h-[368px] min-[810px]:px-14">
              <h3 className="max-w-[390px] text-[38px] font-semibold leading-[1.1] tracking-[-0.03em] text-white/50 min-[810px]:text-[46px] min-[1200px]:text-[50px]">
                Designed for{" "}
                <span className="text-white">wise control</span> of your money.
              </h3>
            </article>

            {/* Card 4: Real-Time Notifications */}
            <article className="fintap-dark-card relative flex min-h-[150px] flex-col justify-center overflow-hidden rounded-[24px] px-7 py-10 min-[810px]:h-[172px] min-[810px]:px-10 min-[810px]:py-12">
              <h3 className="text-[22px] font-semibold leading-[1.2] tracking-[-0.03em] text-white min-[810px]:text-[28px] min-[1200px]:text-[32px]">
                <span className="block">Get real-time notifications</span>
                <span className="block text-white/30">
                  about all your transactions
                </span>
              </h3>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
