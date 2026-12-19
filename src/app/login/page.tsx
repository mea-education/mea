import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LoginForm } from "@/components/account/LoginForm";
import { btn } from "@/components/account/ui";

export const metadata: Metadata = { title: "Log in", robots: { index: false } };

export default function LoginPage() {
  return (
    <main className="grid min-h-svh grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-3.5 p-3.5 max-[821px]:min-h-0 max-[821px]:grid-cols-1 max-[821px]:gap-2">
      <section className="flex flex-col justify-between gap-10 rounded-[44px] bg-tomato p-[clamp(28px,4vw,56px)] text-cream max-[821px]:flex-row max-[821px]:items-center max-[821px]:gap-4 max-[821px]:rounded-[28px] max-[821px]:px-5 max-[821px]:py-[18px]">
        <Image className="h-auto w-[min(360px,80%)] max-[821px]:w-28" src="/logos/logo-a.png" width={1000} height={641} alt="Malaysia Education Advisory" loading="eager" />
        <p className="max-w-[22ch] text-2xl leading-[1.35] font-semibold max-[821px]:hidden">One account for your Malaysia plan.</p>
        <Link className={`${btn.gold} self-start max-[821px]:min-h-12 max-[821px]:self-center max-[821px]:px-3.5 max-[821px]:py-2.5 max-[821px]:text-[14px] max-[821px]:whitespace-nowrap`} href="/">Back to the website</Link>
      </section>
      <section className="grid place-items-center px-4 py-6 max-[821px]:px-2.5 max-[821px]:pt-7 max-[821px]:pb-10">
        <LoginForm />
      </section>
    </main>
  );
}
