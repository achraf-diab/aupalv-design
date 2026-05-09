import styles from './Footer.module.css'

const columns = [
  {
    title: 'Plateforme',
    links: [
      { label: 'Marketplace', href: '#' },
      { label: "Demandes d'achat", href: '#' },
      { label: 'Gestion documentaire', href: '#' },
      { label: 'Tableau de bord', href: '#' },
      { label: 'Notifications', href: '#' },
    ],
  },
  {
    title: 'Entreprise',
    links: [
      { label: 'À propos de nous', href: '#' },
      { label: 'Partenaires', href: '#' },
      { label: 'Carrières', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Contact', href: '#' },
    ],
  },
  {
    title: 'Légal',
    links: [
      { label: "Conditions d\u2019utilisation", href: '#' },
      { label: 'Politique de confidentialité', href: '#' },
      { label: 'Mentions légales', href: '#' },
      { label: 'Cookies', href: '#' },
    ],
  },
]

const socials = [
  {
    label: 'LinkedIn',
    href: '#',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
        <circle cx="4" cy="4" r="2"/>
      </svg>
    ),
  },
  {
    label: 'Twitter',
    href: '#',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: '#',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <circle cx="12" cy="12" r="4"/>
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
      </svg>
    ),
  },
]

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.orb} aria-hidden="true" />
      <div className="container">
        <div className={styles.top}>
          {/* Brand */}
          <div className={styles.brand}>
            <a href="#" className={styles.logo}>
              <svg width="26" height="26" viewBox="0 0 28 28" fill="none">
                <path d="M14 2L26 8V20L14 26L2 20V8L14 2Z" fill="#FF5E1A" opacity="0.2"/>
                <path d="M14 2L26 8V20L14 26L2 20V8L14 2Z" stroke="#FF5E1A" strokeWidth="1.5"/>
                <circle cx="14" cy="14" r="4" fill="#FF5E1A"/>
              </svg>
              AUPALV<span className={styles.logoMuted}>.MA</span>
            </a>
            <p className={styles.tagline}>
              Le premier marketplace B2B dédié aux entreprises marocaines. Simplifiez,
              optimisez et digitalisez vos achats professionnels.
            </p>
            <div className={styles.socials}>
              {socials.map(s => (
                <a key={s.label} href={s.href} className={styles.socialBtn} aria-label={s.label}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <div className={styles.columns}>
            {columns.map(col => (
              <div key={col.title} className={styles.column}>
                <h3 className={styles.colTitle}>{col.title}</h3>
                <ul className={styles.linkList}>
                  {col.links.map(link => (
                    <li key={link.label}>
                      <a href={link.href} className={styles.footerLink}>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © 2025 AUPALV.MA — Tous droits réservés
          </p>
          <p className={styles.madeWith}>
            Fait avec <span className={styles.heart}>❤️</span> au Maroc 🇲🇦
          </p>
        </div>
      </div>
    </footer>
  )
}
