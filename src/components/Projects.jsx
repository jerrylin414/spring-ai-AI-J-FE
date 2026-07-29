import { useI18n } from '../i18n'
import useScrollReveal from '../hooks/useScrollReveal'
import './styles/Projects.css'

export default function Projects() {
  const { t } = useI18n()
  const [ref, isVisible] = useScrollReveal()

  const projects = [
    {
      title: t('project1Title'),
      desc: t('project1Desc'),
      tags: ['Spring AI', 'SSE', 'RAG', 'Qwen'],
    },
    {
      title: t('project2Title'),
      desc: t('project2Desc'),
      tags: ['Spring Boot', 'MyBatis', 'MySQL', 'Permission'],
    },
    {
      title: t('project3Title'),
      desc: t('project3Desc'),
      tags: ['Coming Soon'],
    },
  ]

  return (
    <section className={`projects-section scroll-reveal ${isVisible ? 'revealed' : ''}`} id="projects" ref={ref}>
      <h2 className="section-title">{t('projectsTitle')}</h2>
      <p className="section-subtitle">{t('projectsSubtitle')}</p>

      <div className="projects-grid">
        {projects.map((proj, i) => (
          <div className="project-card" key={i}>
            <div className="project-header">
              <div className="project-icon">📦</div>
              <h3 className="project-title">{proj.title}</h3>
            </div>
            <p className="project-desc">{proj.desc}</p>
            <div className="project-tags">
              {proj.tags.map((tag, j) => (
                <span className="project-tag" key={j}>{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
