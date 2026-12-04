export const metadata = { title: "Playbooks — Cyber Tag" };

const playbooks = [
  {
    title: "Phishing email reported",
    steps: [
      "Do not click links or open attachments.",
      "Collect headers, sender, URLs and attachment hashes.",
      "Check if other users received the same email.",
      "Block sender/domain and malicious URLs.",
      "If anyone clicked: reset credentials, check for MFA prompts, scan the endpoint.",
      "Document and share an awareness note.",
    ],
  },
  {
    title: "Suspected malware on a laptop",
    steps: [
      "Isolate the device from the network (keep it powered on).",
      "Capture memory and key logs if trained to do so.",
      "Identify the process, persistence and network connections.",
      "Eradicate: remove malware or reimage.",
      "Restore from known-good backups and monitor.",
      "Write the lessons-learned report.",
    ],
  },
  {
    title: "Brute-force login alert",
    steps: [
      "Confirm the source IPs and targeted accounts in logs.",
      "Check for any successful login after the failures.",
      "Block or rate-limit the source.",
      "Force password reset and enable MFA on targeted accounts.",
      "Tune the alert threshold if it was noisy.",
    ],
  },
  {
    title: "Leaked secret in a code repository",
    steps: [
      "Revoke and rotate the secret immediately — deleting the commit is not enough.",
      "Review access logs for use of the leaked credential.",
      "Remove it from history and add secret scanning.",
      "Move secrets into environment variables or a secrets manager.",
    ],
  },
];

export default function PlaybooksPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Incident playbooks</h1>
        <p className="te text-slate-400">ఇన్సిడెంట్ ప్లేబుక్స్ — దశల వారీ స్పందన</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {playbooks.map((pb) => (
          <div key={pb.title} className="card">
            <h2 className="font-semibold">{pb.title}</h2>
            <ol className="mt-3 space-y-2 text-sm">
              {pb.steps.map((s, i) => (
                <li key={s} className="flex gap-3"><span className="mono text-mint">{i + 1}</span><span className="text-slate-300">{s}</span></li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </div>
  );
}
