

// src/types/index.ts
import { ReactNode, ComponentType } from 'react'

// ============================================
// LANGUAGE & INTERNATIONALIZATION TYPES
// ============================================

// Definimos Language aquí también para evitar imports circulares
export type Language = 'en' | 'es' | 'tl' | 'zh'

export interface LanguageContextType {
  currentLanguage: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

export interface LanguageOption {
  code: Language
  name: string
  flag: string
  nativeName: string
}

export interface Translation {
  [key: string]: string | Translation
}

export type Translations = {
  [key in Language]: Translation
}

// ============================================
// SERVICE TYPES
// ============================================

export type ServiceCategory = 'cleaning' | 'handyman' | 'assistant' | 'carpet'

export type ServiceColor = 'blue' | 'orange' | 'green' | 'purple' | 'red' | 'yellow'

export interface Service {
  id: string
  title: string
  description: string
  shortDescription?: string
  features: string[]
  price: string
  duration?: string
  image: string
  heroImage?: string
  icon: ComponentType<{ className?: string }>
  category: ServiceCategory
  color: ServiceColor
  emergencyAvailable?: boolean
  link: string
  isPopular?: boolean
  discount?: number
}

export interface ServiceDetail extends Service {
  longDescription: string
  process: ProcessStep[]
  faqs: FAQ[]
  pricing: PricingTier[]
  gallery: string[]
  certifications?: string[]
}

export interface ProcessStep {
  id: string
  step: number
  title: string
  description: string
  icon?: ComponentType<{ className?: string }>
  estimatedTime?: string
}

export interface PricingTier {
  id: string
  name: string
  price: string
  duration: string
  features: string[]
  isPopular?: boolean
  discount?: number
}

// ============================================
// TESTIMONIAL & REVIEW TYPES
// ============================================

export interface Testimonial {
  id: string
  name: string
  location: string
  rating: number
  comment: string
  date: string
  service: string
  serviceCategory: ServiceCategory
  avatar?: string
  verified?: boolean
  featured?: boolean
}

export interface Review extends Testimonial {
  title?: string
  pros?: string[]
  cons?: string[]
  wouldRecommend: boolean
  helpfulCount?: number
}

export type RatingSize = 'sm' | 'md' | 'lg' | 'xl'

// ============================================
// CONTACT & FORM TYPES
// ============================================

export interface ContactForm {
  name: string
  email: string
  phone: string
  service: string
  message: string
  preferredDate: string
  preferredTime: string
  address?: string
  urgency?: 'low' | 'medium' | 'high' | 'emergency'
}

export interface ContactInfo {
  icon: ComponentType<{ className?: string }>
  label: string
  value: string
  href?: string
  type: 'phone' | 'email' | 'address' | 'hours'
}

export interface FormValidation {
  isValid: boolean
  errors: { [key: string]: string }
}

export type FormStatus = 'idle' | 'loading' | 'success' | 'error'

// ============================================
// USER & AUTHENTICATION TYPES
// ============================================

export interface User {
  id: string
  email: string
  name: string
  phone?: string
  address?: Address
  preferredLanguage: Language
  createdAt: Date
  lastLogin?: Date
  isVerified: boolean
  role: 'customer' | 'admin' | 'technician'
}

export interface LoginForm {
  email: string
  password: string
  remember: boolean
}

export interface RegisterForm extends LoginForm {
  name: string
  phone?: string
  confirmPassword: string
  agreeToTerms: boolean
}

export interface AuthContextType {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  login: (credentials: LoginForm) => Promise<void>
  register: (data: RegisterForm) => Promise<void>
  logout: () => void
  updateProfile: (data: Partial<User>) => Promise<void>
}

// ============================================
// ADDRESS & LOCATION TYPES
// ============================================

export interface Address {
  street: string
  city: string
  state: string
  zipCode: string
  country: string
  coordinates?: {
    lat: number
    lng: number
  }
}

export interface ServiceArea {
  id: string
  name: string
  state: string
  zipCodes: string[]
  isActive: boolean
  emergencyAvailable: boolean
}

// ============================================
// BOOKING & APPOINTMENT TYPES
// ============================================

export interface BookingRequest {
  serviceId: string
  customerId: string
  preferredDate: Date
  preferredTime: string
  address: Address
  specialRequests?: string
  estimatedDuration?: number
  urgency: 'normal' | 'urgent' | 'emergency'
}

export interface Appointment extends BookingRequest {
  id: string
  status: 'pending' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled'
  technicianId?: string
  actualStartTime?: Date
  actualEndTime?: Date
  totalCost?: number
  rating?: number
  review?: string
  createdAt: Date
  updatedAt: Date
}

export type AppointmentStatus = Appointment['status']

// ============================================
// NAVIGATION & UI TYPES
// ============================================

export interface NavItem {
  name: string
  href: string
  icon?: ComponentType<{ className?: string }>
  submenu?: NavItem[]
  badge?: string
  isExternal?: boolean
}

export interface BreadcrumbItem {
  label: string
  href?: string
  isActive?: boolean
}

export interface MenuItem extends NavItem {
  description?: string
  featured?: boolean
}

// ============================================
// COMPONENT PROPS TYPES
// ============================================

export interface BaseComponentProps {
  className?: string
  children?: ReactNode
}

export interface ButtonProps extends BaseComponentProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  isLoading?: boolean
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
  onClick?: () => void
}

export interface CardProps extends BaseComponentProps {
  title?: string
  description?: string
  image?: string
  href?: string
  isHoverable?: boolean
}

export interface ModalProps extends BaseComponentProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
}

// ============================================
// STATS & METRICS TYPES
// ============================================

export interface Stat {
  id: string
  label: string
  value: string | number
  icon?: string | ComponentType<{ className?: string }>
  trend?: {
    value: number
    isPositive: boolean
  }
  description?: string
}

export interface BusinessMetrics {
  totalCustomers: number
  servicesCompleted: number
  averageRating: number
  yearsInBusiness: number
  responseTime: string
  satisfactionRate: number
}

// ============================================
// FAQ & SUPPORT TYPES
// ============================================

export interface FAQ {
  id: string
  question: string
  answer: string
  category: string
  isPopular?: boolean
  helpfulCount?: number
  relatedFAQs?: string[]
}

export interface SupportTicket {
  id: string
  customerId: string
  subject: string
  description: string
  status: 'open' | 'in-progress' | 'resolved' | 'closed'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  category: string
  createdAt: Date
  updatedAt: Date
  messages: SupportMessage[]
}

export interface SupportMessage {
  id: string
  ticketId: string
  senderId: string
  senderType: 'customer' | 'support' | 'system'
  message: string
  attachments?: string[]
  createdAt: Date
}

// ============================================
// NOTIFICATION TYPES
// ============================================

export interface Notification {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  title: string
  message: string
  duration?: number
  isRead?: boolean
  createdAt: Date
  actionLabel?: string
  actionUrl?: string
}

export interface Toast extends Omit<Notification, 'isRead' | 'actionUrl'> {
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center'
}

// ============================================
// API & DATA TYPES
// ============================================

export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  message?: string
  error?: string
  timestamp: Date
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
    hasNext: boolean
    hasPrev: boolean
  }
}

export interface ApiError {
  message: string
  status: number
  code?: string
  details?: any
}

// ============================================
// SETTINGS & PREFERENCES TYPES
// ============================================

export interface UserPreferences {
  language: Language
  timezone: string
  notifications: {
    email: boolean
    sms: boolean
    push: boolean
    marketing: boolean
  }
  theme: 'light' | 'dark' | 'auto'
  dateFormat: string
  timeFormat: '12h' | '24h'
}

export interface SiteSettings {
  siteName: string
  tagline: string
  logo: string
  favicon: string
  primaryColor: string
  secondaryColor: string
  contactInfo: ContactInfo[]
  socialLinks: SocialLink[]
  businessHours: BusinessHours[]
  emergencyContact: string
}

export interface SocialLink {
  platform: 'facebook' | 'instagram' | 'twitter' | 'linkedin' | 'youtube' | 'tiktok'
  url: string
  isActive: boolean
}

export interface BusinessHours {
  day: 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday'
  isOpen: boolean
  openTime?: string
  closeTime?: string
  isEmergencyAvailable: boolean
}

// ============================================
// SEARCH & FILTER TYPES
// ============================================

export interface SearchParams {
  query?: string
  category?: ServiceCategory
  location?: string
  priceRange?: {
    min: number
    max: number
  }
  rating?: number
  sortBy?: 'price' | 'rating' | 'popularity' | 'date'
  sortOrder?: 'asc' | 'desc'
  page?: number
  limit?: number
}

export interface FilterOption {
  id: string
  label: string
  value: string | number
  count?: number
  isSelected?: boolean
}

// ============================================
// EXPORT ALL TYPES
// ============================================

export type {
  // Re-export React types that might be useful
  ComponentType,
  ReactNode,
}