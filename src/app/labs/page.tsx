export const metadata = { title: "Labs — Cyber Tag" };

const labs = [
  {
    title: "Hash it yourself",
    goal: "See how a single character changes a SHA-256 hash (integrity).",
    steps: ['echo -n "hello" | sha256sum', 'echo -n "Hello" | sha256sum', "Compare the two outputs."],
  },
  {
    title: "Read your own auth log",
    goal: "Spot login events on your own Linux machine.",
    steps: ["sudo tail -n 50 /var/log/auth.log", 'grep "Failed password" /var/log/auth.log | wc -l', "What times and users do you see?"],
  },
  {
    title: "Check your listening ports",
    goal: "Know which services are exposed on your own computer.",
    steps: ["ss -tulpn", "Identify each process and port.", "Disable anything you do not need."],
  },
  {
    title: "Spot the injection (fictional code)",
    goal: "Find the flaw in this fictional snippet and fix it.",
    steps: [
      'query = "SELECT * FROM users WHERE name = \'" + name + "\'"',
      "Why is this dangerous?",
      'Fix: db.query("SELECT * FROM users WHERE name = $1", [name])',
    ],
  },
  {
    title: "File permissions drill",
    goal: "Lock down a private file in a scratch folder.",
    steps: ["mkdir ~/lab && cd ~/lab && echo secret > notes.txt", "ls -l notes.txt", "chmod 600 notes.txt && ls -l notes.txt"],
  },
];

export default function LabsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Safe labs</h1>
        <p className="te text-slate-400">సురక్షిత ప్రయోగశాలలు</p>
        <p className="mt-3 rounded-lg border border-yellow-500/40 bg-yellow-500/10 p-3 text-sm text-yellow-200">
          Run these only on your own computer with fictional data. Never test systems you do not own or have written
          permission to assess.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {labs.map((lab, i) => (
          <div key={lab.title} className="card">
            <p className="mono text-xs text-mint">LAB {String(i + 1).padStart(2, "0")}</p>
            <h2 className="mt-1 font-semibold">{lab.title}</h2>
            <p className="mt-1 text-sm text-slate-400">{lab.goal}</p>
            <ol className="mono mt-3 space-y-2 text-xs">
              {lab.steps.map((s) => (
                <li key={s} className="overflow-x-auto rounded bg-ink px-3 py-2 text-slate-300">{s}</li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </div>
  );
}
