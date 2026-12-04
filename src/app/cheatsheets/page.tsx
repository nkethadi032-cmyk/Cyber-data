import { PrintButton } from "@/components/PrintButton";

export const metadata = { title: "Cheatsheets — Cyber Tag" };

const sheets = [
  {
    title: "Linux essentials",
    rows: [["ls -la", "List files incl. hidden + permissions"], ["chmod 600 f", "Owner read/write only"], ["ps aux", "All running processes"], ["ss -tulpn", "Listening ports"], ["tail -f /var/log/auth.log", "Follow auth log"], ["sha256sum f", "Hash a file"]],
  },
  {
    title: "Common ports",
    rows: [["21", "FTP"], ["22", "SSH"], ["25", "SMTP"], ["53", "DNS"], ["80 / 443", "HTTP / HTTPS"], ["3306", "MySQL"], ["3389", "RDP"]],
  },
  {
    title: "Networking commands",
    rows: [["ping host", "Reachability"], ["traceroute host", "Path to host"], ["dig example.com", "DNS lookup"], ["ip a", "Interfaces and IPs"], ["curl -I url", "HTTP response headers"]],
  },
  {
    title: "Secure coding",
    rows: [["SQL", "Parameterized queries"], ["Output", "Encode HTML to stop XSS"], ["Passwords", "bcrypt / argon2, never plain"], ["Secrets", "Env vars, never in code"], ["AuthZ", "Check on the server, every request"]],
  },
];

export default function CheatsheetsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Cheatsheets</h1>
          <p className="te text-slate-400">త్వరిత సూచనలు</p>
        </div>
        <PrintButton />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {sheets.map((s) => (
          <div key={s.title} className="card">
            <h2 className="mb-3 font-semibold">{s.title}</h2>
            <table className="w-full text-sm">
              <tbody>
                {s.rows.map(([k, v]) => (
                  <tr key={k} className="border-t border-line">
                    <td className="mono py-2 pr-3 text-mint">{k}</td>
                    <td className="py-2 text-slate-300">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>
    </div>
  );
}
