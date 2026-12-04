"use client";
import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import { RequireAuth } from "@/components/RequireAuth";
import { api } from "@/lib/api";

type Note = { id: number; title: string; body: string; createdAt: string };

function Journal() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api<{ notes: Note[] }>("/api/notes").then((r) => setNotes(r.notes)).catch((e: Error) => setError(e.message));
  }, []);

  async function add(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const { note } = await api<{ note: Note }>("/api/notes", { method: "POST", body: JSON.stringify({ title, body }) });
      setNotes([note, ...notes]);
      setTitle("");
      setBody("");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function remove(id: number) {
    await api(`/api/notes?id=${id}`, { method: "DELETE" });
    setNotes(notes.filter((n) => n.id !== id));
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Learning journal</h1>
        <p className="te text-slate-400">మీ అభ్యాస డైరీ — మీకు మాత్రమే కనిపిస్తుంది</p>
      </div>
      <form onSubmit={add} className="card space-y-3">
        <input className="input" placeholder="What did you learn today?" value={title} onChange={(e) => setTitle(e.target.value)} required maxLength={200} />
        <textarea className="input min-h-28" placeholder="Notes, commands, questions…" value={body} onChange={(e) => setBody(e.target.value)} />
        {error && <p className="text-sm text-red-400">{error}</p>}
        <button disabled={busy} className="btn-primary">{busy ? "Saving…" : "Save note"}</button>
      </form>
      {notes.length === 0 ? (
        <p className="text-center text-sm text-slate-500">No notes yet.</p>
      ) : (
        notes.map((n) => (
          <div key={n.id} className="card">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-semibold">{n.title}</h2>
                <p className="mono text-xs text-slate-500">{new Date(n.createdAt).toLocaleString()}</p>
              </div>
              <button onClick={() => remove(n.id)} aria-label="Delete note" className="text-slate-500 hover:text-red-400">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            {n.body && <p className="mt-3 whitespace-pre-wrap text-sm text-slate-300">{n.body}</p>}
          </div>
        ))
      )}
    </div>
  );
}

export default function JournalPage() {
  return <RequireAuth><Journal /></RequireAuth>;
}
