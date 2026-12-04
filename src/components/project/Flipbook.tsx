import { useCallback, useEffect, useRef, useState } from 'react'
import styles from './Flipbook.module.scss'

interface FlipbookProps {
  pages: string[]
  title: string
}

type Flip = { dir: 'next' | 'prev'; from: number } | null

const FLIP_MS = 700

function useIsSinglePage() {
  const query = '(max-width: 768px)'
  const [single, setSingle] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const onChange = () => setSingle(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return single
}

export default function Flipbook({ pages, title }: FlipbookProps) {
  const single = useIsSinglePage()
  const total = pages.length
  // Desktop: spread s shows pages (2s, 2s+1), 1-based; page 0 / total+1 are empty.
  const lastSpread = Math.floor(total / 2)
  // One position for both layouts: the page being viewed (0 = closed cover side).
  const [pos, setPos] = useState(0)
  const spread = Math.floor(pos / 2)
  const page = Math.max(1, Math.min(total, pos))
  const [flip, setFlip] = useState<Flip>(null)
  const touchX = useRef<number | null>(null)

  useEffect(() => {
    pages.forEach(src => { const img = new Image(); img.src = src })
  }, [pages])

  const src = (n: number) => (n >= 1 && n <= total ? pages[n - 1] : null)

  const canPrev = single ? page > 1 : spread > 0
  const canNext = single ? page < total : spread < lastSpread

  const go = useCallback((dir: 'next' | 'prev') => {
    if (flip) return
    if (single) {
      setPos(Math.max(1, Math.min(total, page + (dir === 'next' ? 1 : -1))))
      return
    }
    if (dir === 'next' && spread >= lastSpread) return
    if (dir === 'prev' && spread <= 0) return
    setFlip({ dir, from: spread })
    window.setTimeout(() => {
      setPos((spread + (dir === 'next' ? 1 : -1)) * 2)
      setFlip(null)
    }, FLIP_MS)
  }, [flip, single, spread, page, lastSpread, total])

  const jumpTo = (n: number) => {
    if (flip) return
    setPos(n)
  }

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go('next') }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go('prev') }
  }

  const onTouchStart = (e: React.TouchEvent) => { touchX.current = e.touches[0].clientX }
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return
    const dx = e.changedTouches[0].clientX - touchX.current
    touchX.current = null
    if (Math.abs(dx) > 40) go(dx < 0 ? 'next' : 'prev')
  }

  // ── Desktop spread rendering ─────────────────────────────────────────
  let leftPage: number, rightPage: number
  let leaf: { front: number; back: number; dir: 'next' | 'prev' } | null = null
  if (flip?.dir === 'next') {
    leftPage = flip.from * 2
    rightPage = (flip.from + 1) * 2 + 1
    leaf = { front: flip.from * 2 + 1, back: (flip.from + 1) * 2, dir: 'next' }
  } else if (flip?.dir === 'prev') {
    leftPage = (flip.from - 1) * 2
    rightPage = flip.from * 2 + 1
    leaf = { front: (flip.from - 1) * 2 + 1, back: flip.from * 2, dir: 'prev' }
  } else {
    leftPage = spread * 2
    rightPage = spread * 2 + 1
  }

  // Centre the closed book (front cover / back cover) like a real book.
  const target = flip ? flip.from + (flip.dir === 'next' ? 1 : -1) : spread
  const shift = target === 0 ? 'closedFront' : (target * 2 + 1 > total ? 'closedBack' : '')

  const pageImg = (n: number) => {
    const s = src(n)
    return s ? <img src={s} alt={`${title} — page ${n}`} draggable={false} /> : null
  }

  const counter = single
    ? `${page} / ${total}`
    : [spread * 2, spread * 2 + 1].filter(n => n >= 1 && n <= total).join('–') + ` / ${total}`

  const activePages = single ? [page] : [spread * 2, spread * 2 + 1]

  return (
    <div
      className={styles.flipbook}
      tabIndex={0}
      onKeyDown={onKey}
      role="region"
      aria-roledescription="flipbook"
      aria-label={`${title}. Use the arrow keys to turn pages.`}
    >
      <div className={styles.stage} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        {single ? (
          <div className={styles.single}>
            <div key={page} className={styles.singlePage}>{pageImg(page)}</div>
          </div>
        ) : (
          <div className={`${styles.book} ${shift ? styles[shift] : ''}`}>
            <div className={`${styles.page} ${styles.left}`} onClick={() => go('prev')}>
              {pageImg(leftPage)}
            </div>
            <div className={`${styles.page} ${styles.right}`} onClick={() => go('next')}>
              {pageImg(rightPage)}
            </div>
            {leaf && (
              <div
                className={`${styles.leaf} ${leaf.dir === 'next' ? styles.leafNext : styles.leafPrev}`}
                style={{ animationDuration: `${FLIP_MS}ms` }}
              >
                <div className={`${styles.face} ${styles.front}`}>{pageImg(leaf.front)}</div>
                <div className={`${styles.face} ${styles.back}`}>{pageImg(leaf.back)}</div>
              </div>
            )}
            {!shift && <div className={styles.spine} />}
          </div>
        )}
      </div>

      <div className={styles.controls}>
        <button type="button" onClick={() => go('prev')} disabled={!canPrev} aria-label="Previous page">←</button>
        <span className={styles.counter} aria-live="polite">{counter}</span>
        <button type="button" onClick={() => go('next')} disabled={!canNext} aria-label="Next page">→</button>
      </div>

      <div className={styles.thumbs}>
        {pages.map((p, i) => (
          <button
            type="button"
            key={p}
            className={`${styles.thumb} ${activePages.includes(i + 1) ? styles.thumbActive : ''}`}
            onClick={() => jumpTo(i + 1)}
            aria-label={`Go to page ${i + 1}`}
          >
            <img src={p} alt="" loading="lazy" />
          </button>
        ))}
      </div>

      <p className={styles.hint}>
        {single ? 'Swipe or use the arrows to browse the manual' : 'Click a page or use ← → to flip through the manual'}
      </p>
    </div>
  )
}
