import { Link } from 'react-router-dom'
import Reveal from '../ui/Reveal'
import styles from './ProjectHero.module.scss'

interface ProjectHeroProps {
  category?: string
  title: string
  subtitle: string
  role?: string
  tools?: string
  projectType?: string
  year?: string
  client?: string
  audience?: string
  deliverables?: string
}

export default function ProjectHero({ category, title, subtitle, role, tools, projectType, year, client, audience, deliverables }: ProjectHeroProps) {
  const meta = [
    { label: 'Client / Brand', value: client },
    { label: 'Role', value: role },
    { label: 'Tools', value: tools },
    { label: 'Project Type', value: projectType },
    { label: 'Year', value: year },
    { label: 'Audience', value: audience },
    { label: 'Deliverables', value: deliverables },
  ].filter(m => m.value)

  return (
    <section className={styles.hero}>
      <Reveal as="div">
        <Link to="/#work" className={styles.back}>← Back to Work</Link>
      </Reveal>

      {category && (
        <Reveal as="div" className={styles.label}>
          <span className="section-label__rule" />
          <span>{category}</span>
        </Reveal>
      )}

      <Reveal as="h1" className={styles.title}>{title}</Reveal>
      <Reveal as="p" className={styles.sub}>{subtitle}</Reveal>

      {meta.length > 0 && (
        <Reveal as="div" className={styles.meta}>
          {meta.map(m => (
            <div key={m.label} className={styles.metaItem}>
              <span className={styles.metaLabel}>{m.label}</span>
              <span className={styles.metaValue}>{m.value}</span>
            </div>
          ))}
        </Reveal>
      )}
    </section>
  )
}
