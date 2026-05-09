import { useState, useEffect } from 'react'
import styles from './Navbar.module.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'Marketplace', href: '#categories' },
    { label: 'Fonctionnalités', href: '#features' },
    { label: 'Comment ça marche', href: '#how-it-works' },
    { label: 'À propos', href: '#about' },
  ]

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        {/* Logo */}
        <a href="#" className={styles.logo}>
          <span className={styles.logoIcon}>
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <path d="M14 2L26 8V20L14 26L2 20V8L14 2Z" fill="#FF5E1A" opacity="0.2"/>
              <path d="M14 2L26 8V20L14 26L2 20V8L14 2Z" stroke="#FF5E1A" strokeWidth="1.5"/>
              <circle cx="14" cy="14" r="4" fill="#FF5E1A"/>
            </svg>
          </span>
          <span>
            AUPALV<span className={styles.logoAccent}>.MA</span>
          </span>
        </a>

        {/* Desktop nav links */}
        <nav className={styles.navLinks}>
          {navLinks.map(link => (
            <a key={link.label} href={link.href} className={styles.navLink}>
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA Buttons */}
        <div className={styles.navActions}>
          <a href="#login" className={styles.btnGhost}>Se connecter</a>
          <a href="#signup" className={styles.btnFilled}>Créer un compte</a>
        </div>

        {/* Hamburger */}
        <button
          className={`${styles.hamburger} ${menuOpen ? styles.open : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`${styles.mobileMenu} ${menuOpen ? styles.mobileOpen : ''}`}>
        {navLinks.map(link => (
          <a key={link.label} href={link.href} className={styles.mobileLink} onClick={() => setMenuOpen(false)}>
            {link.label}
          </a>
        ))}
        <div className={styles.mobileCtas}>
          <a href="#login" className={styles.btnGhost}>Se connecter</a>
          <a href="#signup" className={styles.btnFilled}>Créer un compte</a>
        </div>
      </div>
    </header>
  )
}
