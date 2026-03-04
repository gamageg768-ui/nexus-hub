import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useChat } from '../hooks/useApi'

export function AiAssistant() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const { messages, loading, send } = useChat()
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = () => {
    if (!input.trim() || loading) return
    send(input.trim())
    setInput('')
  }

  return (
    <>
      <motion.button
        className="ai-fab"
        onClick={() => setOpen(!open)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={{ rotate: open ? 45 : 0 }}
      >
        {open ? '✕' : '✦'}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="ai-chat-panel"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: 'spring', damping: 20 }}
          >
            <div className="ai-header">
              <span className="ai-dot" />
              <span>NexusAI Assistant</span>
              <span className="ai-model">llama</span>
            </div>
            <div className="ai-messages">
              {messages.length === 0 && (
                <div className="ai-welcome">
                  <p>👋 Hi! I'm NexusAI. Ask me about any of the 100+ services.</p>
                  <div className="ai-suggestions">
                    {['Show analytics tools', 'Find HR services', 'What has AI features?'].map(s => (
                      <button key={s} className="ai-suggestion" onClick={() => { send(s) }}>{s}</button>
                    ))}
                  </div>
                </div>
              )}
              {messages.map((m, i) => (
                <div key={i} className={`ai-msg ai-msg-${m.role}`}>
                  {m.role === 'assistant' && <span className="ai-avatar">✦</span>}
                  <span className="ai-msg-text">{m.content}</span>
                </div>
              ))}
              {loading && (
                <div className="ai-msg ai-msg-assistant">
                  <span className="ai-avatar">✦</span>
                  <span className="ai-typing"><span /><span /><span /></span>
                </div>
              )}
              <div ref={bottomRef} />
            </div>
            <div className="ai-input-row">
              <input
                className="ai-input"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSend()}
                placeholder="Ask about services..."
                disabled={loading}
              />
              <button className="ai-send" onClick={handleSend} disabled={loading || !input.trim()}>↑</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
