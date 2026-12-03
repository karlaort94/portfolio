import { Link } from 'react-router-dom'
import Reveal from '../ui/Reveal'
import styles from './AboutSection.module.scss'

const skills = [
  { name: 'Graphic Design', desc: 'Visual communication, vector graphics, typography and editorial composition for print and digital media.' },
  { name: 'Brand Identity', desc: 'Distinctive logos, cohesive visual systems, typography, colour palettes and brand guidelines.' },
  { name: 'Packaging & Print Design', desc: 'Product labels, packaging systems, mockups and press-ready artwork.' },
  { name: 'UX/UI Design', desc: 'User-centred interfaces, information architecture, interactive prototypes and accessible design systems.' },
]

export default function AboutSection() {
  return (
    <section className={styles.about}>
      <div className={styles.left}>
        <Reveal as="h2" className={styles.heading}>
          Design with <em>purpose</em><br />and <em>intention</em>
        </Reveal>
        <Reveal as="p" className={styles.desc}>
          I'm a multidisciplinary Graphic &amp; Visual Designer with over a decade of experience,
          combining creativity, precision and strategic thinking to create meaningful visual
          solutions across print and digital media.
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
