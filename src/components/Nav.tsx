"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, ShieldCheck, X } from "lucide-react";
import { logout } from "@netlify/identity";
import { useAuth } from "./AuthProvider";

const links = [
  ["/topics", "Topics"],
  ["/quiz", "Quiz"],
  ["/labs", "Labs"],
  ["/playbooks", "Playbooks"],
  ["/cheatsheets", "Cheatsheets"],
  ["/journal", "Journal"],
  ["/dashboard", "Dashboard"],
] as const;

export function Nav() {
  const { user, ready } = useAuth();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-20 border-b border-line bg-ink/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-bold tracking-tight">
          <ShieldCheck className="h-6 w-6 text-mint" />
          <span>Cyber<span className="text-mint">Tag</span></span>
        </Link>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
        <div className={`${open ? "flex" : "hidden"} absolute left-0 right-0 top-full flex-col gap-1 border-b border-line bg-ink p-4 md:static md:flex md:flex-row md:items-center md:gap-1 md:border-0 md:bg-transparent md:p-0`}>
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={`rounded-md px-3 py-2 text-sm hover:text-mint ${pathname.startsWith(href) ? "text-mint" : "text-slate-300"}`}
            >
              {label}
            </Link>
          ))}
          {ready &&
            (user ? (
              <button
                className="btn-ghost mt-2 md:ml-2 md:mt-0"
                onClick={async () => {
                  await logout();
                  window.location.href = "/";
                }}
              >
                Sign out
              </button>
            ) : (
              <Link href="/login" onClick={() => setOpen(false)} className="btn-primary mt-2 md:ml-2 md:mt-0">
                Sign in
              </Link>
            ))}
        </div>
      </div>
    </nav>
  );
}
