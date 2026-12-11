
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { label: "Accueil", href: "/accueil" },
    { label: "Bibliothèque", href: "/bibliotheque" },
    { label: "Tarifs", href: "/tarifs" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <header className="relative z-50 border-b border-slate-100 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 lg:px-8">
        <a href="#accueil" className="text-2xl font-bold tracking-tight text-slate-900">
          tria<span className="text-violet-600">mail.</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition hover:text-violet-600"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#essai"
          className="hidden rounded-full bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-700 md:inline-flex"
        >
          Essai gratuit
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Ouvrir le menu"
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 md:hidden"
        >
          <span className="text-2xl">{menuOpen ? "×" : "☰"}</span>
        </button>
      </div>

      {menuOpen && (
        <nav className="absolute left-0 top-full flex w-full flex-col gap-5 border-t border-slate-100 bg-white px-5 py-6 shadow-lg md:hidden">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-medium text-slate-700 hover:text-violet-600"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#essai"
            onClick={() => setMenuOpen(false)}
            className="rounded-full bg-violet-600 px-5 py-3 text-center font-semibold text-white"
          >
            Essai gratuit
          </a>
        </nav>
      )}
    </header>
  );
}
