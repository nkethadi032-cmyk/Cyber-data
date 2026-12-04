import Link from "next/link";
import { BookOpen, ClipboardList, FlaskConical, Languages, NotebookPen, Terminal } from "lucide-react";
import { topics } from "@/lib/topics";

const features = [
  { icon: BookOpen, title: "Topic library", text: "11 core topics from the CIA Triad to cloud security.", href: "/topics" },
  { icon: Languages, title: "English + Telugu", text: "Every lesson summary in both languages.", href: "/topics" },
  { icon: ClipboardList, title: "Practice quiz", text: "Check what you know with instant feedback.", href: "/quiz" },
  { icon: FlaskConical, title: "Safe labs", text: "Local-only exercises using fictional data.", href: "/labs" },
  { icon: Terminal, title: "Cheatsheets", text: "Printable command and concept references.", href: "/cheatsheets" },
  { icon: NotebookPen, title: "Learning journal", text: "Private notes saved to your account.", href: "/journal" },
];

export default function Home() {
  return (
    <div className="space-y-16">
      <section className="grid items-center gap-10 pt-6 md:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="mono mb-4 text-sm text-mint">$ whoami → future_defender</p>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Learn cybersecurity,<br />
            <span className="text-mint">one tag at a time.</span>
          </h1>
          <p className="te mt-4 text-lg text-slate-300">సైబర్ భద్రతను సులభంగా — తెలుగులో కూడా.</p>
          <p className="mt-4 max-w-xl text-slate-400">
            Bite-sized, bilingual lessons for students and beginners. Track your progress, bookmark lessons and keep a
            private learning journal.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/topics" className="btn-primary">Start learning</Link>
            <Link href="/login" className="btn-ghost">Create free account</Link>
          </div>
        </div>
        <div className="card mono text-xs leading-6 text-slate-400">
          <div className="mb-3 flex gap-1.5">
            <span className="h-3 w-3 rounded-full bg-red-400/70" />
            <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
            <span className="h-3 w-3 rounded-full bg-mint/70" />
          </div>
          {topics.slice(0, 7).map((t, i) => (
            <div key={t.slug}>
              <span className="text-mint">[{String(i + 1).padStart(2, "0")}]</span> {t.title}
              <span className="text-slate-600"> · {t.level.toLowerCase()}</span>
            </div>
          ))}
          <div className="text-mint">... {topics.length - 7} more modules loaded ✓</div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(({ icon: Icon, title, text, href }) => (
          <Link key={title} href={href} className="card group transition hover:border-mint">
            <Icon className="h-6 w-6 text-mint" />
            <h3 className="mt-3 font-semibold group-hover:text-mint">{title}</h3>
            <p className="mt-1 text-sm text-slate-400">{text}</p>
          </Link>
        ))}
      </section>
    </div>
  );
}
