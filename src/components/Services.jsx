const services = [
  {
    id: '01',
    title: 'Stratégie & Positionnement',
    desc: 'Définition de la vision, diagnostic stratégique et feuille de route pour un positionnement compétitif durable.',
    img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80',
  },
  {
    id: '02',
    title: 'Transformation Digitale',
    desc: 'Accompagnement dans l’adoption des technologies, modernisation des processus et conduite du changement.',
    img: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&q=80',
  },
  {
    id: '03',
    title: 'Management de transition',
    desc: 'Intervention de cadres dirigeants pour piloter des projets critiques ou des phases de transformation.',
    img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80',
  },
  {
    id: '04',
    title: 'Formation & Développement',
    desc: 'Programmes sur-mesure pour monter en compétence les équipes sur les enjeux stratégiques et digitaux.',
    img: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&q=80',
  },
  {
    id: '05',
    title: 'Audit organisationnel',
    desc: 'Analyse approfondie des processus, de la gouvernance et de l’efficacité opérationnelle.',
    img: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&q=80',
  },
  {
    id: '06',
    title: 'Innovation & R&D',
    desc: 'Veille technologique, design thinking et prototypage de solutions innovantes.',
    img: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&q=80',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-32 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl">
          <span className="font-heading text-xs font-semibold tracking-[0.3em] uppercase text-accent">NOS EXPERTISES</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-text-primary mt-4 leading-tight">
            Ce que nous faisons, nous le faisons avec <span className="text-accent">précision</span>.
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
          {services.map((s) => (
            <div key={s.id} className="rounded-xl overflow-hidden border border-border bg-surface hover:border-accent/30 transition-all duration-500 hover:-translate-y-1">
              <div className="h-48 overflow-hidden">
                <img src={s.img} alt={s.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="p-6">
                <span className="font-heading text-4xl font-bold text-accent/20">{s.id}</span>
                <h3 className="font-heading text-lg font-semibold text-text-primary -mt-2">{s.title}</h3>
                <p className="font-body text-text-secondary text-sm mt-3 leading-relaxed">{s.desc}</p>
                <a href="#contact" className="inline-flex items-center gap-2 font-heading text-xs font-semibold tracking-wider uppercase text-accent mt-5 hover:gap-3 transition-all duration-300">
                  En savoir plus →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
