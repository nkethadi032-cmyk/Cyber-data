import Link from "next/link";
import { notFound } from "next/navigation";
import { getTopic, topics } from "@/lib/topics";
import { LessonActions } from "@/components/LessonActions";

export function generateStaticParams() {
  return topics.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const topic = getTopic((await params).slug);
  return { title: topic ? `${topic.title} — Cyber Tag` : "Lesson — Cyber Tag" };
}

export default async function LessonPage({ params }: { params: Promise<{ slug: string }> }) {
  const topic = getTopic((await params).slug);
  if (!topic) notFound();
  const index = topics.indexOf(topic);
  const next = topics[index + 1];

  return (
    <article className="mx-auto max-w-3xl space-y-6">
      <Link href="/topics" className="text-sm text-slate-400 hover:text-mint">← All topics</Link>
      <header>
        <p className="mono text-sm text-mint">{topic.level} · Module {index + 1}/{topics.length}</p>
        <h1 className="mt-1 text-3xl font-bold">{topic.title}</h1>
        <p className="te text-lg text-slate-400">{topic.titleTe}</p>
      </header>
      <section className="card">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">English</h2>
        <p className="mt-2 leading-7">{topic.summary}</p>
      </section>
      <section className="card">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">తెలుగు</h2>
        <p className="te mt-2 leading-8">{topic.summaryTe}</p>
      </section>
      <section className="card">
        <h2 className="font-semibold">Key points</h2>
        <ul className="mt-3 space-y-2">
          {topic.points.map((p) => (
            <li key={p} className="flex gap-2 text-slate-300"><span className="text-mint">▸</span>{p}</li>
          ))}
        </ul>
      </section>
      <LessonActions slug={topic.slug} />
      {next && (
        <Link href={`/topics/${next.slug}`} className="btn-ghost w-full">Next: {next.title} →</Link>
      )}
    </article>
  );
}
