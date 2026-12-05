import { useState } from "react";

const sectionLinks = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

const socialLinks = [
  { href: "https://github.com/darojasrm", label: "GitHub" },
  {
    href: "https://www.linkedin.com/in/daniel-rojas-developer",
    label: "LinkedIn",
  },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <a
          href="#home"
          className="group flex items-center gap-2.5"
          onClick={closeMenu}
        >
          <img
            src="/logo.png"
            alt=""
            className="h-11 w-11 rounded-lg transition duration-300 group-hover:scale-105"
          />

          <span className="text-lg font-bold tracking-tight">
            Daniel<span className="text-cyan-400">.</span>
          </span>
        </a>

        <div className="hidden gap-6 text-sm text-slate-300 md:flex">
          {sectionLinks.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-white">
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden gap-4 text-sm text-slate-300 md:flex">
          {socialLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-slate-300 hover:bg-white/10 hover:text-white md:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {menuOpen ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-white/10 px-6 pb-5 pt-2 md:hidden"
        >
          <div className="grid gap-1 text-slate-300">
            {sectionLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-2.5 hover:bg-white/5 hover:text-white"
                onClick={closeMenu}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="mt-3 flex gap-4 border-t border-white/10 px-3 pt-4 text-sm text-slate-400">
            {socialLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
