"use client";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Vision", href: "/#vision" },
  { label: "Skills", href: "/skills" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-[9999] w-full border-b border-white/[0.08] bg-black">
      <div className="flex min-h-[72px] w-full items-center justify-between px-4 sm:px-6 lg:px-10">

        {/* AYM */}
        <a
          href="/"
          className="shrink-0 font-display text-base tracking-[0.22em] text-white transition-colors hover:text-blue-400 sm:text-lg"
        >
          AYM
        </a>

        {/* Navigation */}
        <div className="flex items-center gap-2 sm:gap-5 md:gap-7 lg:gap-9">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block px-1 py-4 text-[8px] uppercase tracking-[0.12em] text-zinc-400 transition-colors hover:text-white sm:text-[9px] sm:tracking-[0.16em] md:text-[10px] md:tracking-[0.2em]"
            >
              {link.label}
            </a>
          ))}
        </div>

      </div>
    </nav>
  );
}