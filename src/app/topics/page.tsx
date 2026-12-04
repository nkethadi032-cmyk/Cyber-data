import { topics } from "@/lib/topics";
import { TopicCard } from "@/components/TopicCard";

export const metadata = { title: "Topics — Cyber Tag" };

export default function TopicsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold">Topic library</h1>
      <p className="te mt-1 text-slate-400">అంశాల గ్రంథాలయం</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {topics.map((t) => (
          <TopicCard key={t.slug} topic={t} />
        ))}
      </div>
    </div>
  );
}
