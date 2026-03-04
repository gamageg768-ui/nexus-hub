import { useState, useCallback } from 'react'
import type { Category, Service, Stats } from '../types'
import { MOCK_CATEGORIES, MOCK_SERVICES, MOCK_STATS } from '../data/mockData'

export function useCategories() {
  return { categories: MOCK_CATEGORIES, loading: false }
}

export function useServices(categoryId?: number | null, search?: string) {
  let results = MOCK_SERVICES
  if (categoryId) results = results.filter(s => s.category_id === categoryId)
  if (search) {
    const q = search.toLowerCase()
    results = results.filter(s =>
      s.name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q)
    )
  }
  return { services: results, loading: false }
}

export function useFeatured() {
  return MOCK_SERVICES.filter(s => s.featured).slice(0, 6)
}

export function useStats(): Stats {
  return MOCK_STATS
}

export function useChat() {
  const [messages, setMessages] = useState<{ role: string; content: string }[]>([])
  const [loading, setLoading] = useState(false)

  const send = useCallback(async (message: string) => {
    const userMsg = { role: 'user', content: message }
    const newHistory = [...messages, userMsg]
    setMessages(newHistory)
    setLoading(true)

    // Simulate a brief thinking delay then return a mock response
    await new Promise(res => setTimeout(res, 800))

    const reply = getMockReply(message, MOCK_SERVICES, MOCK_CATEGORIES)
    setMessages([...newHistory, { role: 'assistant', content: reply }])
    setLoading(false)
  }, [messages])

  return { messages, loading, send }
}

function getMockReply(message: string, services: Service[], categories: Category[]): string {
  const q = message.toLowerCase()

  if (q.includes('analytics') || q.includes('data')) {
    const matches = services.filter(s => s.category_name === 'Analytics').slice(0, 3)
    return `Here are top Analytics services: ${matches.map(s => `**${s.name}** — ${s.description}`).join('; ')}.`
  }
  if (q.includes('hr') || q.includes('hiring') || q.includes('people')) {
    const matches = services.filter(s => s.category_name === 'HR & People').slice(0, 3)
    return `For HR & People: ${matches.map(s => `**${s.name}** — ${s.description}`).join('; ')}.`
  }
  if (q.includes('ai') || q.includes('artificial')) {
    const matches = services.filter(s => s.badge === 'AI').slice(0, 4)
    return `Services with AI features: ${matches.map(s => `**${s.name}**`).join(', ')}. All powered by machine learning to automate and enhance your workflow.`
  }
  if (q.includes('security') || q.includes('secure')) {
    const matches = services.filter(s => s.category_name === 'Security').slice(0, 3)
    return `Security services include: ${matches.map(s => `**${s.name}** — ${s.description}`).join('; ')}.`
  }
  if (q.includes('finance') || q.includes('payment') || q.includes('invoice')) {
    const matches = services.filter(s => s.category_name === 'Finance').slice(0, 3)
    return `Finance tools available: ${matches.map(s => `**${s.name}** — ${s.description}`).join('; ')}.`
  }
  if (q.includes('popular') || q.includes('best') || q.includes('top')) {
    const featured = services.filter(s => s.featured).slice(0, 4)
    return `Most popular services: ${featured.map(s => `**${s.name}**`).join(', ')}. These are highlighted across the platform.`
  }
  if (q.includes('how many') || q.includes('total') || q.includes('count')) {
    return `NexusHub has **${services.length} services** across **${categories.length} categories**. You can browse them all in the grid below or filter by category.`
  }
  if (q.includes('new') || q.includes('latest') || q.includes('recent')) {
    const newServices = services.filter(s => s.badge === 'New')
    return `Newly added services: ${newServices.map(s => `**${s.name}** (${s.category_name})`).join(', ')}.`
  }

  // Generic fallback
  const cats = categories.map(c => c.name).join(', ')
  return `NexusHub covers **${services.length} services** across **${categories.length} categories**: ${cats}. Try asking about a specific category or feature!`
}
