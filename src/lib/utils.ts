import { type ClassValue, clsx } from 'clsx'

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}

export function formatPhone(phone: string): string {
  const cleaned = phone.replace(/\D/g, '')
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/)
  if (match) {
    return `(${match[1]}) ${match[2]}-${match[3]}`
  }
  return phone
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date)
}

// src/types/index.ts
export interface Service {
  id: string
  title: string
  description: string
  features: string[]
  price: string
  duration?: string
  image: string
  icon: React.ComponentType<{ className?: string }>
  emergencyAvailable?: boolean
}

export interface Testimonial {
  id: string
  name: string
  location: string
  rating: number
  comment: string
  date: string
  service: string
  avatar?: string
}

export interface ContactForm {
  name: string
  email: string
  phone: string
  service: string
  message: string
  preferredDate: string
  preferredTime: string
}

export type Language = 'en' | 'es' | 'tl' | 'zh'

export interface LanguageContextType {
  currentLanguage: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}