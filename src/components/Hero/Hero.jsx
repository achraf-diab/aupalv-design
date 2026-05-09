import styles from './Hero.module.css'

const stats = [
  { value: '12k+', label: 'Produits référencés' },
  { value: '3k+', label: 'Vendeurs partenaires' },
  { value: '98%', label: 'Taux de satisfaction' },
]

const floatingCards = [
  {
    id: 'card1',
    icon: '📦',
    title: 'Commande #4821',
    sub: 'Matériel informatique',
    status: 'En cours',
    statusType: 'active',
    rotation: '-2deg',
    top: '8%',
    right: '0%',
  },
  {
    id: 'card2',
    icon: '🏭',
    title: 'SOPRIAM Industrial',
    sub: '245 produits disponibles',
    status: 'Vérifié ✓',
    statusType: 'verified',
    rotation: '2deg',
    top: '40%',
    right: '6%',
  },
  {
    id: 'card3',
    icon: '📊',
    title: 'Économies ce mois',
    sub: '→ MAD 84,000',
    status: '+18% vs N-1',
    statusType: 'growth',
    rotation: '-1.5deg',
    top: '72%',
    right: '2%',
  },
]

export default function Hero() {
  return (
    <section className={styles.hero}>
      {/* Orb background */}
      <div className={styles.orb} aria-hidden="true" />
      <div className={styles.orbSecondary} aria-hidden="true" />

      {/* Grid overlay */}
      <div className={styles.grid} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        {/* Left content */}
        <div className={styles.content}>
          <div className="section-tag">🇲🇦 Plateforme B2B Marocaine</div>

          <h1 className={styles.heading}>
            Le Marketplace B2B qui{' '}
            <span className={styles.headingAccent}>simplifie</span>{' '}
            vos achats
          </h1>

          <p className={styles.subtext}>
            Connectez votre entreprise aux meilleurs fournisseurs marocains.
            Gérez vos demandes d'achat, comparez les offres et signez
            électroniquement — tout en un seul endroit.
          </p>

          <div className={styles.ctas}>
            <a href="#signup" className={styles.btnPrimary}>
              <span>Créer une demande</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href="#partners" className={styles.btnOutline}>
              Devenir partenaire
            </a>
          </div>

          {/* Stats */}
          <div className={styles.stats}>
            {stats.map((stat, i) => (
              <div key={i} className={styles.statCard}>
                <span className={styles.statValue}>{stat.value}</span>
                <span className={styles.statLabel}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right floating cards */}
        <div className={styles.visual} aria-hidden="true">
          <div className={styles.visualOrb} />
          {floatingCards.map((card, i) => (
            <div
              key={card.id}
              className={styles.floatingCard}
              style={{
                '--rotation': card.rotation,
                '--delay': `${i * 0.7}s`,
                top: card.top,
                right: card.right,
              }}
            >
              <div className={styles.cardIcon}>{card.icon}</div>
              <div className={styles.cardBody}>
                <div className={styles.cardTitle}>{card.title}</div>
                <div className={styles.cardSub}>{card.sub}</div>
              </div>
              <span className={`${styles.cardBadge} ${styles[card.statusType]}`}>
                {card.status}
              </span>
            </div>
          ))}
          {/* decorative dashed circle */}
          <div className={styles.dashedCircle} />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollIndicator}>
        <div className={styles.scrollDot} />
        <span>Scroll</span>
      </div>
    </section>
  )
}
