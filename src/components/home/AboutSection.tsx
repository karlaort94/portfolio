import { Link } from 'react-router-dom'
import Reveal from '../ui/Reveal'
import styles from './AboutSection.module.scss'

const skills = [
  { name: 'Graphic Design', desc: 'Visual communication, typography, composition and graphic assets for print and digital media.' },
  { name: 'Brand Identity', desc: 'Logos, visual systems, typography, colour palettes and brand guidelines.' },
  { name: 'Packaging Design', desc: 'Product labels, packaging systems, mockups and production-ready artwork.' },
  { name: 'UX/UI Design', desc: 'User research, information architecture, intuitive interfaces and accessible design systems.' },
]

export default function AboutSection() {
  return (
    <section className={styles.about}>
      <div className={styles.left}>
        <Reveal as="h2" className={styles.heading}>
          Design with <em>purpose</em><br />and <em>intention</em>
        </Reveal>
        <Reveal as="p" className={styles.desc}>
          I'm a graphic designer transitioning into UX/UI — combining visual communication
          expertise with user-centered thinking. I care deeply about craft, clarity, and
          creating work that truly resonates.
        </Reveal>
        <Reveal as="div">
          <Link to="/about" className={styles.link}>
            More about me →
          </Link>
        </Reveal>
      </div>

      <div className={styles.skills}>
        {skills.map(s => (
          <Reveal key={s.name} as="div" className={styles.skill}>
            <span className={styles.skillRule} />
            <span className={styles.skillName}>{s.name}</span>
            <p className={styles.skillDesc}>{s.desc}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
