import type { Metadata } from "next";
import { CATEGORY_TOPICS, topicBySlug } from "@/lib/content";
import { TopicArchive } from "@/components/content/TopicArchive";

type Params = { topic: string };

export function generateStaticParams(): Params[] {
  return CATEGORY_TOPICS.relationships.map((t) => ({ topic: t.slug }));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const topic = topicBySlug("relationships", params.topic);
  if (!topic) return { title: "Not Found | HerBecoming" };
  return {
    title: `${topic.label} — Relationships | HerBecoming`,
    description: topic.description,
    alternates: { canonical: `https://herbecoming.app/relationships/${topic.slug}` },
  };
}

export default function RelationshipsTopicPage({ params }: { params: Params }) {
  return <TopicArchive category="relationships" topicSlug={params.topic} />;
}
