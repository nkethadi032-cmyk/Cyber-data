import { and, desc, eq } from "drizzle-orm";
import { db } from "../../../../db";
import { notes } from "../../../../db/schema";
import { getRequestUser, unauthorized } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const user = await getRequestUser(req);
  if (!user) return unauthorized();
  const rows = await db.select().from(notes).where(eq(notes.userId, user.id)).orderBy(desc(notes.createdAt));
  return Response.json({ notes: rows });
}

export async function POST(req: Request) {
  const user = await getRequestUser(req);
  if (!user) return unauthorized();
  const { title, body } = (await req.json().catch(() => ({}))) as { title?: string; body?: string };
  const cleanTitle = (title ?? "").trim().slice(0, 200);
  if (!cleanTitle) return Response.json({ error: "Title is required" }, { status: 400 });
  const [note] = await db
    .insert(notes)
    .values({ userId: user.id, title: cleanTitle, body: (body ?? "").slice(0, 10000) })
    .returning();
  return Response.json({ note }, { status: 201 });
}

export async function DELETE(req: Request) {
  const user = await getRequestUser(req);
  if (!user) return unauthorized();
  const id = Number(new URL(req.url).searchParams.get("id"));
  if (!Number.isInteger(id)) return Response.json({ error: "Invalid id" }, { status: 400 });
  await db.delete(notes).where(and(eq(notes.id, id), eq(notes.userId, user.id)));
  return Response.json({ ok: true });
}
