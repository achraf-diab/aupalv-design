import styles from './TrustBar.module.css'

const partners = [
  { name: 'MARJANE', icon: '🛒' },
  { name: 'AKWA', icon: '⛽' },
  { name: 'LABEL VIE', icon: '🏪' },
  { name: 'BYMARO', icon: '🏗️' },
  { name: 'SOPRIAM', icon: '🚗' },
  { name: 'COFICAB', icon: '🔌' },
]

export default function TrustBar() {
  return (
    <section className={styles.trustbar}>
      <div className={styles.orb} />
      <div className="container">
        <p className={styles.label}>Ils nous font confiance</p>
        <div className={styles.pills}>
          {partners.map((p, i) => (
            <div key={p.name} className={styles.pill} style={{ '--delay': `${i * 0.1}s` }}>
              <span className={styles.pillIcon}>{p.icon}</span>
              <span className={styles.pillName}>{p.name}</span>
            </div>
          ))}
        </div>
        <div className={styles.divider} />
      </div>
    </section>
  )
}
