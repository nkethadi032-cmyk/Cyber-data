"use client";
import { useState } from "react";
import { AuthError, login, requestPasswordRecovery, signup } from "@netlify/identity";
import { useAuth } from "@/components/AuthProvider";

type Mode = "signin" | "signup" | "reset";

export default function LoginPage() {
  const { user } = useAuth();
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    try {
      if (mode === "signin") {
        await login(email, password);
        window.location.href = "/dashboard";
        return;
      }
      if (mode === "signup") {
        const u = await signup(email, password, { full_name: name });
        if (u.confirmedAt) {
          window.location.href = "/dashboard";
          return;
        }
        setMsg({ ok: true, text: "Check your email to confirm your account, then sign in." });
      } else {
        await requestPasswordRecovery(email);
        setMsg({ ok: true, text: "If that account exists, a reset link is on its way." });
      }
    } catch (err) {
      const text =
        err instanceof AuthError
          ? err.status === 401
            ? "Invalid email or password."
            : err.status === 422
              ? "Check your email and use a password of at least 8 characters."
              : err.message
          : "Something went wrong. Please try again.";
      setMsg({ ok: false, text });
    } finally {
      setBusy(false);
    }
  }

  if (user)
    return (
      <div className="card mx-auto max-w-md text-center">
        <p>You are signed in as <span className="text-mint">{user.email}</span>.</p>
        <a href="/dashboard" className="btn-primary mt-4">Go to dashboard</a>
      </div>
    );

  return (
    <div className="mx-auto max-w-md">
      <div className="card">
        <div className="mb-6 grid grid-cols-2 gap-2 rounded-lg bg-ink p-1">
          {(["signin", "signup"] as const).map((m) => (
            <button
              key={m}
              onClick={() => { setMode(m); setMsg(null); }}
              className={`rounded-md py-2 text-sm font-semibold ${mode === m ? "bg-mint text-ink" : "text-slate-400"}`}
            >
              {m === "signin" ? "Sign in" : "Create account"}
            </button>
          ))}
        </div>
        <form onSubmit={submit} className="space-y-4">
          {mode === "signup" && (
            <label className="block text-sm">Name
              <input className="input mt-1" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
            </label>
          )}
          <label className="block text-sm">Email
            <input className="input mt-1" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
          </label>
          {mode !== "reset" && (
            <label className="block text-sm">Password
              <input className="input mt-1" type="password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={mode === "signup" ? "new-password" : "current-password"} />
            </label>
          )}
          {msg && <p className={`text-sm ${msg.ok ? "text-mint" : "text-red-400"}`}>{msg.text}</p>}
          <button disabled={busy} className="btn-primary w-full">
            {busy ? "Please wait…" : mode === "signin" ? "Sign in" : mode === "signup" ? "Create account" : "Send reset link"}
          </button>
        </form>
        <button className="mt-4 text-xs text-slate-400 hover:text-mint" onClick={() => { setMode(mode === "reset" ? "signin" : "reset"); setMsg(null); }}>
          {mode === "reset" ? "← Back to sign in" : "Forgot password?"}
        </button>
      </div>
      <p className="mt-4 text-center text-xs text-slate-500">Choose your own strong password. Never share it with anyone.</p>
    </div>
  );
}
