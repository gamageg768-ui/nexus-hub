import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export function CookieBanner() {
  const [visible, setVisible] = useState(
    !localStorage.getItem('nexus-cookies-ok')
  )

  const accept = () => {
    localStorage.setItem('nexus-cookies-ok', '1')
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="cookie-banner"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ delay: 2.2, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="cookie-text">
            We use cookies to enhance your experience.{' '}
            <a href="#">Learn more</a>
          </span>
          <div className="cookie-actions">
            <button className="cookie-decline" onClick={() => setVisible(false)}>
              Decline
            </button>
            <button className="cookie-accept" onClick={accept}>
              Accept all
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
