import { useState } from 'react'
import { useI18n } from '../i18n'
import './Navbar.css'

export default function Navbar({ currentPage, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { lang, t, toggleLang } = useI18n()

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-brand" onClick={() => onNavigate('home')}>
          <span className="brand-icon">✦</span>
          <span className="brand-text">{t('brand')}</span>
        </div>

        <button
          className={`menu-toggle ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <button
            className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
            onClick={() => { onNavigate('home'); setMenuOpen(false) }}
          >
            {t('navHome')}
          </button>
          <button
            className={`nav-link ${currentPage === 'chat' ? 'active' : ''}`}
            onClick={() => { onNavigate('chat'); setMenuOpen(false) }}
          >
            {t('navChat')}
          </button>
          <button className="lang-toggle" onClick={toggleLang} title="Switch language">
            {lang === 'zh' ? 'EN' : '中'}
          </button>
        </div>
      </div>
    </nav>
  )
}
