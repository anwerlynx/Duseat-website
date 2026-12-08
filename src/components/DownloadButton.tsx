"use client";

import Image from "next/image";
import Link from "next/link";

interface DownloadButtonProps {
  className?: string;
  label?: string;
}

export function DownloadButton({
  className = "",
  label = "Download Duseat",
}: DownloadButtonProps) {
  return (
    <Link
      href="/QR"
      className={`inline-flex h-[46px] items-center justify-center gap-2.5 rounded-[14px] bg-[#0888FF] px-5 text-[16px] font-medium leading-[19px] tracking-[-0.01em] text-white transition-colors duration-150 hover:bg-[#0888FF]/90 active:bg-[#0075E3] select-none ${className}`}
    >
      <span className="flex items-center gap-1.5" aria-hidden="true">
        <Image
          src="/svg/icon-apple-white.svg"
          alt=""
          width={16}
          height={18}
          unoptimized
          loading="eager"
          className="h-[17px] w-[15px] shrink-0"
        />
        <Image
          src="/svg/icon-play-white.svg"
          alt=""
          width={22}
          height={22}
          unoptimized
          loading="eager"
          className="h-[18px] w-[18px] shrink-0"
        />
      </span>
      <span className="whitespace-nowrap">{label}</span>
    </Link>
  );
}
