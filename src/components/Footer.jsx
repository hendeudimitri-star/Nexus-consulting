export default function Footer() {
  return (
    <footer className="relative border-t border-border bg-surface">
      {/* Top wave/decorative line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 pt-20 pb-10">
        {/* Main grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#" className="font-heading text-2xl font-bold tracking-tight text-text-primary">
              <span className="text-accent">N</span>exus
            </a>
            <p className="font-body text-text-secondary text-sm mt-4 leading-relaxed">
              Cabinet de conseil en stratégie, transformation digitale et innovation. Nous accompagnons les organisations ambitieuses dans leur transformation.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-text-muted hover:text-accent hover:border-accent transition-all duration-300" aria-label="LinkedIn">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-text-muted hover:text-accent hover:border-accent transition-all duration-300" aria-label="Twitter">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-text-muted hover:text-accent hover:border-accent transition-all duration-300" aria-label="Email">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z"/><path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z"/></svg>
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <span className="font-heading text-xs font-semibold tracking-widest uppercase text-accent">Services</span>
            <div className="flex flex-col gap-3 mt-6">
              <a href="#services" className="font-body text-sm text-text-secondary hover:text-text-primary transition-colors duration-300">Stratégie & Positionnement</a>
              <a href="#services" className="font-body text-sm text-text-secondary hover:text-text-primary transition-colors duration-300">Transformation Digitale</a>
              <a href="#services" className="font-body text-sm text-text-secondary hover:text-text-primary transition-colors duration-300">Management de transition</a>
              <a href="#services" className="font-body text-sm text-text-secondary hover:text-text-primary transition-colors duration-300">Audit organisationnel</a>
              <a href="#services" className="font-body text-sm text-text-secondary hover:text-text-primary transition-colors duration-300">Innovation & R&D</a>
            </div>
          </div>

          {/* Company */}
          <div>
            <span className="font-heading text-xs font-semibold tracking-widest uppercase text-accent">Entreprise</span>
            <div className="flex flex-col gap-3 mt-6">
              <a href="#manifeste" className="font-body text-sm text-text-secondary hover:text-text-primary transition-colors duration-300">Notre manifeste</a>
              <a href="#equipe" className="font-body text-sm text-text-secondary hover:text-text-primary transition-colors duration-300">L'équipe</a>
              <a href="#resultats" className="font-body text-sm text-text-secondary hover:text-text-primary transition-colors duration-300">Cas clients</a>
              <a href="#contact" className="font-body text-sm text-text-secondary hover:text-text-primary transition-colors duration-300">Contact</a>
            </div>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <span className="font-heading text-xs font-semibold tracking-widest uppercase text-accent">Contact</span>
            <div className="flex flex-col gap-3 mt-6 font-body text-sm text-text-secondary">
              <span>contact@nexus-consulting.com</span>
              <span>+33 1 85 14 23 40</span>
              <span>Paris · Abidjan · Douala</span>
            </div>
            <div className="mt-8">
              <span className="font-heading text-xs font-semibold tracking-widest uppercase text-text-muted">Newsletter</span>
              <form className="mt-4 flex gap-2" onSubmit={e => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="Votre email"
                  className="flex-1 bg-bg border border-border rounded px-3 py-2.5 font-body text-xs text-text-primary outline-none placeholder:text-text-muted focus:border-accent transition-colors duration-300"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-accent text-bg font-heading text-xs font-semibold uppercase tracking-wider rounded hover:bg-accent/90 transition-all duration-300 cursor-pointer shrink-0"
                >
                  OK
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="font-body text-xs text-text-muted">
            © {new Date().getFullYear()} Nexus Consulting — Tous droits réservés.
          </span>
          <div className="flex gap-6">
            <span className="font-body text-xs text-text-muted hover:text-text-secondary cursor-pointer transition-colors duration-300">Mentions légales</span>
            <span className="font-body text-xs text-text-muted hover:text-text-secondary cursor-pointer transition-colors duration-300">Politique de confidentialité</span>
            <span className="font-body text-xs text-text-muted hover:text-text-secondary cursor-pointer transition-colors duration-300">Cookies</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
