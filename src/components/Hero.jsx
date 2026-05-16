export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Full background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1920&q=80"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/80 to-bg/30" />
      </div>

      {/* Decorative floating elements */}
      <div className="absolute top-20 right-[15%] w-64 h-64 border border-accent/20 rounded-full" />
      <div className="absolute bottom-40 right-[10%] w-32 h-32 border border-accent/10 rounded-full" />
      <div className="absolute top-1/3 right-[25%] w-px h-48 bg-gradient-to-b from-accent/40 to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-32 pb-20">
        <div className="max-w-2xl">
          {/* Eyebrow with decorative line */}
          <div className="flex items-center gap-4 mb-6">
            <span className="w-12 h-px bg-accent" />
            <span className="font-heading text-xs font-semibold tracking-[0.3em] uppercase text-accent">
          Cabinet de conseil en stratégie
            </span>
          </div>

          {/* Title */}
          <h1 className="font-heading text-[clamp(2.5rem,8vw,5.5rem)] font-bold leading-[1.05]">
            <span className="text-text-primary">Transformer la</span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-yellow-300">
            complexité
            </span>
            <br />
            <span className="text-text-primary">en avantage.</span>
          </h1>

          {/* Description */}
          <p className="font-body text-lg text-text-secondary max-w-lg mt-6 leading-relaxed">
            Nexus accompagne les organisations ambitieuses dans leur transformation stratégique et digitale.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 mt-10">
            <a
              href="#services"
              className="font-heading text-sm font-semibold tracking-wider uppercase px-8 py-3.5 bg-accent text-bg hover:bg-accent/90 hover:shadow-lg hover:shadow-accent/25 transition-all duration-300 rounded-lg"
            >
              Découvrir nos services
            </a>
            <a
              href="#resultats"
              className="font-heading text-sm font-medium text-text-secondary hover:text-accent transition-colors duration-300 flex items-center gap-2 group"
            >
              <span className="w-8 h-px bg-text-muted group-hover:w-12 group-hover:bg-accent transition-all duration-300" />
              Voir nos cas clients
            </a>
          </div>

          {/* Stats as glass cards */}
          <div className="flex gap-4 mt-16">
            <div className="px-5 py-4 rounded-xl border border-white/5 bg-white/[0.03] backdrop-blur-sm">
              <span className="font-heading text-2xl font-bold text-accent">12+</span>
              <span className="block font-body text-xs text-text-muted mt-1 uppercase tracking-wider">années</span>
            </div>
            <div className="px-5 py-4 rounded-xl border border-white/5 bg-white/[0.03] backdrop-blur-sm">
              <span className="font-heading text-2xl font-bold text-accent">80+</span>
              <span className="block font-body text-xs text-text-muted mt-1 uppercase tracking-wider">missions</span>
            </div>
            <div className="px-5 py-4 rounded-xl border border-white/5 bg-white/[0.03] backdrop-blur-sm">
              <span className="font-heading text-2xl font-bold text-accent">4+</span>
              <span className="block font-body text-xs text-text-muted mt-1 uppercase tracking-wider">continents</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
