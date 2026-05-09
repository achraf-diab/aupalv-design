import styles from './Features.module.css'

const features = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="6" y="12" width="16" height="12" rx="3" stroke="currentColor" strokeWidth="1.8"/>
        <path d="M10 12V9a4 4 0 0 1 8 0v3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        <circle cx="14" cy="18" r="1.5" fill="currentColor"/>
      </svg>
    ),
    title: 'Authentification sécurisée',
    desc: 'Connexion multi-facteur, gestion des rôles et accès entreprise avec audit trail complet.',
    color: '#FF5E1A',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="6" y="4" width="16" height="20" rx="3" stroke="currentColor" strokeWidth="1.8"/>
        <path d="M10 10h8M10 14h8M10 18h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
    title: "Demandes d'achat",
    desc: "Soumettez et suivez vos demandes d'achat avec workflow d'approbation et historique.",
    color: '#FF7A40',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M5 20V10l9-6 9 6v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2Z" stroke="currentColor" strokeWidth="1.8"/>
        <path d="M11 22v-6h6v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Marketplace produits',
    desc: 'Catalogue unifié avec plus de 12 000 produits B2B référencés auprès de fournisseurs vérifiés.',
    color: '#FF9060',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M6 4h11l5 5v15a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" stroke="currentColor" strokeWidth="1.8"/>
        <path d="M17 4v6h6M10 13h8M10 17h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Gestion documentaire',
    desc: 'Centralisez devis, bons de commande, factures et contrats avec signature électronique.',
    color: '#FF5E1A',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 4a8 8 0 0 1 8 8c0 5-8 12-8 12S6 17 6 12a8 8 0 0 1 8-8Z" stroke="currentColor" strokeWidth="1.8"/>
        <circle cx="14" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.8"/>
        <path d="M4 22h20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Notifications email',
    desc: 'Alertes temps réel pour chaque étape : validation, expédition, livraison et paiement.',
    color: '#FF7A40',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="4" y="14" width="4" height="10" rx="1" stroke="currentColor" strokeWidth="1.8"/>
        <rect x="12" y="9" width="4" height="15" rx="1" stroke="currentColor" strokeWidth="1.8"/>
        <rect x="20" y="4" width="4" height="20" rx="1" stroke="currentColor" strokeWidth="1.8"/>
      </svg>
    ),
    title: 'Tableau de bord admin',
    desc: 'Analytics avancées, KPIs achats, suivi fournisseurs et rapports téléchargeables.',
    color: '#FF5E1A',
  },
]

export default function Features() {
  return (
    <section className={styles.features} id="features">
      <div className={styles.bgOrb} aria-hidden="true" />
      <div className="container">
        <div className={styles.header}>
          <div className="section-tag">Fonctionnalités</div>
          <h2 className={styles.heading}>
            Tout ce dont vous avez besoin,{' '}
            <span className={styles.accent}>en un seul endroit</span>
          </h2>
          <p className={styles.subtext}>
            Une plateforme complète qui couvre chaque étape de votre processus d'achat B2B,
            du sourcing à la facturation.
          </p>
        </div>

        <div className={styles.grid}>
          {features.map((feat, i) => (
            <div
              key={i}
              className={styles.card}
              style={{ '--accent': feat.color, '--delay': `${i * 0.1}s` }}
            >
              <div className={styles.iconWrap}>
                <div className={styles.icon} style={{ color: feat.color }}>
                  {feat.icon}
                </div>
              </div>
              <h3 className={styles.cardTitle}>{feat.title}</h3>
              <p className={styles.cardDesc}>{feat.desc}</p>
              <div className={styles.cardArrow}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                En savoir plus
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
