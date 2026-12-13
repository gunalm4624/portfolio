import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

/**
 * BumpMate's own look for its App Store pages: the app's warm cream, the peach glow at the top,
 * a serif for headings (New York on Apple devices, like the app) and the terracotta accent.
 * Flat on purpose: hairline borders, no shadows. Deliberately separate from the portfolio theme.
 */
export const bumpmate = {
  email: "gunalm4624@gmail.com",
  privacyHref: "/projects/bumpmate/privacy",
  supportHref: "/projects/bumpmate/support",
};

/** Headings use the system serif, which is New York on iPhone, iPad and Mac. */
export const serif = "font-[ui-serif,'New_York',Georgia,'Times_New_Roman',serif]";
const sans = "font-[-apple-system,BlinkMacSystemFont,'SF_Pro_Text',system-ui,'Segoe_UI',Roboto,sans-serif]";

export function BumpMateShell({ children }: { children: ReactNode }) {
  return (
    <div className={`relative min-h-screen overflow-x-clip bg-[#FAF7F2] text-[#1D1A17] ${sans}`}>
      {/* The app's peach glow at the top of every screen */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[linear-gradient(to_bottom,#FBE7D8,rgba(250,247,242,0))]"
      />
      <div className="relative mx-auto flex min-h-screen w-full max-w-3xl flex-col px-5 pb-16 pt-8 sm:px-8">
        <header className="flex items-center justify-between gap-4">
          <Link href={bumpmate.supportHref} className="flex items-center gap-3">
            <Image src="/bumpmate/logo.png" alt="" width={36} height={36} className="h-9 w-9 rounded-[22%]" />
            <span className={`${serif} text-xl tracking-[-0.01em]`}>BumpMate</span>
          </Link>
          <nav className="flex items-center gap-2 text-sm">
            <Link
              href={bumpmate.supportHref}
              className="rounded-full border border-[#1D1A17]/10 bg-white/70 px-4 py-2 text-[#67625E] transition-colors hover:bg-white hover:text-[#1D1A17]"
            >
              Support
            </Link>
            <Link
              href={bumpmate.privacyHref}
              className="rounded-full border border-[#1D1A17]/10 bg-white/70 px-4 py-2 text-[#67625E] transition-colors hover:bg-white hover:text-[#1D1A17]"
            >
              Privacy
            </Link>
          </nav>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="mt-16 text-sm text-[#67625E]">
          BumpMate: Pregnancy for Dads, by Gunal M ·{" "}
          <a
            href={`mailto:${bumpmate.email}`}
            className="underline decoration-[#67625E]/30 underline-offset-4 hover:text-[#1D1A17]"
          >
            {bumpmate.email}
          </a>
        </footer>
      </div>
    </div>
  );
}

/** The app's week dots: filled up to `filled`, the current one darkest. */
export function WeekDots({ filled = 14, total = 40 }: { filled?: number; total?: number }) {
  const warm = ["#F6CF8E", "#F0A84B", "#E0782E", "#B4521E"];
  return (
    <div
      aria-hidden
      className="grid w-full max-w-[440px] gap-[3px] sm:gap-[4px]"
      style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}
    >
      {Array.from({ length: total }, (_, i) => {
        const color =
          i === filled - 1 ? "#6A2B10" : i < filled ? warm[Math.min(3, Math.floor((i / filled) * 4))] : "#E7E1DA";
        return <span key={i} className="aspect-square rounded-full" style={{ backgroundColor: color }} />;
      })}
    </div>
  );
}

export function PageTitle({
  eyebrow,
  title,
  accent,
  children,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  children: ReactNode;
}) {
  return (
    <section className="pb-10 pt-14">
      <WeekDots />
      <p className="mt-8 text-[13px] font-medium uppercase tracking-[0.08em] text-[#67625E]">{eyebrow}</p>
      <h1 className={`${serif} mt-3 text-5xl leading-[1.05] tracking-[-0.02em] sm:text-6xl`}>
        {title} <em className="text-[#A9521A]">{accent}</em>
      </h1>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#67625E]">{children}</p>
    </section>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-3xl border border-[#1D1A17]/[0.07] bg-white p-6 sm:p-8 ${className}`}>{children}</div>
  );
}

export const link = "text-[#A9521A] underline decoration-[#A9521A]/30 underline-offset-4 hover:decoration-[#A9521A]";
