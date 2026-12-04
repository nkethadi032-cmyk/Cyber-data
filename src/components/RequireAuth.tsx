"use client";
import Link from "next/link";
import type { ReactNode } from "react";
import { useAuth } from "./AuthProvider";

export function RequireAuth({ children }: { children: ReactNode }) {
  const { user, ready } = useAuth();
  if (!ready) return <p className="text-slate-500">Loading…</p>;
  if (!user)
    return (
      <div className="card mx-auto max-w-md text-center">
        <p>Please sign in to continue.</p>
        <Link href="/login" className="btn-primary mt-4">Sign in</Link>
      </div>
    );
  return <>{children}</>;
}
