import type { Metadata } from "next";
import Link from "next/link";
import { MyGrowthLists } from "@/components/my-growth/MyGrowthLists";

export const metadata: Metadata = {
  title: "My Growth",
  description: "Your private space on HerBecoming: saved articles, reading history, and recent conversations.",
  robots: { index: false },
};

export default function MyGrowthPage() {
  return (
    <main className="w-full pt-20">
      <section className="max-w-[1280px] mx-auto px-6 md:px-12 pt-12 md:pt-16 pb-20">
        <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-on-surface-variant mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />
          <span>Personal Space · Stored on this device</span>
        </div>
        <h1 className="font-display-hero text-display-hero-mobile md:text-display-hero tracking-tight text-on-surface mb-4">
          My Growth
        </h1>
        <p className="font-editorial italic text-xl text-on-surface-variant max-w-xl mb-14">
          A quiet ledger of what you have saved and read — yours alone, removable at any time.
        </p>

        <MyGrowthLists />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <Link
            href="/chat"
            className="p-8 border border-outline-variant bg-surface-container-lowest hover:border-primary/50 transition-colors group"
          >
            <span className="text-[10px] uppercase tracking-[0.2em] text-primary font-semibold">A Mentor</span>
            <h3 className="font-headline-sm text-headline-sm text-on-surface mt-2 mb-2">Recent Conversations</h3>
            <p className="text-[14px] text-on-surface-variant leading-relaxed">
              Continue a thread or start a new inquiry in the dialogue space.
            </p>
          </Link>
          <div className="p-8 border border-dashed border-outline-variant">
            <span className="text-[10px] uppercase tracking-[0.2em] text-secondary font-semibold">Decision Journal</span>
            <h3 className="font-headline-sm text-headline-sm text-on-surface-variant mt-2 mb-2">Coming after launch</h3>
            <p className="text-[14px] text-on-surface-variant/70 leading-relaxed">
              A structured record of important decisions — situation, options, and what you learned.
            </p>
          </div>
          <div className="p-8 border border-dashed border-outline-variant">
            <span className="text-[10px] uppercase tracking-[0.2em] text-tertiary font-semibold">My Notes</span>
            <h3 className="font-headline-sm text-headline-sm text-on-surface-variant mt-2 mb-2">Coming after launch</h3>
            <p className="text-[14px] text-on-surface-variant/70 leading-relaxed">
              Personal notes attached to articles and toolkit entries.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
