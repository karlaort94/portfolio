import ProjectHero from '../../components/project/ProjectHero'
import ProjectBanner from '../../components/project/ProjectBanner'
import ProjectSection from '../../components/project/ProjectSection'
import Flipbook from '../../components/project/Flipbook'
import NextProject from '../../components/project/NextProject'
import Reveal from '../../components/ui/Reveal'

const manualPages = Array.from(
  { length: 11 },
  (_, i) => `/images/artofespresso/manual/page-${String(i + 1).padStart(2, '0')}.jpg`,
)

export default function ArtOfEspressoPage() {
  return (
    <main>
      <ProjectHero
        title="Little Darling Coffee — Barista Training Manual"
        subtitle="An illustrated guide to espresso equipment and preparation."
        client="Little Darling Coffee"
        role="Graphic Designer & Illustrator"
        tools="Adobe Illustrator, InDesign & Photoshop"
        year="2026"
        audience="New baristas"
        deliverables="Illustrated training manual"
      />

      <ProjectBanner
        src="/images/artofespresso/machine.png"
        alt="Little Darling Coffee Barista Training Manual — stainless steel espresso machine product illustration"
        fit="contain"
      />

      <ProjectSection label="Project Overview">
        <Reveal as="p" className="p-overview">
          An illustrated barista training manual designed to introduce new Little Darling Coffee team members to espresso equipment, its components and the fundamentals of espresso preparation.
        </Reveal>
        <Reveal as="p" className="p-body">
          Inspired by my hands-on experience working as a barista, the project combines vector illustration, information design and editorial layout to create an accessible and practical learning resource for new employees.
        </Reveal>
      </ProjectSection>

      <ProjectSection label="The Challenge">
        <Reveal as="blockquote" className="p-quote">
          Learning to operate an espresso machine can be overwhelming for new baristas unfamiliar with coffee equipment and terminology.
        </Reveal>
        <Reveal as="p" className="p-body">
          The challenge was to simplify technical information into clear, visually structured instructions that support employee onboarding and everyday learning.
        </Reveal>
      </ProjectSection>

      <ProjectSection label="The Objective">
        <Reveal as="p" className="p-overview">
          To develop a visually engaging training manual that helps new baristas identify espresso machine components, understand equipment functionality and follow a consistent espresso preparation process through illustrations and step-by-step instructions.
        </Reveal>
      </ProjectSection>

      <ProjectSection
        label="The Final Deliverable"
        heading="A visual guide for better learning"
        headingEm="better learning"
      >
        <Reveal as="p" className="p-body">
          The Barista Training Manual combines vector illustrations, instructional graphics and editorial design into a cohesive learning resource designed to support new baristas throughout their training.
        </Reveal>
        <Flipbook pages={manualPages} title="Barista Training Manual" backCover />
      </ProjectSection>

      <ProjectSection label="Project Outcome">
        <Reveal as="p" className="p-overview">
          A practical approach to transforming equipment knowledge into clear, accessible and visually engaging educational materials.
        </Reveal>
      </ProjectSection>

      <NextProject slug="nescafe" />
    </main>
  )
}
