import { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import {
  Zap, MessageSquare, BarChart2, Wallet, Megaphone,
  Code2, Users, Headphones, Lock, Palette, Scale, Server, LayoutGrid,
} from 'lucide-react'
import type { Category } from '../types'

const CAT_ICON: Record<string, React.ComponentType<{ size?: number; strokeWidth?: number; style?: React.CSSProperties }>> = {
  productivity:   Zap,
  communication:  MessageSquare,
  analytics:      BarChart2,
  finance:        Wallet,
  marketing:      Megaphone,
  development:    Code2,
  hr:             Users,
  support:        Headphones,
  security:       Lock,
  media:          Palette,
  legal:          Scale,
  infrastructure: Server,
}

interface Props {
  categories: Category[]
  onSelect:   (id: number | null) => void
}

function CarouselCard({ cat, onSelect }: { cat: Category; onSelect: (id: number | null) => void }) {
  const Icon = CAT_ICON[cat.slug] ?? LayoutGrid
  return (
    <motion.button
      className="carousel-card"
      onClick={() => {
        onSelect(cat.id)
        setTimeout(() => {
          document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })
        }, 80)
      }}
      whileHover={{ y: -6, scale: 1.025 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
    >
      <div
        className="carousel-card-icon"
        style={{ background: (cat.color ?? '#2563eb') + '1a' }}
      >
        <Icon size={28} strokeWidth={1.6} style={{ color: cat.color ?? '#2563eb' }} />
      </div>
      <h3 className="carousel-card-name">{cat.name}</h3>
      <p className="carousel-card-count">{cat.service_count} services</p>
      <p className="carousel-card-desc">{cat.description}</p>
      <div className="carousel-card-arrow">Explore →</div>
    </motion.button>
  )
}

export function CategoryCarousel({ categories, onSelect }: Props) {
  const sectionRef     = useRef<HTMLDivElement>(null)
  const trackRef       = useRef<HTMLDivElement>(null)
  const [maxX, setMaxX]       = useState(0)
  const [isMobile, setIsMobile] = useState(false)
  const prefersReduced = useReducedMotion()

  /* Measure track width to compute max horizontal travel */
  useEffect(() => {
    const measure = () => {
      setIsMobile(window.innerWidth < 768)
      if (trackRef.current) {
        const trackW = trackRef.current.scrollWidth
        const viewW  = trackRef.current.parentElement?.clientWidth ?? window.innerWidth
        setMaxX(Math.max(0, trackW - viewW + 96))
      }
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [categories.length])

  const { scrollYProgress } = useScroll({
    target:  sectionRef,
    offset:  ['start start', 'end end'],
  })

  const x = useTransform(scrollYProgress, [0, 1], ['48px', `-${maxX}px`])

  /* ── Mobile / reduced motion: native horizontal scroll ── */
  if (isMobile || prefersReduced) {
    return (
      <section className="carousel-section-mobile" id="categories">
        <div className="carousel-mobile-header">
          <div className="section-label">Categories</div>
          <h2 className="section-title">Browse by Department</h2>
          <p className="section-sub">Tap a category to jump to its services</p>
        </div>
        <div className="carousel-mobile-track">
          {categories.map(cat => (
            <CarouselCard key={cat.id} cat={cat} onSelect={onSelect} />
          ))}
        </div>
      </section>
    )
  }

  /* ── Desktop: scroll-hijack horizontal carousel ── */
  return (
    <section ref={sectionRef} className="carousel-section" id="categories">
      <div className="carousel-sticky">

        <div className="carousel-header">
          <div className="section-label">Categories</div>
          <h2 className="section-title">Browse by Department</h2>
          <p className="section-sub">Scroll to explore all {categories.length} categories</p>
        </div>

        {/* Clipping viewport — only this strip is visible */}
        <div className="carousel-viewport">
          <motion.div
            ref={trackRef}
            className="carousel-track"
            style={{ x }}
          >
            {categories.map(cat => (
              <CarouselCard key={cat.id} cat={cat} onSelect={onSelect} />
            ))}
          </motion.div>
        </div>

        {/* Horizontal scrub bar */}
        <div className="carousel-scrub-bar">
          <motion.div
            className="carousel-scrub-fill"
            style={{ scaleX: scrollYProgress, transformOrigin: 'left' }}
          />
        </div>

        <p className="carousel-hint">↓ Keep scrolling to browse</p>
      </div>
    </section>
  )
}
