"use client";
import { useState } from "react";

const questions = [
  { q: "Which CIA principle does encryption mainly protect?", options: ["Availability", "Confidentiality", "Integrity", "Accountability"], a: 1 },
  { q: "What port does HTTPS use by default?", options: ["80", "22", "443", "8080"], a: 2 },
  { q: "Which is the best defence against SQL injection?", options: ["Input length limits", "Parameterized queries", "Hiding error messages", "Using HTTPS"], a: 1 },
  { q: "Which algorithm is suitable for storing passwords?", options: ["MD5", "SHA-1", "bcrypt", "Base64"], a: 2 },
  { q: "In incident response, what usually comes right after identification?", options: ["Containment", "Lessons learned", "Recovery", "Preparation"], a: 0 },
  { q: "Which Linux file typically records SSH login attempts on Debian/Ubuntu?", options: ["/etc/passwd", "/var/log/auth.log", "/var/www/html", "/tmp/ssh.log"], a: 1 },
  { q: "Under the shared responsibility model, who secures your cloud IAM policies?", options: ["The cloud provider", "You, the customer", "Nobody", "Your ISP"], a: 1 },
  { q: "What must you have before starting a penetration test?", options: ["A fast laptop", "Written authorization and scope", "A VPN", "Root access"], a: 1 },
];

export default function QuizPage() {
  const [answers, setAnswers] = useState<(number | null)[]>(questions.map(() => null));
  const score = answers.filter((a, i) => a === questions[i].a).length;
  const answered = answers.filter((a) => a !== null).length;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold">Practice quiz</h1>
          <p className="te text-slate-400">అభ్యాస క్విజ్</p>
        </div>
        <p className="mono text-mint">{score}/{questions.length}</p>
      </div>
      {questions.map((item, qi) => (
        <div key={qi} className="card">
          <p className="font-medium"><span className="mono text-mint">{qi + 1}.</span> {item.q}</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {item.options.map((opt, oi) => {
              const picked = answers[qi];
              const state = picked === null ? "" : oi === item.a ? "border-mint text-mint" : oi === picked ? "border-red-400 text-red-400" : "opacity-60";
              return (
                <button
                  key={oi}
                  disabled={picked !== null}
                  onClick={() => setAnswers(answers.map((a, i) => (i === qi ? oi : a)))}
                  className={`rounded-lg border border-line px-3 py-2 text-left text-sm hover:border-mint ${state}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      ))}
      {answered === questions.length && (
        <div className="card text-center">
          <p className="text-lg">You scored <span className="text-mint">{score}/{questions.length}</span>.</p>
          <button className="btn-ghost mt-3" onClick={() => setAnswers(questions.map(() => null))}>Try again</button>
        </div>
      )}
    </div>
  );
}
