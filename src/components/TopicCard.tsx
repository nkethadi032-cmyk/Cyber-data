import Link from "next/link";
import type { Topic } from "@/lib/topics";

export function TopicCard({ topic, done, saved }: { topic: Topic; done?: boolean; saved?: boolean }) {
  return (
    <Link href={`/topics/${topic.slug}`} className="card block transition hover:border-mint">
      <div className="flex items-center justify-between text-xs">
        <span className="mono text-mint">{topic.level}</span>
        <span className="text-slate-500">{done ? "✓ Completed" : saved ? "★ Saved" : ""}</span>
      </div>
      <h3 className="mt-2 font-semibold">{topic.title}</h3>
      <p className="te text-sm text-slate-400">{topic.titleTe}</p>
      <p className="mt-2 line-clamp-2 text-sm text-slate-400">{topic.summary}</p>
    </Link>
  );
}
