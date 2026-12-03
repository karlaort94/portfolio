import IntroSection from '../components/about/IntroSection'
import ServicesSection from '../components/about/ServicesSection'
import TimelineSection from '../components/about/TimelineSection'
import ContactDark from '../components/about/ContactDark'
import type { ServiceItem, TimelineItem } from '../types'

const tools = ['Figma', 'Illustrator', 'Photoshop', 'InDesign', 'After Effects', 'Microsoft Office']

const services: ServiceItem[] = [
  { name: 'Graphic Design', desc: 'Visual communication, typography, composition and graphic assets for print and digital media.' },
  { name: 'Vector Illustration', desc: 'Scalable vector graphics, custom iconography and precise geometric compositions.' },
  { name: 'Brand Identity', desc: 'Logos, visual systems, typography, colour palettes and brand guidelines.' },
  { name: 'Packaging Design', desc: 'Product labels, packaging systems, mockups and production-ready artwork.' },
  { name: 'Editorial & Print Design', desc: 'Publication layouts, signage, promotional materials and press-ready files.' },
  { name: 'Image Editing', desc: 'Photo retouching, image optimization and raster graphics for print and digital applications.' },
  { name: 'UX/UI Design', desc: 'User research, information architecture, intuitive interfaces and accessible design systems.' },
  { name: 'Prototyping & Motion', desc: 'Interactive prototypes, user flows, micro-interactions and animated visual concepts.' },
]

const experience: TimelineItem[] = [
  {
    year: 'May 2026 – Present',
    role: 'Graphic Designer & Barista',
    place: 'BreadLove & Little Darling Coffee — St. Albert, Canada',
    desc: 'Packaging, product labels, signage, promotional graphics and print production.',
  },
  {
    year: '2018 – Present',
    role: 'Freelance Graphic Designer',
    place: 'Various Clients — Canada & International',
    desc: 'Brand identities, visual communication, digital graphics and print design.',
  },
  {
    year: '2015 – 2018',
    role: 'Junior Graphic Designer',
    place: 'Cutting Fast — Tabasco, Mexico',
    desc: 'Advertising, editorial layouts, promotional materials and graphic production.',
  },
  {
    year: '2014 – 2015',
    role: 'Junior Graphic Designer',
    place: 'Figueroa Design — Tabasco, Mexico',
    desc: 'Visual communication, advertising campaigns and press-ready artwork.',
  },
]

const education: TimelineItem[] = [
  {
    year: '2025',
    role: 'UX/UI Design Certificate',
    place: 'British School of Creative Arts and Technology (EBAC)',
  },
  {
    year: '2017',
    role: 'Postgraduate Diploma in Advertising',
    place: 'Universidad Autónoma de Guadalajara — Mexico',
    desc: 'WES Canadian Equivalency: Postgraduate diploma (one year)',
  },
  {
    year: '2016',
    role: "Bachelor's Degree in Graphic Design",
    place: 'Universidad Autónoma de Guadalajara — Mexico',
    desc: "WES Canadian Equivalency: Bachelor's degree (four years)",
  },
  {
    role: 'Canadian Credential Assessment',
    place: 'World Education Services (WES) · 2021',
  },
]

export default function AboutPage() {
  return (
    <main>
      <IntroSection />
      <ServicesSection tools={tools} services={services} />
      <TimelineSection
        heading="Where I've been"
        headingEm="been"
        items={experience}
        label="experience"
      />
      <TimelineSection
        heading="How I learned"
        headingEm="learned"
        items={education}
        label="education"
      />
      <ContactDark />
    </main>
  )
}
