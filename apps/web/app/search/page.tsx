import type { Metadata } from "next";
import { Suspense } from "react";
import SearchClient from "@/components/search/SearchClient";

export const metadata: Metadata = {
  title: "Search the Archive",
  description:
    "Search articles, conversation scripts, real-life cases, thinking frameworks, quotes and insights across the HerBecoming archive.",
  robots: { index: false },
};

export const dynamic = "force-static";

export default function SearchPage() {
  return (
    <main className="w-full pt-20">
      {/* Hero */}
      <div className="relative w-full overflow-hidden bg-surface pb-16">
        <div className="absolute -top-24 left-1/4 w-[600px] h-[300px] bg-primary-fixed/20 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <div className="absolute -top-10 right-1/4 w-[400px] h-[220px] bg-secondary-fixed/20 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <Suspense fallback={null}>
          <SearchClient />
        </Suspense>
      </div>
    </main>
  );
}
