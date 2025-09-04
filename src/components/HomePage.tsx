'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useLanguage } from '@/contexts/LanguageContext'
import {
  SparklesIcon,
  WrenchScrewdriverIcon,
  UserIcon,
  HomeIcon,
  PhoneIcon,
  CheckCircleIcon,
} from '@heroicons/react/24/outline'

const FleurDeListRating: React.FC<{ 
  rating: number 
  size?: 'sm' | 'md' | 'lg'
}> = ({ rating, size = 'md' }) => {
  const sizeClasses = {
    sm: 'text-base',
    md: 'text-lg', 
    lg: 'text-xl'
  }

  return (
    <div className="flex items-center">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={`${sizeClasses[size]} mr-1 ${
            star <= rating ? 'text-yellow-400' : 'text-gray-300'
          }`}
        >
          ⚜️
        </span>
      ))}
    </div>
  )
}

const HomePage: React.FC = () => {
  const { t, locale } = useLanguage()

  // URLs basadas en el idioma actual
  const getLocalizedPath = (path: string) => {
    if (locale === 'en') {
      return path === '' ? '/' : path
    }
    return `/${locale}${path}`
  }

  const services = [
    {
      id: 'reyes-maids',
      title: t('services.reyes_maids.title'),
      description: t('services.reyes_maids.desc'),
      icon: SparklesIcon,
      image: '/images/services/reyes-maids.jpg',
      features: t('services.reyes_maids.features') || [],
      link: getLocalizedPath('/services/reyes-maids')
    },
    {
      id: 'handyman-perez',
      title: t('services.handyman.title'),
      description: t('services.handyman.desc'),
      icon: WrenchScrewdriverIcon,
      image: '/images/services/handyman-perez.png',
      features: t('services.handyman.features') || [],
      link: getLocalizedPath('/services/handyman-perez')
    },
    {
      id: 'maid-assistant',
      title: t('services.maid_assistant.title'),
      description: t('services.maid_assistant.desc'),
      icon: UserIcon,
      image: '/images/services/maid-assistant.png',
      features: t('services.maid_assistant.features') || [],
      link: getLocalizedPath('/services/maid-assistant')
    },
    {
      id: 'reyes-carpet-cleaning',
      title: t('services.reyes_carpet_cleaning.title'),
      description: t('services.reyes_carpet_cleaning.desc'),
      icon: HomeIcon,
      image: '/images/services/reyes-carpet-cleaning.png',
      features: t('services.reyes_carpet_cleaning.features') || [],
      link: getLocalizedPath('/services/reyes-carpet-cleaning')
    },
  ]

  const stats = [
    { number: '500+', label: t('stats.happy_clients') },
    { number: '1000+', label: t('stats.services_completed') },
    { number: '5+', label: t('stats.years_experience') },
    { number: '4.9', label: t('stats.average_rating'), icon: '⚜️' },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative royal-gradient overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        
        <div className="relative max-w-7xl mx-auto container-padding section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-white z-10">
              <div className="flex items-center mb-6">
                <span className="text-4xl mr-3 animate-float">⚜️</span>
                <span className="text-sm font-medium bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
                  Monarca Home Services
                </span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                {t('hero.title')}
              </h1>
              
              <p className="text-xl md:text-2xl mb-8 text-blue-100 leading-relaxed">
                {t('hero.subtitle')}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href={getLocalizedPath('/contact')}
                  className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 text-center shadow-lg"
                >
                  {t('hero.cta')}
                </Link>
                <Link
                  href="tel:+15551234567"
                  className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center"
                >
                  <PhoneIcon className="h-5 w-5 mr-2" />
                  {t('hero.call_now')}
                </Link>
              </div>
            </div>
            
            <div className="relative">
              <div className="relative z-10">
                <Image
                  src="/images/hero-home-cleaning.jpg"
                  alt="Monarca Home Services - Professional Cleaning"
                  width={600}
                  height={500}
                  className="rounded-2xl shadow-2xl"
                  priority
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-full h-full bg-white/20 rounded-2xl backdrop-blur-sm"></div>
            </div>
          </div>
        </div>

        {/* Company Badge */}
        <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2">
          <span className="text-white text-sm font-medium">
            A division of Monarca Corporate Group Inc
          </span>
        </div>

        {/* Wave decoration */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            className="w-full h-20 text-white"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
              fill="currentColor"
            ></path>
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <div className="text-3xl md:text-4xl font-bold text-blue-600">
                    {stat.number}
                  </div>
                  {stat.icon && (
                    <span className="text-2xl ml-2 text-yellow-400">{stat.icon}</span>
                  )}
                </div>
                <div className="text-gray-600 text-sm md:text-base">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center mb-16">
            <div className="flex justify-center items-center mb-4">
              <span className="text-3xl mr-3 animate-float">⚜️</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                {t('services.title')}
              </h2>
            </div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('services.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={service.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden card-hover border border-gray-100"
              >
                <div className="relative h-48 overflow-hidden bg-gray-100">
                  <Image
                    src={service.image}
                    alt={service.title}
                    width={400}
                    height={192}
                    className="w-full h-full object-contain transition-transform duration-300 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <service.icon className="h-8 w-8 text-white" />
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {service.description}
                  </p>
                  
                  <ul className="space-y-2 mb-6">
                    {Array.isArray(service.features) && service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                        <CheckCircleIcon className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <Link
                    href={service.link}
                    className="inline-flex items-center bg-blue-600 text-white hover:bg-blue-700 px-6 py-3 rounded-lg font-medium transition-colors w-full justify-center"
                  >
                    {t('common.read_more')}
                    <svg className="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding royal-gradient">
        <div className="max-w-4xl mx-auto container-padding text-center">
          <span className="text-4xl mb-6 block animate-float">⚜️</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Experience Royal Treatment?
          </h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            Join hundreds of satisfied customers who trust Monarca Home Services for their cleaning and maintenance needs.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={getLocalizedPath('/contact')}
              className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              {t('hero.cta')}
            </Link>
            <Link
              href="tel:+15551234567"
              className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center"
            >
              <PhoneIcon className="h-5 w-5 mr-2" />
              {t('hero.call_now')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage