// Server-side helper: verifies the Netlify Identity JWT sent by the browser
// (nf_jwt cookie or Authorization header) against the site's Identity endpoint.
export type RequestUser = { id: string; email: string };

function readToken(req: Request): string | null {
  const auth = req.headers.get("authorization");
  if (auth?.startsWith("Bearer ")) return auth.slice(7);
  const cookie = req.headers.get("cookie") ?? "";
  const match = cookie.match(/(?:^|;\s*)nf_jwt=([^;]+)/);
  return match ? decodeURIComponent(match[1]) : null;
}

export async function getRequestUser(req: Request): Promise<RequestUser | null> {
  const token = readToken(req);
  if (!token) return null;
  const origin = new URL(req.url).origin;
  try {
    const res = await fetch(new URL("/.netlify/identity/user", origin), {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { id?: string; email?: string };
    return data.id ? { id: data.id, email: data.email ?? "" } : null;
  } catch {
    return null;
  }
}

export const unauthorized = () => Response.json({ error: "Unauthorized" }, { status: 401 });
