import { useI18n } from '../i18n'
import useScrollReveal from '../hooks/useScrollReveal'
import './styles/About.css'

export default function About() {
  const { t } = useI18n()
  const [ref, isVisible] = useScrollReveal()

  const timeline = [
    { year: '2024', title: t('aboutTimeline1'), desc: t('aboutTimeline1Desc') },
    { year: '2025', title: t('aboutTimeline2'), desc: t('aboutTimeline2Desc') },
    { year: '2026', title: t('aboutTimeline3'), desc: t('aboutTimeline3Desc') },
  ]

  return (
    <section className={`about-section scroll-reveal ${isVisible ? 'revealed' : ''}`} id="about" ref={ref}>
      <h2 className="section-title">{t('aboutTitle')}</h2>
      <p className="section-subtitle">{t('aboutSubtitle')}</p>

      <div className="about-card">
        <p className="about-text">
          {t('aboutText')}
        </p>
      </div>

      <div className="timeline">
        {timeline.map((item, i) => (
          <div className="timeline-item" key={i}>
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <span className="timeline-year">{item.year}</span>
              <h3 className="timeline-title">{item.title}</h3>
              <p className="timeline-desc">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
