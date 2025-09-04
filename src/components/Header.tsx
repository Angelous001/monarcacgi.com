'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useLanguage } from '@/contexts/LanguageContext'
import { localeNames, type Locale } from '@/lib/i18n'
import { Menu, Transition } from '@headlessui/react'
import {
  Bars3Icon,
  XMarkIcon,
  ChevronDownIcon,
  GlobeAltIcon,
} from '@heroicons/react/24/outline'
import { Fragment } from 'react'

const Header: React.FC = () => {
  const { t, locale, showLanguageSelector, changeLanguage } = useLanguage()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // URLs basadas en el idioma actual
  const getLocalizedPath = (path: string) => {
    if (locale === 'en') {
      return path === '' ? '/' : path
    }
    return `/${locale}${path}`
  }

  const navigation = [
    { name: t('nav.home'), href: getLocalizedPath('') },
    { 
      name: t('nav.services'), 
      href: '#',
      submenu: [
        { name: 'Reyes Maids', href: getLocalizedPath('/services/reyes-maids') },
        { name: 'Handyman Pérez', href: getLocalizedPath('/services/handyman-perez') },
        { name: 'Maid Assistant', href: getLocalizedPath('/services/maid-assistant') },
        { name: 'Reyes Carpet Cleaning', href: getLocalizedPath('/services/reyes-carpet-cleaning') },
      ]
    },
    { name: t('nav.about'), href: getLocalizedPath('/about') },
    { name: t('nav.contact'), href: getLocalizedPath('/contact') },
  ]

  const languages: { code: Locale; name: string; flag: string }[] = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'tl', name: 'Filipino', flag: '🇵🇭' },
  ]

  const currentLocaleData = localeNames[locale]

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center">
              <Image
                src="/images/monarca-logo.png"
                alt="Monarca Corporate Group Inc - Home Services"
                width={180}
                height={60}
                className="h-12 w-auto"
                priority
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:block">
            <div className="flex items-center space-x-8">
              {navigation.map((item) => (
                <div key={item.name} className="relative group">
                  {item.submenu ? (
                    <>
                      <button className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors flex items-center">
                        {item.name}
                        <ChevronDownIcon className="ml-1 h-4 w-4" />
                      </button>
                      <div className="absolute left-0 mt-2 w-56 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                        <div className="py-2">
                          {item.submenu.map((subItem) => (
                            <Link
                              key={subItem.name}
                              href={subItem.href}
                              className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                            >
                              {subItem.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors"
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right side items */}
          <div className="flex items-center space-x-4">
            
            {/* Language Selector */}
            {showLanguageSelector && (
              <Menu as="div" className="relative hidden lg:block">
                <Menu.Button className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors">
                  <GlobeAltIcon className="h-4 w-4" />
                  <span>{currentLocaleData.flag}</span>
                  <span className="hidden xl:block">{currentLocaleData.name}</span>
                  <ChevronDownIcon className="h-4 w-4" />
                </Menu.Button>
                <Transition
                  as={Fragment}
                  enter="transition ease-out duration-100"
                  enterFrom="transform opacity-0 scale-95"
                  enterTo="transform opacity-100 scale-100"
                  leave="transition ease-in duration-75"
                  leaveFrom="transform opacity-100 scale-100"
                  leaveTo="transform opacity-0 scale-95"
                >
                  <Menu.Items className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-lg z-50">
                    <div className="py-2">
                      {languages.map((lang) => (
                        <Menu.Item key={lang.code}>
                          {({ active }) => (
                            <button
                              onClick={() => changeLanguage(lang.code)}
                              className={`block w-full text-left px-4 py-2 text-sm transition-colors ${
                                active ? 'bg-blue-50 text-blue-600' : 'text-gray-700'
                              } ${
                                locale === lang.code ? 'bg-blue-50 text-blue-600 font-medium' : ''
                              }`}
                            >
                              <span className="mr-2">{lang.flag}</span>
                              {lang.name}
                            </button>
                          )}
                        </Menu.Item>
                      ))}
                    </div>
                  </Menu.Items>
                </Transition>
              </Menu>
            )}

            {/* Get Quote Button */}
            <Link
              href={getLocalizedPath('/contact')}
              className="hidden lg:block bg-blue-600 text-white hover:bg-blue-700 px-6 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              {t('common.get_quote')}
            </Link>

            {/* Login Button */}
            <Link
              href={getLocalizedPath('/auth/login')}
              className="hidden lg:block border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              {t('nav.login')}
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden inline-flex items-center justify-center rounded-md p-2 text-gray-700 hover:bg-gray-100 hover:text-blue-600"
            >
              {isMenuOpen ? (
                <XMarkIcon className="block h-6 w-6" />
              ) : (
                <Bars3Icon className="block h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-gray-200">
            <div className="space-y-1 px-2 pb-3 pt-2 bg-white">
              {navigation.map((item) => (
                <div key={item.name}>
                  {item.submenu ? (
                    <>
                      <div className="text-gray-700 block px-3 py-2 text-base font-medium">
                        {item.name}
                      </div>
                      {item.submenu.map((subItem) => (
                        <Link
                          key={subItem.name}
                          href={subItem.href}
                          onClick={() => setIsMenuOpen(false)}
                          className="text-gray-600 hover:text-blue-600 block pl-6 pr-3 py-2 text-sm"
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="text-gray-700 hover:text-blue-600 block px-3 py-2 text-base font-medium"
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
              
              {/* Mobile Language Selector */}
              {showLanguageSelector && (
                <div className="border-t border-gray-200 pt-4">
                  <div className="px-3 py-2 text-sm font-medium text-gray-700">
                    Language
                  </div>
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        changeLanguage(lang.code)
                        setIsMenuOpen(false)
                      }}
                      className={`block w-full text-left px-6 py-2 text-sm ${
                        locale === lang.code ? 'text-blue-600 font-medium' : 'text-gray-600'
                      }`}
                    >
                      <span className="mr-2">{lang.flag}</span>
                      {lang.name}
                    </button>
                  ))}
                </div>
              )}

              {/* Mobile Action Buttons */}
              <div className="border-t border-gray-200 pt-4 space-y-2 px-3">
                <Link
                  href={getLocalizedPath('/contact')}
                  onClick={() => setIsMenuOpen(false)}
                  className="block w-full text-center bg-blue-600 text-white px-4 py-3 rounded-lg text-sm font-medium"
                >
                  {t('common.get_quote')}
                </Link>
                <Link
                  href={getLocalizedPath('/auth/login')}
                  onClick={() => setIsMenuOpen(false)}
                  className="block w-full text-center border border-blue-600 text-blue-600 px-4 py-3 rounded-lg text-sm font-medium"
                >
                  {t('nav.login')}
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

export default Header