export interface Category {
  id: number
  name: string
  slug: string
  icon: string
  color: string
  description: string
  order: number
  service_count: number
}

export interface Service {
  id: number
  name: string
  slug: string
  description: string
  url: string
  icon: string
  category_id: number
  category_name: string
  category_color: string
  featured: boolean
  active: boolean
  tags: string[]
  badge: string
}

export interface Stats {
  total_services: number
  total_categories: number
  featured: number
}

export interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}
