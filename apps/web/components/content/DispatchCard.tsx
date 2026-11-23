import Link from "next/link";
import Image from "next/image";
import type { Article } from "@/lib/content/types";
import { cover } from "@/lib/content/images";

/** Category label → accent color, per stitch digest rules. */
export function categoryTone(category: string): string {
  switch (category) {
    case "growth":
      return "text-primary";
    case "relationships":
      return "text-secondary";
    case "career":
      return "text-on-surface";
    default:
      return "text-secondary";
  }
}

export function categoryLabel(category: string): string {
  switch (category) {
    case "growth":
      return "Growth";
    case "relationships":
      return "Relationships";
    case "career":
      return "Career & Purpose";
    default:
      return "Toolkit";
  }
}

export function topicLabel(topic: string): string {
  return topic
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

/** Dispatch-style article card (homepage grid / related reading). */
export function DispatchCard({ article }: { article: Article }) {
  const img = cover(article.cover);
  return (
    <Link href={`/articles/${article.slug}`} className="group flex flex-col h-full">
      <div className="relative aspect-[16/10] mb-5 overflow-hidden bg-surface-container">
        <Image
          src={img.src}
          alt={img.alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover grayscale-[10%] transition-transform duration-700 ease-out group-hover:scale-[1.01]"
        />
      </div>
      <div className="flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase mb-2.5">
        <span className={categoryTone(article.category)}>{categoryLabel(article.category)}</span>
        <span className="text-outline-variant">•</span>
        <span className="text-on-surface-variant">{article.readingTime} min read</span>
        <span className="text-outline-variant">•</span>
        <span className="text-on-surface-variant">{topicLabel(article.topic)}</span>
      </div>
      <h3 className="font-editorial text-2xl leading-snug mb-3 text-on-surface group-hover:text-primary transition-colors">
        {article.title}
      </h3>
      <p className="text-[14px] text-on-surface-variant leading-relaxed line-clamp-3 mb-6">
        {article.summary}
      </p>
      <div className="mt-auto pt-3 border-t border-outline-variant flex items-center justify-between text-[11px] tracking-[0.16em] uppercase">
        <span className="text-on-surface-variant">{article.author.name}</span>
        <span className="text-on-surface transition-transform duration-200 group-hover:translate-x-1 group-hover:text-primary" aria-hidden="true">
          →
        </span>
      </div>
    </Link>
  );
}
