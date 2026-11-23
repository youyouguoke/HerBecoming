import type { Metadata } from "next";
import { CATEGORY_TOPICS, topicBySlug } from "@/lib/content";
import { TopicArchive } from "@/components/content/TopicArchive";

type Params = { topic: string };

export function generateStaticParams(): Params[] {
  return CATEGORY_TOPICS.growth.map((t) => ({ topic: t.slug }));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const topic = topicBySlug("growth", params.topic);
  if (!topic) return { title: "Not Found | HerBecoming" };
  return {
    title: `${topic.label} — Growth & Inquiry | HerBecoming`,
    description: topic.description,
    alternates: { canonical: `https://herbecoming.app/growth/${topic.slug}` },
  };
}

export default function GrowthTopicPage({ params }: { params: Params }) {
  return <TopicArchive category="growth" topicSlug={params.topic} />;
}
