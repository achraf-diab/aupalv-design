import styles from './CTABanner.module.css'

export default function CTABanner() {
  return (
    <section className={styles.section}>
      <div className={styles.orb} aria-hidden="true" />
      <div className={styles.orbSmall} aria-hidden="true" />
      <div className={styles.grid} aria-hidden="true" />

      <div className="container">
        <div className={styles.inner}>
          <div className={styles.badge}>🚀 Rejoignez 3 000+ entreprises</div>
          <h2 className={styles.heading}>
            Prêt à transformer{' '}
            <span className={styles.accent}>vos achats B2B</span> ?
          </h2>
          <p className={styles.subtext}>
            Commencez gratuitement aujourd'hui. Aucune carte bancaire requise.
            Accès complet à toutes les fonctionnalités pendant 30 jours.
          </p>

          <div className={styles.actions}>
            <a href="#signup" className={styles.btnWhite}>
              Démarrer maintenant
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href="#demo" className={styles.btnGhost}>
              Voir une démo
            </a>
          </div>

          <div className={styles.trust}>
            <div className={styles.trustItem}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8l3.5 3.5 6.5-7" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Sans engagement
            </div>
            <div className={styles.trustItem}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8l3.5 3.5 6.5-7" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Support 24/7 en français
            </div>
            <div className={styles.trustItem}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8l3.5 3.5 6.5-7" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Données hébergées au Maroc
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
