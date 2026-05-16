const membres = [
  {
    nom: 'Alexandre Mercier',
    titre: 'Associé fondateur',
    bio: 'Ancien BCG, 20 ans d’expérience en stratégie et transformation.',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
  },
  {
    nom: 'Sarah Kone',
    titre: 'Directrice Conseil',
    bio: 'Experte en transformation digitale et management de transition.',
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
  },
  {
    nom: 'Jean-Baptiste Diallo',
    titre: 'Directeur Innovation',
    bio: 'Passionné par les technologies émergentes et l’innovation durable.',
    img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
  },
]

export default function Equipe() {
  return (
    <section id="equipe" className="py-32 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="font-heading text-xs font-semibold tracking-[0.3em] uppercase text-accent">L'ÉQUIPE</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-text-primary mt-4 leading-tight">
            Les <span className="text-accent">architectes</span> de votre transformation.
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-12 mt-20">
          {membres.map((m) => (
            <div key={m.nom} className="text-center">
              <div className="relative w-40 h-40 mx-auto rounded-full overflow-hidden border-2 border-accent/20">
                <img src={m.img} alt={m.nom} className="w-full h-full object-cover" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-text-primary mt-6">{m.nom}</h3>
              <span className="font-body text-sm text-accent block mt-1">{m.titre}</span>
              <p className="font-body text-text-secondary text-sm mt-4 max-w-xs mx-auto leading-relaxed">{m.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
