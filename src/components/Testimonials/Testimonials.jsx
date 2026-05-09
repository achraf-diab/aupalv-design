import styles from './Testimonials.module.css'

const testimonials = [
  {
    quote: "AUPALV.MA a complètement transformé notre processus d'achat. Nous économisons 30% sur nos coûts opérationnels et nos délais de traitement ont été réduits de moitié. Je recommande vivement cette plateforme.",
    name: 'Karim Benjelloun',
    title: 'Directeur Achats, Marjane Group',
    initials: 'KB',
    rating: 5,
    color: '#FF5E1A',
  },
  {
    quote: "La qualité des fournisseurs référencés est remarquable. Chaque partenaire est vérifié et les contrats se signent en quelques clics. Notre équipe gagne un temps précieux chaque semaine.",
    name: 'Nadia El Fassi',
    title: 'Responsable Approvisionnement, COFICAB',
    initials: 'NF',
    rating: 5,
    color: '#22C55E',
  },
  {
    quote: "Le tableau de bord analytique est exceptionnel. On voit en temps réel tous nos KPIs achats, les économies réalisées et les performances fournisseurs. C'est exactement ce dont nous avions besoin.",
    name: 'Youssef Amrani',
    title: 'DSI, SOPRIAM Maroc',
    initials: 'YA',
    rating: 5,
    color: '#F59E0B',
  },
]

function Stars({ count }) {
  return (
    <div className={styles.stars} aria-label={`${count} étoiles sur 5`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path
            d="M8 1.5l1.84 3.73 4.12.6-2.98 2.9.7 4.1L8 10.77l-3.68 1.93.7-4.1L2.04 5.83l4.12-.6L8 1.5Z"
            fill="#FF5E1A"
          />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section className={styles.section} id="testimonials">
      <div className={styles.bgOrb} aria-hidden="true" />
      <div className="container">
        <div className={styles.header}>
          <div className="section-tag">Témoignages</div>
          <h2 className={styles.heading}>
            Ce que disent{' '}
            <span className={styles.accent}>nos clients</span>
          </h2>
          <p className={styles.subtext}>
            Des entreprises marocaines leaders font confiance à AUPALV.MA pour leurs achats B2B quotidiens.
          </p>
        </div>

        <div className={styles.grid}>
          {testimonials.map((t, i) => (
            <div
              key={i}
              className={styles.card}
              style={{ '--delay': `${i * 0.15}s`, '--accent': t.color }}
            >
              <Stars count={t.rating} />
              <blockquote className={styles.quote}>
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div className={styles.reviewer}>
                <div
                  className={styles.avatar}
                  style={{ background: `${t.color}22`, color: t.color, borderColor: `${t.color}44` }}
                >
                  {t.initials}
                </div>
                <div>
                  <div className={styles.reviewerName}>{t.name}</div>
                  <div className={styles.reviewerTitle}>{t.title}</div>
                </div>
              </div>
              <div className={styles.quoteMark} aria-hidden="true">"</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
