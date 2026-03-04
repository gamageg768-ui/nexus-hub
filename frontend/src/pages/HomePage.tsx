import { useRef, useState, useEffect, Suspense } from 'react'
import { motion, AnimatePresence, useScroll } from 'framer-motion'
import {
  Brain, Zap, Shield, BarChart3,
  LayoutGrid, MessageSquare, BarChart2, Wallet, Megaphone,
  Code2, Users, Headphones, Lock, Palette, Scale, Server,
} from 'lucide-react'
import { Hero3DScene } from '../components/Hero3D'
import { ServiceCard } from '../components/ServiceCard'
import { AiAssistant } from '../components/AiAssistant'
import { ScrollShowcase } from '../components/ScrollShowcase'
import { CategoryZigZag } from '../components/CategoryZigZag'
import { useCategories, useServices, useStats } from '../hooks/useApi'

/* ── Slot-machine word cycle ─────────────────────────────── */
const SLOT_WORDS = ['AI-Powered', 'Intelligent', 'Unified', 'Scalable', 'Enterprise']

function SlotMachine({ words }: { words: string[] }) {
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % words.length), 2400)
    return () => clearInterval(t)
  }, [words.length])

  return (
    <span className="slot-wrap">
      <AnimatePresence mode="wait">
        <motion.span
          key={idx}
          className="slot-word"
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: '0%',  opacity: 1 }}
          exit={{ y: '-100%',  opacity: 0 }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
        >
          {words[idx]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

/* ── Category slug → Lucide icon map ────────────────────── */
const CAT_ICON: Record<string, React.ComponentType<{ size?: number; strokeWidth?: number }>> = {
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

/* ── Feature cards data ──────────────────────────────────── */
const FEATURES = [
  {
    num: '01',
    Icon: Brain,
    title: 'Instant Discovery',
    desc: 'Locate any of your 100+ tools instantly with smart search, AI categorization, and tag-based filtering across 12 departments.',
  },
  {
    num: '02',
    Icon: Zap,
    title: 'Unified Workflows',
    desc: 'No more tab-switching. All your company tools in one central command center — organized, accessible, and always unified.',
  },
  {
    num: '03',
    Icon: Shield,
    title: 'Enterprise Security',
    desc: 'Role-based access, SSO, MFA, and immutable audit logs ensure every service access is authorized, tracked, and compliant.',
  },
  {
    num: '04',
    Icon: BarChart3,
    title: 'Real-time Insights',
    desc: 'Understand tool adoption across every team with usage analytics, trending services, and actionable intelligence reports.',
  },
]

/* ── Avatar cluster ─────────────────────────────────────── */
const AVATARS = [
  { initials: 'JD', bg: '#2563EB' },
  { initials: 'SR', bg: '#7C3AED' },
  { initials: 'MK', bg: '#0891B2' },
  { initials: 'AL', bg: '#059669' },
]

/* ── stagger helper ─────────────────────────────────────── */
const fadeUp = (delay = 0) => ({
  initial:    { opacity: 0, y: 24 },
  animate:    { opacity: 1, y: 0  },
  transition: { duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] as any },
})

/* ════════════════════════════════════════════════════════ */
export function HomePage() {
  const [activeCat, setActiveCat]           = useState<number | null>(null)
  const [search, setSearch]                 = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')

  const heroRef = useRef<HTMLElement>(null)

  const { categories } = useCategories()
  const { services, loading } = useServices(activeCat, debouncedSearch)
  const stats = useStats()

  /* Hero scroll progress — drives particle dispersion */
  const { scrollYProgress: heroProgress } = useScroll({
    target:  heroRef,
    offset:  ['start start', 'end start'],
  })

  /* Parallax for mesh blobs (driven by raw scrollY) */
  const [scrollY, setScrollY] = useState(0)
  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* Debounced search */
  const handleSearch = (val: string) => {
    setSearch(val)
    clearTimeout((window as any)._st)
    ;(window as any)._st = setTimeout(() => setDebouncedSearch(val), 300)
  }

  return (
    <div className="app">

      {/* ══════════════════════════════════════════════════
          HERO
      ══════════════════════════════════════════════════ */}
      <section className="hero-section" ref={heroRef}>

        {/* Mesh gradient blobs — parallax */}
        <div className="mesh-blob mesh-blob-1" style={{ transform: `translateY(${scrollY * -0.12}px)` }} />
        <div className="mesh-blob mesh-blob-2" style={{ transform: `translateY(${scrollY * -0.08}px)` }} />
        <div className="mesh-blob mesh-blob-3" style={{ transform: `translateY(${scrollY * -0.06}px)` }} />

        <div className="hero-container">

          {/* ── Left: Text content ────────────────────── */}
          <div className="hero-text">

            {/* Eyebrow pill */}
            <motion.div className="hero-eyebrow" {...fadeUp(0)}>
              <span className="hero-eyebrow-dot" />
              One Platform · Infinite Possibilities
            </motion.div>

            {/* Headline with slot-machine word */}
            <motion.h1 className="hero-title" {...fadeUp(0.08)}>
              <span className="hero-title-line">Your company's</span>
              <SlotMachine words={SLOT_WORDS} />
              <span className="hero-title-line">Command Center.</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p className="hero-subtitle" {...fadeUp(0.16)}>
              {stats.total_services}+ services across {stats.total_categories} categories —
              all in one place. Search, navigate, and launch any tool your
              team needs in under three seconds.
            </motion.p>

            {/* Floating avatar cluster */}
            <motion.div className="hero-avatars" {...fadeUp(0.22)}>
              <div className="hero-avatar-stack">
                {AVATARS.map((a, i) => (
                  <div key={i} className="hero-avatar" style={{ background: a.bg }}>
                    {a.initials}
                  </div>
                ))}
              </div>
              <div className="hero-avatars-text">
                <strong>230+ teams</strong> trust NexusHub daily
              </div>
            </motion.div>

            {/* Dual CTAs */}
            <motion.div className="hero-ctas" {...fadeUp(0.28)}>
              <motion.a
                href="#services"
                className="cta-primary"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                Explore Services →
              </motion.a>
              <motion.a
                href="#features"
                className="cta-secondary"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                Learn More
              </motion.a>
            </motion.div>

            {/* Stats strip */}
            <motion.div className="hero-stats" {...fadeUp(0.36)}>
              {[
                { val: `${stats.total_services}+`, label: 'Services' },
                { val: `${stats.total_categories}`,  label: 'Categories' },
                { val: '∞',                          label: 'Possibilities' },
              ].map(s => (
                <div key={s.label} className="hero-stat">
                  <span className="hero-stat-val">{s.val}</span>
                  <span className="hero-stat-label">{s.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── Right: Particle globe + floating metric cards ── */}
          <div
            className="hero-visual"
            style={{ transform: `translateY(${scrollY * 0.06}px)` }}
          >
            <Suspense fallback={<div style={{ width: '100%', height: '100%', borderRadius: 24, background: 'var(--bg-alt)' }} />}>
              <Hero3DScene scrollProgress={heroProgress} />
            </Suspense>

            {/* Floating metric card 1 */}
            <motion.div
              className="hero-metric-card hero-metric-1"
              animate={{ y: [0, -9, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="hero-metric-icon" style={{ background: '#eff6ff' }}>📊</div>
              <div className="hero-metric-body">
                <strong>{stats.total_services}+</strong>
                <span>Active Services</span>
              </div>
            </motion.div>

            {/* Floating metric card 2 */}
            <motion.div
              className="hero-metric-card hero-metric-2"
              animate={{ y: [0, 9, 0] }}
              transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            >
              <div className="hero-metric-icon" style={{ background: '#f0fdf4' }}>✅</div>
              <div className="hero-metric-body">
                <strong>99.9%</strong>
                <span>Uptime SLA</span>
              </div>
            </motion.div>

            {/* Floating metric card 3 */}
            <motion.div
              className="hero-metric-card hero-metric-3"
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
            >
              <div className="hero-metric-icon" style={{ background: '#fdf4ff' }}>⚡</div>
              <div className="hero-metric-body">
                <strong>{stats.total_categories}</strong>
                <span>Categories</span>
              </div>
            </motion.div>
          </div>

        </div>

        {/* Scroll hint */}
        <div className="scroll-hint">
          <span>scroll</span>
          <div className="scroll-hint-line" />
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          NEXUSAI REVEAL — scroll-linked showcase
      ══════════════════════════════════════════════════ */}
      <ScrollShowcase />

      {/* ══════════════════════════════════════════════════
          FEATURES — Intelligent Technology Suite
      ══════════════════════════════════════════════════ */}
      <section className="features-section" id="features">
        <div className="features-container">

          <motion.div
            className="features-header"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="section-label">Why NexusHub</div>
            <h2 className="features-title">Intelligent Technology Suite</h2>
            <p className="features-sub">
              Four pillars that make NexusHub the operating system for your entire company — from day one.
            </p>
          </motion.div>

          <div className="features-grid">
            {FEATURES.map((f, i) => (
              <motion.div
                key={i}
                className="feature-item"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <div className="feature-number">{f.num}</div>
                <div className="feature-icon">
                  <f.Icon size={20} strokeWidth={1.75} />
                </div>
                <div className="feature-title">{f.title}</div>
                <p className="feature-desc">{f.desc}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          CATEGORY ZIG-ZAG — alternating feature grid
      ══════════════════════════════════════════════════ */}
      <CategoryZigZag categories={categories} onSelect={setActiveCat} />

      {/* ══════════════════════════════════════════════════
          SERVICES CATALOGUE
      ══════════════════════════════════════════════════ */}
      <section className="services-section" id="services">
        <div className="services-container">

          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="section-label">Explore</div>
            <h2 className="section-title">All Services</h2>
            <p className="section-sub">Browse, search and navigate to any service instantly</p>
          </motion.div>

          {/* Search */}
          <div className="search-wrap">
            <span className="search-icon">⌕</span>
            <input
              className="search-input"
              placeholder={`Search ${stats.total_services}+ services...`}
              value={search}
              onChange={e => handleSearch(e.target.value)}
            />
            {search && (
              <button
                className="search-clear"
                onClick={() => { setSearch(''); setDebouncedSearch('') }}
              >
                ✕
              </button>
            )}
          </div>

          {/* Category filter pills */}
          <div className="cat-filters">
            <button
              className={`cat-btn ${!activeCat ? 'cat-btn-active' : ''}`}
              onClick={() => setActiveCat(null)}
            >
              <LayoutGrid size={13} strokeWidth={2} />
              All
              <span className="cat-count">{stats.total_services}</span>
            </button>

            {categories.map(cat => {
              const Icon = CAT_ICON[cat.slug] ?? LayoutGrid
              return (
                <button
                  key={cat.id}
                  className={`cat-btn ${activeCat === cat.id ? 'cat-btn-active' : ''}`}
                  onClick={() => setActiveCat(activeCat === cat.id ? null : cat.id)}
                >
                  <Icon size={13} strokeWidth={2} />
                  {cat.name}
                  <span className="cat-count">{cat.service_count}</span>
                </button>
              )
            })}
          </div>

          {/* Active category banner */}
          <AnimatePresence>
            {activeCat && (() => {
              const activeCatObj = categories.find(c => c.id === activeCat)
              const BannerIcon = activeCatObj ? (CAT_ICON[activeCatObj.slug] ?? LayoutGrid) : LayoutGrid
              return (
                <motion.div
                  className="cat-banner"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <span style={{
                    width: 44, height: 44, borderRadius: 12, background: 'var(--bg)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0, color: 'var(--text2)'
                  }}>
                    <BannerIcon size={20} strokeWidth={1.75} />
                  </span>
                  <div>
                    <strong>{activeCatObj?.name}</strong>
                    <p>{activeCatObj?.description}</p>
                  </div>
                </motion.div>
              )
            })()}
          </AnimatePresence>

          {/* Grid */}
          {loading ? (
            <div className="services-grid">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="service-skeleton" />
              ))}
            </div>
          ) : services.length > 0 ? (
            <div className="services-grid">
              {services.map((s, i) => (
                <ServiceCard key={s.id} service={s} index={i} />
              ))}
            </div>
          ) : (
            <div className="no-results">
              <span>🔍</span>
              <p>No services match your search. Try a different keyword.</p>
            </div>
          )}

        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          FOOTER
      ══════════════════════════════════════════════════ */}
      <footer className="footer" id="about">
        <div className="footer-inner">
          <div className="footer-brand">
            <span className="footer-logo">✦ NexusHub</span>
            <p>Your company's unified service platform</p>
          </div>
          <div className="footer-copy">
            © {new Date().getFullYear()} NexusHub · All rights reserved
          </div>
        </div>
      </footer>

      <AiAssistant />
    </div>
  )
}
