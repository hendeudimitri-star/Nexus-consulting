export default function Manifeste() {
  return (
    <section id="manifeste" className="relative py-40 scroll-mt-24 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&q=80"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/95 to-surface/80" />
      </div>
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <blockquote className="font-heading text-3xl md:text-5xl font-light leading-snug text-text-primary">
          « Nous ne vendons pas des slides.<br />Nous construisons des <span className="text-accent font-semibold">résultats</span>. »
        </blockquote>
        <div className="w-20 h-0.5 bg-accent mx-auto my-14 rounded-full" />
        <div className="flex flex-wrap justify-center gap-12 md:gap-24">
          <div>
            <span className="block font-heading text-xs font-semibold tracking-[0.3em] uppercase text-text-muted mb-3">01</span>
            <span className="font-heading text-2xl font-bold text-accent">Rigueur</span>
          </div>
          <div>
            <span className="block font-heading text-xs font-semibold tracking-[0.3em] uppercase text-text-muted mb-3">02</span>
            <span className="font-heading text-2xl font-bold text-accent">Engagement</span>
          </div>
          <div>
            <span className="block font-heading text-xs font-semibold tracking-[0.3em] uppercase text-text-muted mb-3">03</span>
            <span className="font-heading text-2xl font-bold text-accent">Impact</span>
          </div>
        </div>
      </div>
    </section>
  )
}
