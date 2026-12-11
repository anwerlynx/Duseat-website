import Link from "next/link";
import { Header } from "@/components/Header";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center bg-[#09090B] px-5 text-center">
      <Header isDark showMobileFloatingCta={false} />

      <main className="flex flex-col items-center">
        <h1 className="text-gradient-404-fade text-[40px] font-semibold leading-[1.2] tracking-[-0.04em] min-[810px]:text-[60px]">
          This page does not exist
        </h1>

        <p className="mt-3 text-[15px] font-medium leading-[1.25] tracking-[-0.04em] text-white/50 min-[810px]:text-[16px]">
          Return to Duseat home to explore verified UAE real estate deals
        </p>

        <Link
          href="/"
          className="duseat-btn-primary mt-7 h-[46px] px-6 text-[15px]"
        >
          Go Home
        </Link>
      </main>
    </div>
  );
}
