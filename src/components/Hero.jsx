import { useI18n } from '../i18n'
import './styles/Hero.css'

export default function Hero({ onChatClick }) {
  const { t } = useI18n()

  return (
    <section className="hero-section">
      <div className="hero-bg-orb orb-1"></div>
      <div className="hero-bg-orb orb-2"></div>
      <div className="hero-bg-orb orb-3"></div>

      <div className="hero-content">
        <div className="avatar-wrapper">
          <div className="avatar">
            <span>JL</span>
          </div>
          <div className="avatar-ring"></div>
        </div>

        <h1 className="hero-title">
          {t('heroGreeting')} <span className="name-highlight">Jerry</span>
        </h1>
        <p className="hero-subtitle">
          {t('heroRole')}
        </p>
        <p className="hero-desc">
          {t('heroDesc')}
        </p>

        <div className="hero-actions">
          <button className="btn-primary" onClick={onChatClick}>
            <span>💬</span> {t('heroChatBtn')}
          </button>
          <a
            href="https://github.com/jerrylin414"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            {t('heroGithub')}
          </a>
        </div>
      </div>
    </section>
  )
}
