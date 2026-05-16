const cas = [
  {
    secteur: 'Retail',
    probleme: 'Restructuration du réseau de distribution',
    resultat: '+34% de CA en 18 mois',
    tag: 'Distribution',
    img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
  },
  {
    secteur: 'Finance',
    probleme: 'Refonte du modèle opérationnel',
    resultat: '60 jours de déploiement',
    tag: 'Opérations',
    img: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&q=80',
  },
  {
    secteur: 'Industrie',
    probleme: 'Programme de transformation digitale',
    resultat: '120 collaborateurs formés',
    tag: 'Digital',
    img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80',
  },
]

export default function CasClients() {
  return (
    <section id="resultats" className="py-32 scroll-mt-24">
      <div className="max-w-5xl mx-auto px-6">
        <div className="max-w-2xl">
          <span className="font-heading text-xs font-semibold tracking-[0.3em] uppercase text-accent">RÉSULTATS</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-text-primary mt-4 leading-tight">
            Des missions. Des <span className="text-accent">preuves</span>.
          </h2>
        </div>
        <div className="mt-16">
          {cas.map((item, i) => (
            <div key={i} className="flex flex-col md:flex-row gap-6 md:gap-10 py-8 border-b border-border last:border-b-0">
              <div className="md:w-60 h-40 rounded-lg overflow-hidden shrink-0">
                <img src={item.img} alt={item.secteur} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <span className="font-heading text-xs font-semibold tracking-[0.25em] uppercase text-accent">{item.secteur}</span>
                <h3 className="font-heading text-2xl font-semibold text-text-primary mt-1">{item.probleme}</h3>
                <p className="font-body text-lg text-accent mt-2 font-medium">{item.resultat}</p>
                <span className="inline-block font-heading text-[10px] font-semibold tracking-widest uppercase mt-4 px-3 py-1.5 border border-accent/40 text-accent rounded">
                  {item.tag}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
