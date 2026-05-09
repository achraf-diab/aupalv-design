import styles from './Categories.module.css'

const categories = [
  { emoji: '💻', name: 'Informatique', count: '2 840 produits', bg: '#FFF4EE', accent: '#FF5E1A' },
  { emoji: '🪑', name: 'Mobilier bureau', count: '1 200 produits', bg: '#EEF4FF', accent: '#4A6CF7' },
  { emoji: '🔧', name: 'Outillage', count: '3 150 produits', bg: '#F0FFF4', accent: '#22C55E' },
  { emoji: '📦', name: 'Emballage', count: '980 produits', bg: '#FFFBEE', accent: '#F59E0B' },
  { emoji: '⚙️', name: 'Industriel', count: '4 600 produits', bg: '#FFF0F0', accent: '#EF4444' },
  { emoji: '🛡️', name: 'Sécurité', count: '720 produits', bg: '#F5F0FF', accent: '#8B5CF6' },
  { emoji: '🍱', name: 'Alimentaire', count: '1 500 produits', bg: '#F0FFFA', accent: '#10B981' },
  { emoji: '🚛', name: 'Logistique', count: '890 produits', bg: '#FFF7ED', accent: '#F97316' },
]

export default function Categories() {
  return (
    <section className={styles.section} id="categories">
      <div className="container">
        <div className={styles.header}>
          <div className="section-tag">Catégories</div>
          <h2 className={styles.heading}>
            Explorez notre{' '}
            <span className={styles.accent}>catalogue complet</span>
          </h2>
          <p className={styles.subtext}>
            Des milliers de produits B2B organisés par secteur d'activité, prêts à être commandés.
          </p>
        </div>

        <div className={styles.grid}>
          {categories.map((cat, i) => (
            <a
              href="#"
              key={cat.name}
              className={styles.card}
              style={{
                '--bg': cat.bg,
                '--accent': cat.accent,
                '--delay': `${i * 0.08}s`,
              }}
            >
              <div className={styles.emojiWrap}>
                <span className={styles.emoji}>{cat.emoji}</span>
              </div>
              <h3 className={styles.catName}>{cat.name}</h3>
              <p className={styles.catCount}>{cat.count}</p>
              <div className={styles.arrow}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </a>
          ))}
        </div>

        <div className={styles.footer}>
          <a href="#" className={styles.viewAll}>
            Voir toutes les catégories
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
