"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Bookmark, BookmarkCheck, CheckCircle2, Circle } from "lucide-react";
import { useAuth } from "./AuthProvider";
import { api } from "@/lib/api";

export function LessonActions({ slug }: { slug: string }) {
  const { user, ready } = useAuth();
  const [done, setDone] = useState(false);
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!user) return;
    Promise.all([api<{ slugs: string[] }>("/api/progress"), api<{ slugs: string[] }>("/api/bookmarks")])
      .then(([p, b]) => {
        setDone(p.slugs.includes(slug));
        setSaved(b.slugs.includes(slug));
      })
      .catch(() => {});
  }, [user, slug]);

  if (!ready) return null;
  if (!user)
    return (
      <p className="card text-sm text-slate-400">
        <Link href="/login" className="text-mint underline">Sign in</Link> to mark lessons complete and bookmark them.
      </p>
    );

  const toggle = async (endpoint: string, on: boolean, set: (v: boolean) => void) => {
    setBusy(true);
    try {
      if (on) await api(`${endpoint}?slug=${slug}`, { method: "DELETE" });
      else await api(endpoint, { method: "POST", body: JSON.stringify({ slug }) });
      set(!on);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex flex-wrap gap-3">
      <button disabled={busy} className={done ? "btn-primary" : "btn-ghost"} onClick={() => toggle("/api/progress", done, setDone)}>
        {done ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
        {done ? "Completed" : "Mark complete"}
      </button>
      <button disabled={busy} className="btn-ghost" onClick={() => toggle("/api/bookmarks", saved, setSaved)}>
        {saved ? <BookmarkCheck className="h-4 w-4 text-mint" /> : <Bookmark className="h-4 w-4" />}
        {saved ? "Bookmarked" : "Bookmark"}
      </button>
    </div>
  );
}
