"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { DUSEAT_LINKS, FOOTER_LINK_GROUPS } from "@/data/content";
import { FloatingCloudAccent } from "./FloatingClouds";
import { useTheme } from "./ThemeProvider";

export function RollingPillButton({
  label,
  type = "button",
  href,
  inverted = false,
  className = "",
}: {
  label: string;
  type?: "button" | "submit";
  href?: string;
  inverted?: boolean;
  className?: string;
}) {
  const inner = (
    <span className="relative block h-[20px] overflow-hidden leading-[20px]">
      <span className="block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
        {label}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-full block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full"
      >
        {label}
      </span>
    </span>
  );

  const baseClass = `group inline-flex items-center justify-center rounded-full font-medium transition-all duration-300 active:scale-[0.98] ${
    inverted
      ? "bg-[#00C2CB] text-white shadow-[0_6px_22px_rgba(0,194,203,0.32)] hover:bg-[#00B1B9]"
      : "bg-[#131515] text-white shadow-[0_4px_10px_rgba(19,21,21,0.35),0_10px_32px_rgba(19,21,21,0.28)] hover:bg-black"
  } ${className}`;

  if (href) {
    const isExternal = href.startsWith("http") || href.startsWith("mailto:");
    return isExternal ? (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        className={baseClass}
      >
        {inner}
      </a>
    ) : (
      <Link href={href} className={baseClass}>
        {inner}
      </Link>
    );
  }

  return (
    <button type={type} className={baseClass}>
      {inner}
    </button>
  );
}

export function HabitlineFooter() {
  const { isDarkTheme } = useTheme();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer
      className={`relative z-10 w-full transition-colors duration-500 ${
        isDarkTheme
          ? "bg-[#070709] text-white"
          : "bg-white text-[#131515]"
      }`}
    >
      <FloatingCloudAccent variant="footer-mist" darkFooter={isDarkTheme} />
      <div className="relative z-20 mx-auto w-full max-w-[1220px] px-5 pb-[32px] pt-[72px] min-[810px]:px-10 min-[810px]:pt-[84px]">
        {/* Top Row: Left Brand + Newsletter Form | Right 3 Structured Link Columns */}
        <div className="flex flex-col justify-between gap-12 min-[980px]:flex-row min-[980px]:gap-16">
          {/* Left Newsletter Column (Exact Habitline Proportions) */}
          <div className="flex w-full max-w-[480px] flex-col">
            <Link
              href="/"
              aria-label="Duseat Home"
              className="inline-block w-fit"
            >
              <Image
                src={
                  isDarkTheme
                    ? "/svg/logo-duseat-dark.svg"
                    : "/svg/logo-duseat-light.svg"
                }
                alt="Duseat"
                width={154}
                height={36}
                unoptimized
                className="h-[32px] w-[137px] object-contain object-left"
              />
            </Link>

            <h3
              className={`mt-7 text-[20px] font-semibold leading-[1.25] tracking-[-0.03em] min-[810px]:text-[22px] ${
                isDarkTheme ? "text-white" : "text-[#131515]"
              }`}
            >
              Stay ahead of the UAE market
            </h3>
            <p
              className={`mt-1.5 text-[14.5px] font-normal leading-[1.5] tracking-[-0.01em] min-[810px]:text-[15px] ${
                isDarkTheme ? "text-white/60" : "text-[#5C6060]"
              }`}
            >
              No spam. Weekly Dubai ROI data &amp; verified agent insights.
            </p>

            {/* Exact Habitline Single-Row Pill Input + Rolling Subscribe Pill */}
            <form
              onSubmit={handleSubmit}
              className="mt-5 flex w-full flex-col gap-2.5 min-[360px]:flex-row min-[360px]:items-center"
            >
              <label htmlFor="duseat-newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="duseat-newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder="Enter email address"
                className={`h-[46px] w-full min-w-0 flex-1 rounded-full px-5 text-[14px] transition-all focus:outline-none focus:ring-2 min-[810px]:h-[50px] min-[810px]:px-6 min-[810px]:text-[15px] ${
                  isDarkTheme
                    ? "border border-white/10 bg-[#141418] text-white placeholder:text-white/40 focus:border-[#00C2CB]/45 focus:bg-[#1B1B20] focus:ring-[#00C2CB]/25"
                    : "bg-[#EFEFF1] text-[#131515] placeholder:text-[#8E9191] focus:bg-[#E8E9EC] focus:ring-[#131515]/15"
                }`}
              />
              <RollingPillButton
                type="submit"
                inverted={isDarkTheme}
                label={subscribed ? "Subscribed" : "Subscribe"}
                className="h-[46px] shrink-0 cursor-pointer px-6 text-[14px] min-[810px]:h-[50px] min-[810px]:px-7 min-[810px]:text-[15px]"
              />
            </form>

            {subscribed && (
              <p className="mt-3 text-[13px] font-medium text-[#00C2CB]">
                You&apos;re subscribed to Duseat UAE market briefings.
              </p>
            )}
          </div>

          {/* Right 3 Columns */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 min-[600px]:grid-cols-3 min-[980px]:gap-x-14">
            {FOOTER_LINK_GROUPS.map((group) => (
              <div key={group.title} className="flex flex-col">
                <p
                  className={`mb-4 text-[13px] font-medium tracking-[-0.01em] ${
                    isDarkTheme ? "text-white" : "text-[#131515]"
                  }`}
                >
                  {group.title}
                </p>
                <ul className="flex flex-col gap-1.5">
                  {group.links.map((item) => {
                    const isExternal =
                      item.href.startsWith("http") ||
                      item.href.startsWith("mailto:");
                    const isNewBadge = item.label === "Global Investor";
                    const linkClass = `inline-flex min-h-[28px] items-center gap-2 py-0.5 whitespace-nowrap text-[15px] font-normal leading-[1.35] tracking-[-0.015em] transition-colors duration-200 min-[810px]:text-[17px] ${
                      isDarkTheme
                        ? "text-white/70 hover:text-white"
                        : "text-[#494D4D] hover:text-[#131515]"
                    }`;

                    return (
                      <li key={item.label}>
                        {isExternal ? (
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={linkClass}
                          >
                            <span>{item.label}</span>
                          </a>
                        ) : (
                          <Link href={item.href} className={linkClass}>
                            <span>{item.label}</span>
                            {isNewBadge && (
                              <span
                                className={`inline-flex items-center rounded-full px-2 py-[2px] text-[11px] font-semibold leading-none ${
                                  isDarkTheme
                                    ? "bg-[#00C2CB] text-[#041214]"
                                    : "bg-[#131515] text-white"
                                }`}
                              >
                                New
                              </span>
                            )}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Hairline Divider: Legal Credits Left | Circular Social Pills Right */}
        <div
          className={`mt-16 flex flex-col items-start justify-between gap-5 border-t pt-7 min-[720px]:flex-row min-[720px]:items-center ${
            isDarkTheme ? "border-white/10" : "border-black/[0.07]"
          }`}
        >
          <p
            className={`text-[14px] font-normal tracking-[-0.01em] ${
              isDarkTheme ? "text-white/60" : "text-[#595D5D]"
            }`}
          >
            © 2025{" "}
            <a
              href={DUSEAT_LINKS.triplexPortal}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex min-h-[28px] items-center font-medium underline-offset-4 hover:underline ${
                isDarkTheme ? "text-white" : "text-[#131515]"
              }`}
            >
              Triplex Portal
            </a>
            . All rights reserved · License Number 1411520.
          </p>

          {/* Circular Social Icon Pills */}
          <div className="flex items-center gap-2.5">
            {[
              {
                href: DUSEAT_LINKS.email,
                label: "Email Duseat",
                external: false,
                icon: (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
                    <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ),
              },
              {
                href: DUSEAT_LINKS.appStore,
                label: "Duseat on App Store",
                external: true,
                icon: (
                  <svg width="15" height="17" viewBox="0 0 16 18" fill="currentColor" aria-hidden="true">
                    <path d="M13.3 9.5c0-2 1.6-3 1.7-3.1-.9-1.4-2.4-1.6-2.9-1.6-1.2-.1-2.4.7-3 .7-.6 0-1.6-.7-2.6-.7-1.3 0-2.6.8-3.3 2-1.4 2.4-.4 6 1 8 .7 1 1.5 2 2.5 2 1 0 1.4-.6 2.6-.6 1.2 0 1.5.6 2.6.6 1.1 0 1.8-1 2.4-2 .8-1.1 1.1-2.2 1.1-2.2-.1 0-2.1-.8-2.1-3.1zM11.2 3.4c.5-.7.9-1.6.8-2.5-.8 0-1.7.5-2.3 1.2-.5.6-.9 1.5-.8 2.4.9.1 1.8-.4 2.3-1.1z" />
                  </svg>
                ),
              },
              {
                href: DUSEAT_LINKS.googlePlay,
                label: "Duseat on Google Play",
                external: true,
                icon: (
                  <svg width="14" height="15" viewBox="0 0 24 26" fill="currentColor" aria-hidden="true">
                    <path d="M2.2 1.1C1.7 1.4 1.4 2 1.4 2.8v20.4c0 .8.3 1.4.8 1.7l11.2-11.9L2.2 1.1zm12.8 13.1l-11 11.4c.6.2 1.4.1 2.2-.4l12.6-7.2-3.8-3.8zm5.3-3l-3.4-1.9-3.6 3.7 3.6 3.7 3.4-1.9c1.2-.7 1.2-2.9 0-3.6zM4 0.4l11 11.4 3.8-3.8L6.2.8C5.4.3 4.6.2 4 .4z" />
                  </svg>
                ),
              },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.external ? "_blank" : undefined}
                rel={social.external ? "noopener noreferrer" : undefined}
                aria-label={social.label}
                className={`flex h-[38px] w-[38px] items-center justify-center rounded-full transition-all duration-200 ${
                  isDarkTheme
                    ? "bg-white/[0.08] text-white/75 hover:bg-white hover:text-[#070709]"
                    : "bg-[#F2F2F4] text-[#494D4D] hover:bg-[#131515] hover:text-white"
                }`}
              >
                {social.icon}
              </a>
            ))}
            <Link
              href="/QR"
              aria-label="Scan Duseat QR Code"
              className={`flex h-[38px] w-[38px] items-center justify-center rounded-full transition-all duration-200 ${
                isDarkTheme
                  ? "bg-white/[0.08] text-white/75 hover:bg-white hover:text-[#070709]"
                  : "bg-[#F2F2F4] text-[#494D4D] hover:bg-[#131515] hover:text-white"
              }`}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="3" y="3" width="7" height="7" rx="1.2" stroke="currentColor" strokeWidth="1.9" />
                <rect x="14" y="3" width="7" height="7" rx="1.2" stroke="currentColor" strokeWidth="1.9" />
                <rect x="3" y="14" width="7" height="7" rx="1.2" stroke="currentColor" strokeWidth="1.9" />
                <path d="M14 14h3v3h-3zM18 18h3v3h-3zM14 20h2" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
