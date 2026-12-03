import Reveal from '../ui/Reveal'
import styles from './ProjectBanner.module.scss'

interface ProjectBannerProps {
  src: string
  alt: string
  objectPosition?: string
  /** 'contain' shows the whole image (e.g. product shots on white) instead of cropping it */
  fit?: 'cover' | 'contain'
}

export default function ProjectBanner({ src, alt, objectPosition = 'center 70%', fit = 'cover' }: ProjectBannerProps) {
  return (
    <Reveal as="div" className={`${styles.banner} ${fit === 'contain' ? styles.contain : ''}`}>
      <img src={src} alt={alt} style={{ objectPosition }} />
    </Reveal>
  )
}
