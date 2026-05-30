const links = [
  { href: "#about", label: "About" },
  { href: "#divisions", label: "Divisions" },
  { href: "#projects", label: "Projects" },
  { href: "#music", label: "Music" },
  { href: "#films", label: "Films" },
  { href: "#technology", label: "Technology" },
  { href: "#contact", label: "Contact" }
];

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-surface/90 backdrop-blur">
      <nav className="mx-auto flex min-h-16 w-full max-w-7xl items-center justify-between gap-6 px-6">
        <a href="#home" className="text-lg font-bold tracking-wide text-white">
          ATLASHC
        </a>
        <div className="hidden items-center gap-5 text-sm text-slate-300 lg:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="transition hover:text-white">
              {link.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
