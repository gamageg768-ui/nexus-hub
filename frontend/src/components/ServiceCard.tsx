import { motion } from 'framer-motion'
import type { Service } from '../types'

interface Props {
  service: Service
  index: number
}

export function ServiceCard({ service, index }: Props) {
  return (
    <motion.a
      href={service.url || '#'}
      target={service.url && service.url !== '#' ? '_blank' : undefined}
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: index * 0.022, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
      style={{ textDecoration: 'none', display: 'block' }}
    >
      <div
        className="service-card"
        style={{ '--cat-color': service.category_color } as React.CSSProperties}
      >
        <div className="service-card-inner">

          {/* Icon */}
          <div className="service-icon-wrap">
            <span>{service.icon}</span>
          </div>

          {/* Info */}
          <div className="service-info">
            <div className="service-name-row">
              <span className="service-name">{service.name}</span>
              {service.badge && (
                <span
                  className="service-badge"
                  style={{ '--badge-color': getBadgeColor(service.badge) } as React.CSSProperties}
                >
                  {service.badge}
                </span>
              )}
            </div>
            <p className="service-desc">{service.description}</p>
          </div>

          {/* Arrow */}
          <div className="service-arrow">→</div>
        </div>
      </div>
    </motion.a>
  )
}

function getBadgeColor(badge: string): string {
  const map: Record<string, string> = {
    New:     '#2563eb',  /* blue-600   */
    Popular: '#ea580c',  /* orange-600 */
    Beta:    '#7c3aed',  /* violet-600 */
    AI:      '#0891b2',  /* cyan-600   */
    Pro:     '#dc2626',  /* red-600    */
  }
  return map[badge] || '#475569'
}
