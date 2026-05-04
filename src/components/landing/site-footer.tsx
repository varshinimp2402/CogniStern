import { Sparkles } from "lucide-react";

const cols = [
  {
    title: "Product",
    links: [
      { label: "Agentic engine", href: "#features" },
      { label: "Impact", href: "#impact" },
      { label: "Demo", href: "#demo" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Careers", href: "#final-cta" },
      { label: "Trust", href: "#" },
      { label: "Contact", href: "mailto:hello@cognistern.com" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "#" },
      { label: "Terms", href: "#" },
      { label: "Security", href: "#" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-black py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between">
          <div className="max-w-sm">
            <a href="#" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-violet-500/20 ring-1 ring-cyan-400/30">
                <Sparkles className="h-5 w-5 text-cyan-300" />
              </span>
              <span className="text-lg font-semibold text-white">CogniStern</span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-slate-500">
              Agentic interviews and talent intelligence for teams that refuse to hire from a 1% sample.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {cols.map((c) => (
              <div key={c.title}>
                <p className="text-sm font-semibold text-white">{c.title}</p>
                <ul className="mt-4 space-y-3">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} className="text-sm text-slate-500 hover:text-cyan-300">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-600 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} CogniStern. All rights reserved.</p>
          <p className="font-mono text-[11px] text-slate-700">
            Designed for outcomes — not demos that die in the folder.
          </p>
        </div>
      </div>
    </footer>
  );
}
