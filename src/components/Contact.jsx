export default function Contact() {
  return (
    <section id="contact" className="relative py-32 scroll-mt-24 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/95 to-bg/80" />
      </div>
      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <h2 className="font-heading text-[clamp(2.5rem,7vw,5rem)] font-bold leading-[1.05] text-text-primary text-center">
          Parlons de<br />votre <span className="text-accent">prochain cap</span>.
        </h2>
        <form className="max-w-lg mx-auto mt-16 space-y-6" onSubmit={e => e.preventDefault()}>
          <div>
            <input
              type="text"
              placeholder="Nom complet"
              className="w-full bg-surface/50 border border-border rounded-lg px-4 py-3.5 font-body text-text-primary text-sm outline-none placeholder:text-text-muted focus:border-accent transition-colors duration-300"
            />
          </div>
          <div>
            <input
              type="email"
              placeholder="Adresse email"
              className="w-full bg-surface/50 border border-border rounded-lg px-4 py-3.5 font-body text-text-primary text-sm outline-none placeholder:text-text-muted focus:border-accent transition-colors duration-300"
            />
          </div>
          <div>
            <textarea
              rows="4"
              placeholder="Votre message"
              className="w-full bg-surface/50 border border-border rounded-lg px-4 py-3.5 font-body text-text-primary text-sm outline-none placeholder:text-text-muted focus:border-accent transition-colors duration-300 resize-none"
            />
          </div>
          <button
            type="submit"
            className="w-full font-heading text-sm font-semibold tracking-wider uppercase py-4 bg-accent text-bg hover:bg-accent/90 transition-all duration-300 rounded-lg cursor-pointer"
          >
            Envoyer le message
          </button>
        </form>
        <div className="flex flex-wrap justify-center gap-6 md:gap-12 mt-16 font-body text-sm">
          <div className="text-center">
            <span className="block text-text-muted text-xs uppercase tracking-wider mb-1">Email</span>
            <span className="text-text-secondary">contact@nexus-consulting.com</span>
          </div>
          <div className="text-center">
            <span className="block text-text-muted text-xs uppercase tracking-wider mb-1">Réseaux</span>
            <span className="text-text-secondary">LinkedIn</span>
          </div>
          <div className="text-center">
            <span className="block text-text-muted text-xs uppercase tracking-wider mb-1">Bureaux</span>
            <span className="text-text-secondary">Paris · Abidjan · Douala</span>
          </div>
        </div>
      </div>
    </section>
  )
}
