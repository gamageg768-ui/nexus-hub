import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'

const STATEMENTS = [
  {
    text: 'Context Aware.',
    sub:  'Your AI understands every tool, every team, every workflow across your entire organization.',
  },
  {
    text: 'Hyper Fast.',
    sub:  'Sub-second search, instant navigation, and zero-lag switching between 100+ integrated services.',
  },
  {
    text: 'Always On.',
    sub:  'Distributed infrastructure with 99.9% uptime SLA — your command center never sleeps.',
  },
]

export function ScrollShowcase() {
  const ref          = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  })

  /* Logo: starts large, shrinks as user scrolls */
  const logoScale   = useTransform(scrollYProgress, [0, 0.22], [1.5, 0.82])
  const logoOpacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [1, 1, 1, 0])

  /* Statement 1 — visible window [0.18 → 0.48] */
  const s1Opacity = useTransform(scrollYProgress, [0.18, 0.28, 0.40, 0.50], [0, 1, 1, 0])
  const s1Y       = useTransform(scrollYProgress, [0.18, 0.28],             ['28px', '0px'])

  /* Statement 2 — visible window [0.44 → 0.72] */
  const s2Opacity = useTransform(scrollYProgress, [0.44, 0.54, 0.64, 0.74], [0, 1, 1, 0])
  const s2Y       = useTransform(scrollYProgress, [0.44, 0.54],             ['28px', '0px'])

  /* Statement 3 — visible window [0.68 → 0.96] */
  const s3Opacity = useTransform(scrollYProgress, [0.68, 0.78, 0.90, 0.98], [0, 1, 1, 0])
  const s3Y       = useTransform(scrollYProgress, [0.68, 0.78],             ['28px', '0px'])

  /* Vertical progress bars (right-rail) */
  const bar1 = useTransform(scrollYProgress, [0.18, 0.50], ['0%', '100%'])
  const bar2 = useTransform(scrollYProgress, [0.44, 0.74], ['0%', '100%'])
  const bar3 = useTransform(scrollYProgress, [0.68, 0.98], ['0%', '100%'])

  const stmts = [
    { opacity: s1Opacity, y: s1Y, bar: bar1 },
    { opacity: s2Opacity, y: s2Y, bar: bar2 },
    { opacity: s3Opacity, y: s3Y, bar: bar3 },
  ]

  /* ── Reduced motion: flat, no scroll dependency ── */
  if (prefersReduced) {
    return (
      <section className="showcase-section-reduced">
        <div className="section-label">NexusAI</div>
        <div className="showcase-logo-static">✦ NexusAI</div>
        {STATEMENTS.map((s, i) => (
          <div key={i} className="showcase-stmt-static">
            <h2>{s.text}</h2>
            <p>{s.sub}</p>
          </div>
        ))}
      </section>
    )
  }

  return (
    /* 300vh scroll distance ───────────────────── */
    <section ref={ref} className="showcase-section">

      {/* Sticky viewport — pins at top for 300vh of scrolling */}
      <div className="showcase-sticky">

        {/* Ambient radial glow */}
        <div className="showcase-glow" />

        {/* Central logo mark */}
        <motion.div
          className="showcase-logo"
          style={{ scale: logoScale, opacity: logoOpacity }}
        >
          <span className="showcase-logo-mark">✦</span>
          <span className="showcase-logo-text">NexusAI</span>
        </motion.div>

        {/* Statements — all absolutely centred, fade in/out */}
        {STATEMENTS.map((s, i) => (
          <motion.div
            key={i}
            className="showcase-stmt"
            style={{ opacity: stmts[i].opacity, y: stmts[i].y }}
          >
            <h2 className="showcase-stmt-title">{s.text}</h2>
            <p className="showcase-stmt-sub">{s.sub}</p>
          </motion.div>
        ))}

        {/* Right-rail: vertical progress bars */}
        <div className="showcase-progress-rail">
          {stmts.map((st, i) => (
            <div key={i} className="showcase-bar-track">
              <motion.div
                className="showcase-bar-fill"
                style={{ height: st.bar }}
              />
            </div>
          ))}
        </div>

        {/* Bottom label */}
        <div className="showcase-bottom-label">Powered by NexusAI</div>
      </div>
    </section>
  )
}
