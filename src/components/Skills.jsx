import { useI18n } from '../i18n'
import useScrollReveal from '../hooks/useScrollReveal'
import './styles/Skills.css'

export default function Skills() {
  const { t } = useI18n()
  const [ref, isVisible] = useScrollReveal()

  const skillCategories = [
    {
      title: t('skillsBackend'),
      icon: '⚙️',
      skills: ['Java', 'Spring Boot', 'Spring Cloud', 'MyBatis', 'MySQL', 'Redis'],
    },
    {
      title: t('skillsAI'),
      icon: '🤖',
      skills: ['Spring AI', 'LLM', 'RAG', 'Vector DB', 'Prompt Engineering'],
    },
    {
      title: t('skillsTools'),
      icon: '🛠️',
      skills: ['Git', 'Docker', 'Linux', 'Maven', 'REST API'],
    },
  ]

  return (
    <section className={`skills-section scroll-reveal ${isVisible ? 'revealed' : ''}`} id="skills" ref={ref}>
      <h2 className="section-title">{t('skillsTitle')}</h2>
      <p className="section-subtitle">{t('skillsSubtitle')}</p>

      <div className="skills-grid">
        {skillCategories.map((cat, i) => (
          <div className="skill-card" key={i}>
            <div className="skill-card-header">
              <span className="skill-icon">{cat.icon}</span>
              <h3 className="skill-title">{cat.title}</h3>
            </div>
            <div className="skill-tags">
              {cat.skills.map((skill, j) => (
                <span className="skill-tag" key={j}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
