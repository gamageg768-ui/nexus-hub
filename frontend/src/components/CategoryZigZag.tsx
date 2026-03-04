import { motion } from 'framer-motion'
import {
  Zap, MessageSquare, BarChart2, Wallet, Megaphone,
  Code2, Users, Headphones, Lock, Palette, Scale, Server,
  LayoutGrid, CheckCircle2,
} from 'lucide-react'
import type { Category } from '../types'
import { MOCK_SERVICES } from '../data/mockData'

/* ── Icon map ────────────────────────────────────────────── */
const CAT_ICON: Record<string, React.ComponentType<{
  size?: number; strokeWidth?: number; style?: React.CSSProperties
}>> = {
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

/* ── Per-category headline copy ──────────────────────────── */
const CAT_HOOKS: Record<string, { gray: string; black: string; blue: string }> = {
  productivity:   { gray: 'Maximum',    black: 'Output',       blue: 'Tools'       },
  communication:  { gray: 'Connected',  black: 'Teams',        blue: 'Platform'    },
  analytics:      { gray: 'Greater',    black: 'Resolutions',  blue: 'Data'        },
  finance:        { gray: 'Financial',  black: 'Clarity',      blue: 'Control'     },
  marketing:      { gray: 'Brand',      black: 'Growth',       blue: 'Engine'      },
  development:    { gray: 'Developer',  black: 'Velocity',     blue: 'Platform'    },
  hr:             { gray: 'People',     black: 'First',        blue: 'HR'          },
  support:        { gray: 'Customer',   black: 'Delight',      blue: 'System'      },
  security:       { gray: 'Zero-Trust', black: 'Security',     blue: 'Ready'       },
  media:          { gray: 'Creative',   black: 'Control',      blue: 'Suite'       },
  legal:          { gray: 'Stay',       black: 'Compliant',    blue: 'Always'      },
  infrastructure: { gray: 'Always',     black: 'Online',       blue: 'Infrastructure' },
}

interface Props {
  categories: Category[]
  onSelect:   (id: number | null) => void
}

/* ── Mini service pill inside the mockup card ────────────── */
function MiniServiceCard({
  icon, name, description, badge,
}: { icon: string; name: string; description: string; badge?: string }) {
  return (
    <div className="zigzag-mini-card">
      <div className="zigzag-mini-icon">{icon}</div>
      <div className="zigzag-mini-info">
        <span className="zigzag-mini-name">{name}</span>
        <span className="zigzag-mini-desc">{description}</span>
      </div>
      {badge && <span className="zigzag-mini-badge">{badge}</span>}
    </div>
  )
}

/* ── One alternating row ─────────────────────────────────── */
function CategoryRow({
  cat, index, onSelect,
}: { cat: Category; index: number; onSelect: (id: number | null) => void }) {
  const isEven   = index % 2 === 0
  const Icon     = CAT_ICON[cat.slug] ?? LayoutGrid
  const hook     = CAT_HOOKS[cat.slug] ?? { gray: 'Enterprise', black: cat.name, blue: 'Suite' }
  const services = MOCK_SERVICES.filter(s => s.category_id === cat.id).slice(0, 6)
  const featured = MOCK_SERVICES.filter(s => s.category_id === cat.id && s.featured).length

  const scrollToServices = () =>
    setTimeout(() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' }), 80)

  /* ── Text side ── */
  const textSide = (
    <div className="zigzag-text">

      {/* Eyebrow */}
      <div className="zigzag-eyebrow">
        <span
          className="zigzag-eyebrow-icon"
          style={{ background: cat.color + '1a', color: cat.color }}
        >
          <Icon size={14} strokeWidth={2.2} />
        </span>
        {cat.name}
      </div>

      {/* Three-tone headline */}
      <h2 className="zigzag-headline">
        <span className="zigzag-hl-gray">{hook.gray} </span>
        <span className="zigzag-hl-black">{hook.black}</span>
        <br />
        <span className="zigzag-hl-blue">{hook.blue}</span>
      </h2>

      {/* Description */}
      <p className="zigzag-desc">{cat.description}</p>

      {/* Checklist — top 4 services */}
      <ul className="zigzag-checklist">
        {services.slice(0, 4).map(s => (
          <li key={s.id} className="zigzag-check-item">
            <CheckCircle2
              size={14}
              strokeWidth={2.5}
              className="zigzag-check-icon"
              style={{ color: cat.color }}
            />
            <span className="zigzag-check-name">{s.name}</span>
            <span className="zigzag-check-sep">—</span>
            <span className="zigzag-check-desc">{s.description}</span>
          </li>
        ))}
      </ul>

      {/* Stat chips */}
      <div className="zigzag-stats-row">
        <div className="zigzag-stat-chip">
          <span className="zigzag-stat-num" style={{ color: cat.color }}>
            {cat.service_count}
          </span>
          <span className="zigzag-stat-lbl">services</span>
        </div>
        <div className="zigzag-stat-chip">
          <span className="zigzag-stat-num" style={{ color: cat.color }}>
            {featured}
          </span>
          <span className="zigzag-stat-lbl">featured</span>
        </div>
        <div className="zigzag-stat-chip">
          <span className="zigzag-stat-num" style={{ color: cat.color }}>24/7</span>
          <span className="zigzag-stat-lbl">available</span>
        </div>
      </div>

      {/* CTA */}
      <button
        className="zigzag-cta"
        style={{ '--zigzag-cta-color': cat.color } as React.CSSProperties}
        onClick={() => { onSelect(cat.id); scrollToServices() }}
      >
        Explore {cat.name} →
      </button>

    </div>
  )

  /* ── Mockup card (visual) side ── */
  const cardSide = (
    <div className="zigzag-mockup-card">

      {/* Card header */}
      <div className="zigzag-card-header">
        <span
          className="zigzag-card-icon-wrap"
          style={{ background: cat.color + '18' }}
        >
          <Icon size={18} strokeWidth={1.8} style={{ color: cat.color }} />
        </span>
        <span className="zigzag-card-title">{cat.name}</span>
        <span className="zigzag-card-count" style={{ color: cat.color }}>
          {cat.service_count} services
        </span>
      </div>

      {/* 2-column mini service grid */}
      <div className="zigzag-mini-grid">
        {services.map(s => (
          <MiniServiceCard
            key={s.id}
            icon={s.icon}
            name={s.name}
            description={s.description}
            badge={s.badge || undefined}
          />
        ))}
      </div>

      {/* Card footer stat */}
      <div className="zigzag-card-footer">
        <span className="zigzag-card-footer-dot" style={{ background: cat.color }} />
        <span>{cat.service_count} tools available · 99.9% uptime SLA</span>
      </div>

    </div>
  )

  return (
    <motion.div
      className={`zigzag-row${isEven ? '' : ' zigzag-row-odd'}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      {isEven ? (
        <>{textSide}{cardSide}</>
      ) : (
        <>{cardSide}{textSide}</>
      )}
    </motion.div>
  )
}

/* ════════════════════════════════════════════════════════ */
export function CategoryZigZag({ categories, onSelect }: Props) {
  return (
    <section className="zigzag-section" id="categories">
      <div className="zigzag-container">

        <motion.div
          className="zigzag-section-header"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="section-label">Categories</div>
          <h2 className="section-title">Browse by Department</h2>
          <p className="section-sub">
            {categories.length} specialized categories — each a complete toolkit for its domain.
          </p>
        </motion.div>

        <div className="zigzag-list">
          {categories.map((cat, i) => (
            <CategoryRow key={cat.id} cat={cat} index={i} onSelect={onSelect} />
          ))}
        </div>

      </div>
    </section>
  )
}
