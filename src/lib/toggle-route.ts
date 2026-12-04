import { and, eq } from "drizzle-orm";
import { db } from "../../db";
import { bookmarks, progress } from "../../db/schema";
import { getRequestUser, unauthorized } from "./auth";
import { getTopic } from "./topics";

// Shared GET/POST/DELETE handlers for per-user lesson lists (progress, bookmarks).
export function lessonListRoute(table: typeof progress | typeof bookmarks) {
  async function GET(req: Request) {
    const user = await getRequestUser(req);
    if (!user) return unauthorized();
    const rows = await db.select({ slug: table.slug }).from(table).where(eq(table.userId, user.id));
    return Response.json({ slugs: rows.map((r) => r.slug) });
  }

  async function POST(req: Request) {
    const user = await getRequestUser(req);
    if (!user) return unauthorized();
    const { slug } = (await req.json().catch(() => ({}))) as { slug?: string };
    if (!slug || !getTopic(slug)) return Response.json({ error: "Unknown lesson" }, { status: 400 });
    await db.insert(table).values({ userId: user.id, slug }).onConflictDoNothing();
    return Response.json({ ok: true });
  }

  async function DELETE(req: Request) {
    const user = await getRequestUser(req);
    if (!user) return unauthorized();
    const slug = new URL(req.url).searchParams.get("slug");
    if (!slug) return Response.json({ error: "Missing slug" }, { status: 400 });
    await db.delete(table).where(and(eq(table.userId, user.id), eq(table.slug, slug)));
    return Response.json({ ok: true });
  }

  return { GET, POST, DELETE };
}
