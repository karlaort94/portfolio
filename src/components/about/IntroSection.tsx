import Reveal from '../ui/Reveal'
import styles from './IntroSection.module.scss'

export default function IntroSection() {
  return (
    <section className={styles.intro}>
      <Reveal as="h1" className={styles.heading}>
        Creativity meets <em>strategy</em>
      </Reveal>

      <div className={styles.body}>
        <div className={styles.left}>
          <Reveal as="p" className={styles.text}>
            Hello, I'm Karla, a Graphic &amp; Visual Designer based in Edmonton, Alberta, with over a
            decade of experience in graphic design, branding, visual communication and digital design.
          </Reveal>
          <Reveal as="p" className={styles.text}>
            My process combines research, creativity and precision. I translate complex ideas into
            clear, functional and visually engaging solutions across print and digital platforms.
          </Reveal>
        </div>

        <div className={styles.right}>
          <Reveal as="p" className={styles.text}>
            My experience spans brand identities, packaging, vector graphics, editorial layouts and
            user-centred digital experiences. I believe great design balances aesthetics, clarity
            and functionality.
          </Reveal>
          <Reveal as="p" className={styles.text}>
            Working with Adobe Illustrator, Photoshop, InDesign and Figma, I develop cohesive visual
            systems and production-ready artwork with a strong focus on accuracy, consistency and
            attention to detail.
          </Reveal>
        </div>

        <div className={styles.actions}>
          <Reveal as="p" className={styles.languages}>
            English · Spanish
          </Reveal>
          <Reveal as="div">
            <a href="mailto:karla.ort@icloud.com" className={styles.cta}>
              Get in touch →
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
