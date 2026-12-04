"use client";
import { useEffect, useState } from "react";
import { BookmarkCheck, CheckCircle2, NotebookPen } from "lucide-react";
import { RequireAuth } from "@/components/RequireAuth";
import { useAuth } from "@/components/AuthProvider";
import { TopicCard } from "@/components/TopicCard";
import { topics } from "@/lib/topics";
import { api } from "@/lib/api";

function Dashboard() {
  const { user } = useAuth();
  const [done, setDone] = useState<string[]>([]);
  const [saved, setSaved] = useState<string[]>([]);
  const [noteCount, setNoteCount] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([
      api<{ slugs: string[] }>("/api/progress"),
      api<{ slugs: string[] }>("/api/bookmarks"),
      api<{ notes: unknown[] }>("/api/notes"),
    ])
      .then(([p, b, n]) => {
        setDone(p.slugs);
        setSaved(b.slugs);
        setNoteCount(n.notes.length);
      })
      .catch((e: Error) => setError(e.message));
  }, []);

  const pct = Math.round((done.length / topics.length) * 100);
  const name = user?.name || user?.email;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Welcome back{name ? `, ${name}` : ""}</h1>
        <p className="te text-slate-400">మీ అభ్యాస పురోగతి</p>
      </div>
      {error && <p className="text-sm text-red-400">{error}</p>}
      <div className="grid gap-4 sm:grid-cols-3">
        <Stat icon={CheckCircle2} label="Lessons completed" value={`${done.length}/${topics.length}`} />
        <Stat icon={BookmarkCheck} label="Bookmarks" value={String(saved.length)} />
        <Stat icon={NotebookPen} label="Journal notes" value={String(noteCount)} />
      </div>
      <div className="card">
        <div className="flex justify-between text-sm"><span>Overall progress</span><span className="mono text-mint">{pct}%</span></div>
        <div className="mt-2 h-2 rounded-full bg-ink"><div className="h-2 rounded-full bg-mint transition-all" style={{ width: `${pct}%` }} /></div>
      </div>
      {saved.length > 0 && (
        <section>
          <h2 className="mb-3 font-semibold">Bookmarked lessons</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {topics.filter((t) => saved.includes(t.slug)).map((t) => (
              <TopicCard key={t.slug} topic={t} done={done.includes(t.slug)} saved />
            ))}
          </div>
        </section>
      )}
      <section>
        <h2 className="mb-3 font-semibold">Up next</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {topics.filter((t) => !done.includes(t.slug)).slice(0, 3).map((t) => (
            <TopicCard key={t.slug} topic={t} saved={saved.includes(t.slug)} />
          ))}
        </div>
      </section>
    </div>
  );
}

function Stat({ icon: Icon, label, value }: { icon: typeof CheckCircle2; label: string; value: string }) {
  return (
    <div className="card flex items-center gap-4">
      <Icon className="h-8 w-8 text-mint" />
      <div><p className="mono text-2xl font-bold">{value}</p><p className="text-sm text-slate-400">{label}</p></div>
    </div>
  );
}

export default function DashboardPage() {
  return <RequireAuth><Dashboard /></RequireAuth>;
}
