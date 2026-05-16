import { useState } from 'react'

const links = [
  { href: '#services', label: 'Services' },
  { href: '#manifeste', label: 'Expertise' },
  { href: '#resultats', label: 'Résultats' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-bg/70 backdrop-blur-xl border-b border-border">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <a href="#" className="font-heading text-xl font-bold tracking-tight text-text-primary">
          <span className="text-accent">N</span>exus
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <a key={l.href}
              href={l.href}
              className="font-body text-sm text-text-secondary hover:text-accent transition-colors duration-300"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="font-heading text-xs font-semibold tracking-wider uppercase px-6 py-2.5 bg-accent text-bg hover:bg-accent/90 transition-all duration-300 rounded"
          >
            Prendre RDV
          </a>
        </div>

        <button
          className="md:hidden flex flex-col gap-1.5 p-2 cursor-pointer"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          <span className={`block w-6 h-0.5 bg-text-primary rounded transition-all duration-300 ${open ? 'rotate-45 translate-y-[4.5px]' : ''}`} />
          <span className={`block w-6 h-0.5 bg-text-primary rounded transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-text-primary rounded transition-all duration-300 ${open ? '-rotate-45 -translate-y-[4.5px]' : ''}`} />
        </button>
      </div>

      <div className={`md:hidden overflow-hidden transition-all duration-300 ${open ? 'max-h-80 border-t border-border' : 'max-h-0'}`}>
        <div className="px-6 py-6 flex flex-col gap-5 bg-bg/95 backdrop-blur-xl">
          {links.map(l => (
            <a key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="font-body text-sm text-text-secondary hover:text-accent transition-colors duration-300"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="font-heading text-xs font-semibold tracking-wider uppercase px-6 py-3 bg-accent text-bg hover:bg-accent/90 rounded transition-all duration-300 text-center"
          >
            Prendre RDV
          </a>
        </div>
      </div>
    </nav>
  )
}
