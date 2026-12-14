export function Logo({ blink = true }: { blink?: boolean }) {
  return (
    <span className="whitespace-nowrap font-mono text-[22px] font-medium">
      <span className="text-dim">›</span>kd<span className={`text-coral ${blink ? "caret" : ""}`}>_</span>
    </span>
  );
}

const links = [
  { href: "#work", label: "Work" },
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "About" }
];

export function Header() {
  return (
    <header className="rise container-site flex flex-wrap items-center justify-between gap-4 py-7">
      <a href="#top" aria-label="Kacper Dula, back to top">
        <Logo />
      </a>
      <nav aria-label="Main" className="flex flex-wrap gap-8 text-[15px]">
        {links.map((l) => (
          <a key={l.href} href={l.href} className="ul whitespace-nowrap py-1 text-muted hover:text-bone">
            {l.label}
          </a>
        ))}
      </nav>
      <a href="#contact" className="pill hidden min-h-[44px] items-center border-bone px-5 text-bone sm:inline-flex">
        Say hello
      </a>
    </header>
  );
}
