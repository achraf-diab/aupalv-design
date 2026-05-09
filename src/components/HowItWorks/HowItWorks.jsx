import styles from './HowItWorks.module.css'

const steps = [
  {
    num: '01',
    title: 'Créez votre compte',
    desc: "Inscrivez votre entreprise en 3 minutes. Soumettez les documents requis et obtenez votre accès vérifié.",
    icon: '👤',
    offset: '0px',
  },
  {
    num: '02',
    title: 'Parcourez le catalogue',
    desc: "Explorez plus de 12 000 produits B2B référencés, filtrez par catégorie, prix, fournisseur et délai.",
    icon: '🔍',
    offset: '-16px',
  },
  {
    num: '03',
    title: 'Soumettez une demande',
    desc: "Remplissez votre demande d'achat, joignez vos specs et envoyez-la aux fournisseurs sélectionnés.",
    icon: '📋',
    offset: '-8px',
  },
  {
    num: '04',
    title: 'Validez et livrez',
    desc: "Comparez les devis, validez électroniquement et suivez votre commande jusqu'à la livraison.",
    icon: '✅',
    offset: '-24px',
  },
]

export default function HowItWorks() {
  return (
    <section className={styles.section} id="how-it-works">
      <div className={styles.orb} aria-hidden="true" />
      <div className={styles.orbRight} aria-hidden="true" />
      <div className="container">
        <div className={styles.header}>
          <div className="section-tag">Comment ça marche</div>
          <h2 className={styles.heading}>
            De l'inscription à la livraison,{' '}
            <span className={styles.accent}>en 4 étapes</span>
          </h2>
          <p className={styles.subtext}>
            Un processus simplifié et transparent pour vos achats B2B au Maroc.
          </p>
        </div>

        <div className={styles.stepsWrapper}>
          {/* Connector line */}
          <div className={styles.connector} aria-hidden="true" />

          <div className={styles.steps}>
            {steps.map((step, i) => (
              <div
                key={i}
                className={styles.stepCard}
                style={{ '--offset': step.offset, '--delay': `${i * 0.15}s` }}
              >
                <div className={styles.stepNum}>{step.num}</div>
                <div className={styles.iconBubble}>{step.icon}</div>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.desc}</p>
                {i < steps.length - 1 && (
                  <div className={styles.arrowDot} aria-hidden="true" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
