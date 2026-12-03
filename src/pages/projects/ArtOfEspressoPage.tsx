import ProjectHero from '../../components/project/ProjectHero'
import ProjectBanner from '../../components/project/ProjectBanner'
import NextProject from '../../components/project/NextProject'

export default function ArtOfEspressoPage() {
  return (
    <main>
      <ProjectHero
        title="The Art of Espresso"
        subtitle="Exploring the anatomy of coffee equipment through visual design."
        role="Graphic Designer & Illustrator"
        tools="Adobe Illustrator"
        projectType="Product Illustration · Little Darling Coffee"
        year="2026"
      />

      <ProjectBanner
        src="/images/artofespresso/machine.png"
        alt="The Art of Espresso — stainless steel espresso machine product illustration"
        fit="contain"
      />

      <NextProject slug="nescafe" />
    </main>
  )
}
