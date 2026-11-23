import type { Metadata } from "next";
import { CATEGORY_TOPICS, topicBySlug } from "@/lib/content";
import { TopicArchive } from "@/components/content/TopicArchive";

type Params = { topic: string };

export function generateStaticParams(): Params[] {
  return CATEGORY_TOPICS.career.map((t) => ({ topic: t.slug }));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const topic = topicBySlug("career", params.topic);
  if (!topic) return { title: "Not Found | HerBecoming" };
  return {
    title: `${topic.label} — Career & Purpose | HerBecoming`,
    description: topic.description,
    alternates: { canonical: `https://herbecoming.app/career/${topic.slug}` },
  };
}

export default function CareerTopicPage({ params }: { params: Params }) {
  return <TopicArchive category="career" topicSlug={params.topic} />;
}
