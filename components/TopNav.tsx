/** סרגל ניווט עליון בסגנון "כתב עת מחקרי" */
export default function TopNav() {
  const links = [
    { href: "#lab", label: "מעבדה" },
    { href: "#method", label: "שיטה" },
    { href: "#learn", label: "מה למדנו" },
    { href: "#course", label: "קישור לקורס" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-surface/85 backdrop-blur">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* מותג */}
        <a href="#top" className="flex items-center gap-2.5">
          <span
            className="flex h-7 w-7 items-center justify-center rounded-md bg-ink text-sm text-white"
            aria-hidden
          >
            ⚖
          </span>
          <span className="font-bold tracking-tight text-ink">
            AI Decision Lab
          </span>
        </a>

        {/* קישורי ניווט */}
        <ul className="hidden items-center gap-1 sm:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-md px-3 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* תווית סטטוס */}
        <span className="hidden font-mono text-[11px] uppercase tracking-wider text-slate-400 sm:inline">
          Educational Simulation
        </span>
      </nav>
    </header>
  );
}
