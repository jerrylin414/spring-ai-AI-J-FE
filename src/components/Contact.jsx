import { useI18n } from '../i18n'
import useScrollReveal from '../hooks/useScrollReveal'
import './styles/Contact.css'

export default function Contact() {
  const { t } = useI18n()
  const [ref, isVisible] = useScrollReveal()

  const contacts = [
    { icon: '📧', label: 'Email', href: 'mailto:jerrylin414@gmail.com', value: 'jerrylin414@gmail.com' },
    { icon: '🐙', label: 'GitHub', href: 'https://github.com/jerrylin414', value: 'jerrylin414' },
    { icon: '📱', label: 'Phone', href: 'tel:+85255055156', value: '+852 5505 5156' },
    { icon: '💬', label: 'WeChat', href: null, value: 'Jerry_Lam414' },
  ]

  return (
    <section className={`contact-section scroll-reveal ${isVisible ? 'revealed' : ''}`} id="contact" ref={ref}>
      <h2 className="section-title">{t('contactTitle')}</h2>
      <p className="section-subtitle">{t('contactSubtitle')}</p>

      <div className="contact-grid">
        {contacts.map((item, i) => (
          <div className="contact-item" key={i}>
            <span className="contact-icon">{item.icon}</span>
            <div className="contact-info">
              <span className="contact-label">{item.label}</span>
              {item.href ? (
                <a href={item.href} target="_blank" rel="noopener noreferrer" className="contact-value">
                  {item.value}
                </a>
              ) : (
                <span className="contact-value">{item.value}</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
