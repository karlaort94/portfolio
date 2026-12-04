import { useCallback, useEffect, useRef, useState } from 'react'
import styles from './Flipbook.module.scss'

interface FlipbookProps {
  pages: string[]
  title: string
  /** Treat the last page as a back cover: the book closes on it, shown alone. */
  backCover?: boolean
  /** Colour of the blank inside-back-cover page added when needed. */
  paperColor?: string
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

export default function Flipbook({ pages, title, backCover = false, paperColor = '#F4ECE1' }: FlipbookProps) {
  const single = useIsSinglePage()
  const total = pages.length

  // Desktop layout works in "slots": slot 1 is the front cover (alone, on the right),
  // then spreads of (2s, 2s+1). A back cover must land on a left-hand (even) slot,
  // so when the page count is odd a blank inside-back-cover page is inserted before it.
  const withBlank = backCover && total % 2 === 1
  const nSlots = withBlank ? total + 1 : total
  const slotPage = (slot: number): number | 'blank' | null => {
    if (slot < 1 || slot > nSlots) return null
    if (withBlank && slot === total) return 'blank'
    if (withBlank && slot === nSlots) return total
    return slot
  }
  const pageSlot = (p: number) => (withBlank && p === total ? nSlots : p)
  const spreadPages = (t: number) =>
    [slotPage(2 * t), slotPage(2 * t + 1)].filter((n): n is number => typeof n === 'number')
  const lastSpread = Math.floor(nSlots / 2)

  // One position for both layouts: the real page being viewed (0 = closed, before the cover).
  const [pos, setPos] = useState(0)
  const spread = Math.floor(pageSlot(pos) / 2)
  const page = Math.max(1, Math.min(total, pos))
  const [flip, setFlip] = useState<Flip>(null)
  const touchX = useRef<number | null>(null)

  useEffect(() => {
    pages.forEach(src => { const img = new Image(); img.src = src })
  }, [pages])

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
      const t = spread + (dir === 'next' ? 1 : -1)
      setPos(t === 0 ? 0 : spreadPages(t)[0])
      setFlip(null)
    }, FLIP_MS)
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
  const shift = target === 0 ? 'closedFront' : (target * 2 + 1 > nSlots ? 'closedBack' : '')

  const pageImg = (n: number) => (
    <img src={pages[n - 1]} alt={`${title} — page ${n}`} draggable={false} />
  )

  // Renders whatever sits in a desktop slot: a page, the blank inside cover, or nothing.
  const slotContent = (slot: number) => {
    const p = slotPage(slot)
    if (p === null) return null
    if (p === 'blank') return <div className={styles.blank} style={{ background: paperColor }} />
    return pageImg(p)
  }

  const activePages = single ? [page] : spreadPages(spread)
  const counter = `${activePages.join('–')} / ${total}`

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
              {slotContent(leftPage)}
            </div>
            <div className={`${styles.page} ${styles.right}`} onClick={() => go('next')}>
              {slotContent(rightPage)}
            </div>
            {leaf && (
              <div
                className={`${styles.leaf} ${leaf.dir === 'next' ? styles.leafNext : styles.leafPrev}`}
                style={{ animationDuration: `${FLIP_MS}ms` }}
              >
                <div className={`${styles.face} ${styles.front}`}>{slotContent(leaf.front)}</div>
                <div className={`${styles.face} ${styles.back}`}>{slotContent(leaf.back)}</div>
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
