import Link from "next/link";
import { Header } from "@/components/Header";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center bg-[#00010A] px-5 text-center">
      <Header isDark showMobileFloatingCta={false} />

      <main className="flex flex-col items-center">
        <h1 className="text-gradient-404-fade text-[40px] font-semibold leading-[1.2] tracking-[-0.04em] min-[810px]:text-[60px]">
          This page does not exist
        </h1>

        <p className="mt-3 text-[15px] font-medium leading-[1.25] tracking-[-0.04em] text-white/50 min-[810px]:text-[16px]">
          Try connecting with website admins or reload later, sorry (
        </p>

        <Link
          href="/"
          className="mt-7 inline-flex h-[44px] items-center justify-center rounded-[12px] border border-white/20 bg-transparent px-6 text-[16px] font-medium leading-[1.2] tracking-[-0.04em] text-white/90 transition-colors duration-150 hover:border-white/40 hover:bg-white/[0.06]"
        >
          Go Home
        </Link>
      </main>
    </div>
  );
}
