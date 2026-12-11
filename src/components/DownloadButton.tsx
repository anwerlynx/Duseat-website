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
      className={`group duseat-btn-primary h-[48px] gap-2.5 px-5 text-[15.5px] leading-[20px] ${className}`}
    >
      <span className="flex items-center gap-1.5" aria-hidden="true">
        <Image
          src="/svg/icon-apple-white.svg"
          alt=""
          width={16}
          height={18}
          unoptimized
          loading="eager"
          className="h-[17px] w-[15px] shrink-0 brightness-0"
        />
        <Image
          src="/svg/icon-play-white.svg"
          alt=""
          width={22}
          height={22}
          unoptimized
          loading="eager"
          className="h-[18px] w-[18px] shrink-0 brightness-0"
        />
      </span>
      <span className="relative block h-[20px] overflow-hidden leading-[20px]">
        <span className="block whitespace-nowrap transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
          {label}
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-full block whitespace-nowrap transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full"
        >
          {label}
        </span>
      </span>
    </Link>
  );
}
