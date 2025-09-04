// src/components/Footer.tsx - CORREGIDO para usar LanguageContext
'use client'

import React from 'react'
import Link from 'next/link'
import { useLanguage } from '@/contexts/LanguageContext' // ← IMPORT CORRECTO
import {
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
  ClockIcon,
} from '@heroicons/react/24/outline'

const Footer: React.FC = () => {
  const { t, locale } = useLanguage() // ← HOOK CORRECTO

  // URLs basadas en el idioma actual
  const getLocalizedPath = (path: string) => {
    if (locale === 'en') {
      return path === '' ? '/' : path
    }
    return `/${locale}${path}`
  }

  const services = [
    { name: 'Reyes Maids', href: getLocalizedPath('/services/reyes-maids') },
    { name: 'Handyman Pérez', href: getLocalizedPath('/services/handyman-perez') },
    { name: 'Maid Assistant', href: getLocalizedPath('/services/maid-assistant') },
    { name: 'Carpet Cleaning', href: getLocalizedPath('/services/carpet-cleaning') },
  ]

  const quickLinks = [
    { name: t('nav.about'), href: getLocalizedPath('/about') },
    { name: t('nav.contact'), href: getLocalizedPath('/contact') },
    { name: t('footer.privacy'), href: getLocalizedPath('/privacy') },
    { name: t('footer.terms'), href: getLocalizedPath('/terms') },
  ]

  const contactInfo = [
    {
      icon: PhoneIcon,
      label: 'Phone',
      value: '+1 (555) 123-4567',
      href: 'tel:+15551234567',
    },
    {
      icon: EnvelopeIcon,
      label: 'Email',
      value: 'info@monarcacgi.com',
      href: 'mailto:info@monarcacgi.com',
    },
    {
      icon: MapPinIcon,
      label: 'Service Area',
      value: 'New York Metro Area',
      href: null,
    },
    {
      icon: ClockIcon,
      label: 'Hours',
      value: 'Mon-Fri: 8AM-6PM',
      href: null,
    },
  ]

  return (
    <footer className="bg-gray-900 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-4">
              <Link href="/" className="text-2xl font-bold text-white">
                ⚜️ Monarca
              </Link>
            </div>
            <p className="text-gray-300 mb-6 text-sm leading-relaxed">
              {t('footer.tagline')}
            </p>
            
            {/* Social Media */}
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987 6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zm5.542 16.435c-.584 1.488-2.3 2.664-3.955 2.664H10.3c-1.655 0-3.371-1.176-3.955-2.664-.205-.522-.311-1.073-.311-1.651V8.216c0-.577.106-1.128.311-1.651C6.929 5.077 8.645 3.9 10.3 3.9h3.304c1.655 0 3.371 1.176 3.955 2.664.205.523.311 1.074.311 1.651v6.568c0 .578-.106 1.129-.311 1.651z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t('footer.contact')}</h3>
            <ul className="space-y-3">
              {contactInfo.map((item, index) => (
                <li key={index} className="flex items-start">
                  <item.icon className="h-5 w-5 text-blue-400 mr-3 mt-0.5 flex-shrink-0" />
                  <div>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-gray-300 hover:text-white transition-colors text-sm"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span className="text-gray-300 text-sm">{item.value}</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t('footer.services_title')}</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.href}
                    className="text-gray-300 hover:text-white transition-colors text-sm"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t('footer.quick_links')}</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              {t('footer.copyright')}
            </p>
            <div className="flex items-center mt-4 md:mt-0">
              <span className="text-yellow-400 text-lg mr-2 animate-float">⚜️</span>
              <span className="text-gray-400 text-sm">
                {t('footer.tagline')}
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer