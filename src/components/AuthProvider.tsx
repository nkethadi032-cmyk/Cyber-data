"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { getUser, handleAuthCallback, onAuthChange, updateUser, type User } from "@netlify/identity";

type AuthState = { user: User | null; ready: boolean; message: string | null; recovering: boolean };
const AuthContext = createContext<AuthState>({ user: null, ready: false, message: null, recovering: false });

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({ user: null, ready: false, message: null, recovering: false });

  useEffect(() => {
    let active = true;
    (async () => {
      let message: string | null = null;
      let recovering = false;
      try {
        const result = await handleAuthCallback();
        if (result?.type === "confirmation") message = "Email confirmed — you are signed in.";
        if (result?.type === "recovery") recovering = true;
      } catch {
        message = "That link is invalid or has expired.";
      }
      const user = await getUser();
      if (active) setState({ user, ready: true, message, recovering });
    })();
    const unsubscribe = onAuthChange((_event, user) => setState((s) => ({ ...s, user, ready: true })));
    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  return (
    <AuthContext.Provider value={state}>
      {state.message && (
        <div className="bg-mint/10 px-4 py-2 text-center text-sm text-mint">{state.message}</div>
      )}
      {state.recovering && state.user ? (
        <ResetPassword done={() => setState((s) => ({ ...s, recovering: false, message: "Password updated." }))} />
      ) : (
        children
      )}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

function ResetPassword({ done }: { done: () => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  return (
    <main className="mx-auto max-w-md px-4 py-16">
      <form
        className="card space-y-4"
        onSubmit={async (e) => {
          e.preventDefault();
          try {
            await updateUser({ password });
            done();
          } catch {
            setError("Could not update password. Try a longer one.");
          }
        }}
      >
        <h1 className="text-xl font-bold">Set a new password</h1>
        <input className="input" type="password" minLength={8} required value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" />
        {error && <p className="text-sm text-red-400">{error}</p>}
        <button className="btn-primary w-full">Save password</button>
      </form>
    </main>
  );
}
