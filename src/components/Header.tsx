import { useState } from "react"

const navLinks = [
  { href: "#about", key: "lan-header-about", label: "Eu" },
  { href: "#formacoes", key: "lan-header-formacoes", label: "Formações" },
  {
    href: "#tecnologias",
    key: "lan-header-experiencias",
    label: "Tecnologias",
  },
  { href: "#projetos", key: "lan-header-projetos", label: "Projetos" },
  { href: "#habilidades", key: "lan-header-habilidades", label: "Habilidades" },
  { href: "#trajetoria", key: "lan-header-trajetoria", label: "Trajetória" },
  {
    href: "#certificacoes",
    key: "lan-header-certificacoes",
    label: "Certificações",
  },
]

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header
      className="
      fixed top-5 left-1/2 -translate-x-1/2
      z-50 w-[90%] lg:w-[70%]
      rounded-full border-2 border-[var(--azul-escuro)]
      bg-[var(--branco)] shadow-lg
    "
    >
      <div className="flex min-h-16 items-center justify-between px-6">
        <div className="flex items-center gap-2">
          <button
            data-lang="lan_ptbr"
            className="cursor-pointer font-bold text-[var(--azul-escuro)] transition hover:opacity-60"
          >
            🇧🇷 PT
          </button>

          <button
            data-lang="lan_en"
            className="cursor-pointer font-bold text-[var(--azul-escuro)] transition hover:opacity-60"
          >
            🇺🇸 EN
          </button>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-xl text-[var(--azul-escuro)] lg:hidden"
          aria-label="Abrir menu"
          aria-expanded={menuOpen}
        >
          <i className={`fa ${menuOpen ? "fa-times" : "fa-bars"}`}></i>
        </button>

        <nav className="hidden items-center gap-5 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.key}
              href={link.href}
              data-i18n={link.key}
              className="
                whitespace-nowrap font-bold
                text-[var(--azul-escuro)]
                transition hover:opacity-60
              "
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      {menuOpen && (
        <nav
          className="
          flex flex-col gap-4 border-t
          border-[var(--azul-escuro)]/20
          px-6 py-5 lg:hidden
        "
        >
          {navLinks.map((link) => (
            <a
              key={link.key}
              href={link.href}
              data-i18n={link.key}
              onClick={() => setMenuOpen(false)}
              className="
                font-bold text-[var(--azul-escuro)]
                transition hover:opacity-60
              "
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}

export default Header
