// src/components/ReyesCarpetCleaningPage.tsx - Componente principal completo
'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useLanguage } from '@/contexts/LanguageContext'
import {
  HomeIcon,
  SparklesIcon,
  TruckIcon,
  ClockIcon,
  CheckCircleIcon,
  StarIcon,
  PhoneIcon,
  ShieldCheckIcon,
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

const ReyesCarpetCleaningPage: React.FC = () => {
  const { t, locale } = useLanguage()

  const getLocalizedPath = (path: string) => {
    if (locale === 'en') {
      return path === '' ? '/' : path
    }
    return `/${locale}${path}`
  }

  const services = [
    {
      title: locale === 'en' ? 'Wall-to-Wall Carpet Cleaning' : 
             locale === 'es' ? 'Limpieza de Alfombras Pared a Pared' :
             'Wall-to-wall Carpet Cleaning',
      description: locale === 'en' ? 'Deep cleaning for all types of carpets in your home or office' :
                   locale === 'es' ? 'Limpieza profunda para todo tipo de alfombras en tu hogar u oficina' :
                   'Malalim na paglilinis para sa lahat ng uri ng carpet sa inyong tahanan o opisina',
      features: locale === 'en' ? [
        'Deep extraction cleaning',
        'Stain and odor removal', 
        'Fast drying technology',
        'Eco-friendly products',
        'Pre-treatment included'
      ] : locale === 'es' ? [
        'Limpieza por extracción profunda',
        'Eliminación de manchas y olores',
        'Tecnología de secado rápido', 
        'Productos ecológicos',
        'Pre-tratamiento incluido'
      ] : [
        'Malalim na extraction cleaning',
        'Pagtanggal ng mantsa at amoy',
        'Mabilis na tuyo na teknolohiya',
        'Eco-friendly na produkto',
        'Kasama na ang pre-treatment'
      ],
      price: locale === 'en' ? 'Starting at $120' : 
             locale === 'es' ? 'Desde $120' : 
             'Nagsisimula sa $120',
      icon: HomeIcon
    },
    {
      title: locale === 'en' ? 'Sofa & Upholstery Care' :
             locale === 'es' ? 'Cuidado de Sofás y Tapicería' :
             'Pag-aalaga ng Sofa at Upholstery',
      description: locale === 'en' ? 'Professional cleaning for sofas, chairs, and all upholstered furniture' :
                   locale === 'es' ? 'Limpieza profesional para sofás, sillas y todos los muebles tapizados' :
                   'Professional na paglilinis para sa mga sofa, upuan, at lahat ng upholstered furniture',
      features: locale === 'en' ? [
        'Fabric-specific cleaning',
        'Leather conditioning',
        'Scotchgard protection',
        'Color restoration',
        'Pet odor elimination'
      ] : locale === 'es' ? [
        'Limpieza específica por tela',
        'Acondicionamiento de cuero',
        'Protección Scotchgard',
        'Restauración de color',
        'Eliminación de olores de mascotas'
      ] : [
        'Fabric-specific na paglilinis',
        'Leather conditioning',
        'Scotchgard protection',
        'Color restoration',
        'Pagtanggal ng amoy ng mga pet'
      ],
      price: locale === 'en' ? 'Starting at $80' :
             locale === 'es' ? 'Desde $80' :
             'Nagsisimula sa $80',
      icon: SparklesIcon
    },
    {
      title: locale === 'en' ? 'Car Detailing Services' :
             locale === 'es' ? 'Servicios de Detailing Automotriz' :
             'Car Detailing Services',
      description: locale === 'en' ? 'Complete interior and exterior car cleaning and detailing' :
                   locale === 'es' ? 'Limpieza y detailing completo interior y exterior del automóvil' :
                   'Kompleto na interior at exterior car cleaning at detailing',
      features: locale === 'en' ? [
        'Interior deep cleaning',
        'Carpet & seat shampooing',
        'Dashboard conditioning',
        'Window cleaning',
        'Odor elimination'
      ] : locale === 'es' ? [
        'Limpieza profunda interior',
        'Champú de alfombras y asientos',
        'Acondicionamiento de tablero',
        'Limpieza de ventanas',
        'Eliminación de olores'
      ] : [
        'Malalim na interior cleaning',
        'Carpet at seat shampooing',
        'Dashboard conditioning',
        'Window cleaning',
        'Pagtanggal ng amoy'
      ],
      price: locale === 'en' ? 'Starting at $150' :
             locale === 'es' ? 'Desde $150' :
             'Nagsisimula sa $150',
      icon: TruckIcon
    }
  ]

  const whyChooseUs = [
    {
      icon: ShieldCheckIcon,
      title: locale === 'en' ? 'Licensed & Insured' :
             locale === 'es' ? 'Licenciado y Asegurado' :
             'Licensed at Insured',
      description: locale === 'en' ? 'Fully licensed and insured for your peace of mind' :
                   locale === 'es' ? 'Completamente licenciado y asegurado para tu tranquilidad' :
                   'Fully licensed at insured para sa inyong kapayapaan ng isip'
    },
    {
      icon: TruckIcon,
      title: locale === 'en' ? 'Free Pickup & Delivery' :
             locale === 'es' ? 'Recogida y Entrega Gratis' :
             'Libreng Pickup at Delivery',
      description: locale === 'en' ? 'We pick up and deliver your carpets at no extra cost' :
                   locale === 'es' ? 'Recogemos y entregamos tus alfombras sin costo adicional' :
                   'Kinukuha at dinadala namin ang inyong mga carpet nang walang dagdag na bayad'
    },
    {
      icon: ClockIcon,
      title: locale === 'en' ? 'Fast Turnaround' :
             locale === 'es' ? 'Entrega Rápida' :
             'Mabilis na Turnaround',
      description: locale === 'en' ? 'Quick service without compromising on quality' :
                   locale === 'es' ? 'Servicio rápido sin comprometer la calidad' :
                   'Mabilis na serbisyo na hindi nakakasama sa kalidad'
    },
    {
      icon: StarIcon,
      title: locale === 'en' ? 'Satisfaction Guarantee' :
             locale === 'es' ? 'Garantía de Satisfacción' :
             'Garantiya ng Kasiyahan',
      description: locale === 'en' ? '100% satisfaction guarantee on all our services' :
                   locale === 'es' ? '100% garantía de satisfacción en todos nuestros servicios' :
                   '100% garantiya ng kasiyahan sa lahat ng aming mga serbisyo'
    }
  ]

  const testimonials = [
    {
      name: "Sarah Mitchell",
      location: "Manhattan, NY",
      rating: 5,
      comment: locale === 'en' ? "Amazing carpet cleaning! They removed stains I thought were permanent. The pickup and delivery service made it so convenient." :
               locale === 'es' ? "¡Increíble limpieza de alfombras! Removieron manchas que pensé eran permanentes. El servicio de recogida y entrega lo hizo muy conveniente." :
               "Kahanga-hangang carpet cleaning! Natanggal nila ang mga mantsa na akala ko permanent na. Ang pickup at delivery service ay naging napaka-convenient.",
      service: "Wall-to-Wall Carpet",
      date: locale === 'en' ? "2 weeks ago" : locale === 'es' ? "hace 2 semanas" : "2 linggo na nakaraan"
    },
    {
      name: "Carlos Rodriguez",
      location: "Brooklyn, NY",
      rating: 5,
      comment: locale === 'en' ? "Excellent car detailing service! My car interior looks brand new. Very professional and thorough work." :
               locale === 'es' ? "¡Excelente servicio de detailing! El interior de mi carro se ve como nuevo. Trabajo muy profesional y minucioso." :
               "Excellent na car detailing service! Ang interior ng kotse ko mukhang bagong-bago na. Napaka-professional at masusing trabaho.",
      service: "Car Detailing",
      date: locale === 'en' ? "1 month ago" : locale === 'es' ? "hace 1 mes" : "1 buwan na nakaraan"
    },
    {
      name: "Emily Chen",
      location: "Queens, NY",
      rating: 5,
      comment: locale === 'en' ? "My sofa looks amazing after their upholstery cleaning! They removed pet odors completely. Highly recommend!" :
               locale === 'es' ? "¡Mi sofá se ve increíble después de su limpieza de tapicería! Removieron completamente los olores de mascotas. ¡Muy recomendado!" :
               "Ang aming sofa ay mukhang napakaganda pagkatapos ng kanilang upholstery cleaning! Natanggal nila completely ang amoy ng mga pet. Highly recommended!",
      service: "Sofa Cleaning",
      date: locale === 'en' ? "3 weeks ago" : locale === 'es' ? "hace 3 semanas" : "3 linggo na nakaraan"
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-indigo-600 to-purple-700 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-6">
                <HomeIcon className="h-12 w-12 text-yellow-400 mr-4" />
                <span className="text-lg font-medium bg-white bg-opacity-20 px-4 py-2 rounded-full">
                  {locale === 'en' ? 'Specialized Cleaning' :
                   locale === 'es' ? 'Limpieza Especializada' :
                   'Specialized na Paglilinis'}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Reyes Carpet Cleaning
              </h1>
              <p className="text-xl mb-8 text-indigo-100">
                {locale === 'en' ? 'Professional carpet, upholstery, and car detailing services. Expert wall-to-wall cleaning, sofa care, and automotive interior detailing with free pickup and delivery.' :
                 locale === 'es' ? 'Servicios profesionales de alfombras, tapicería y detailing automotriz. Limpieza experta pared a pared, cuidado de sofás y detailing interior automotriz con recogida y entrega gratis.' :
                 'Professional na carpet, upholstery, at car detailing services. Expert wall-to-wall cleaning, sofa care, at automotive interior detailing na may libreng pickup at delivery.'}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href={getLocalizedPath('/contact')}
                  className="bg-yellow-400 text-gray-900 hover:bg-yellow-300 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 text-center"
                >
                  {t('common.get_quote')}
                </Link>
                <Link
                  href="tel:+15551234567"
                  className="border-2 border-white text-white hover:bg-white hover:text-indigo-600 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center"
                >
                  <PhoneIcon className="h-5 w-5 mr-2" />
                  {t('hero.call_now')}
                </Link>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/images/services/reyes-carpet-cleaning-hero.jpg"
                alt="Professional Carpet Cleaning Services"
                width={600}
                height={500}
                className="rounded-lg shadow-2xl"
              />
              <div className="absolute -bottom-4 -right-4 w-full h-full bg-white bg-opacity-20 rounded-lg"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'en' ? 'Our Specialized Services' :
               locale === 'es' ? 'Nuestros Servicios Especializados' :
               'Ang Aming Specialized na mga Serbisyo'}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {locale === 'en' ? 'From wall-to-wall carpets to car interiors, we provide expert cleaning services for all your needs.' :
               locale === 'es' ? 'Desde alfombras pared a pared hasta interiores de automóviles, proporcionamos servicios de limpieza expertos para todas tus necesidades.' :
               'Mula sa wall-to-wall carpets hanggang sa car interiors, nagbibigay kami ng expert cleaning services para sa lahat ng inyong pangangailangan.'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-xl p-8 card-hover shadow-sm hover:shadow-lg"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="bg-indigo-100 w-12 h-12 rounded-lg flex items-center justify-center">
                    <service.icon className="h-6 w-6 text-indigo-600" />
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-indigo-600">{service.price}</div>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <ul className="space-y-3 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-700">
                      <CheckCircleIcon className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href={getLocalizedPath('/contact')}
                  className="inline-block w-full bg-indigo-600 text-white hover:bg-indigo-700 py-3 px-6 rounded-lg font-medium text-center transition-colors"
                >
                  {t('common.book_now')}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'en' ? 'Why Choose Reyes Carpet Cleaning?' :
               locale === 'es' ? '¿Por Qué Elegir Reyes Carpet Cleaning?' :
               'Bakit Piliin ang Reyes Carpet Cleaning?'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, index) => (
              <div key={index} className="text-center">
                <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <item.icon className="h-8 w-8 text-indigo-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'en' ? 'What Our Clients Say' :
               locale === 'es' ? 'Lo Que Dicen Nuestros Clientes' :
               'Ano ang Sinasabi ng Aming mga Kliyente'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-6 card-hover border border-gray-100"
              >
                <div className="mb-4">
                  <FleurDeListRating rating={testimonial.rating} />
                </div>
                <p className="text-gray-700 mb-4 italic">
                  &ldquo;{testimonial.comment}&rdquo;
                </p>
                <div className="border-t pt-4">
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.location}</div>
                  <div className="text-sm text-indigo-600 font-medium mt-1">{testimonial.service}</div>
                  <div className="text-sm text-gray-500">{testimonial.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'en' ? 'Our Simple Process' :
               locale === 'es' ? 'Nuestro Proceso Simple' :
               'Ang Aming Simpleng Proseso'}
            </h2>
            <p className="text-xl text-gray-600">
              {locale === 'en' ? 'Easy steps to get your carpets and upholstery cleaned professionally' :
               locale === 'es' ? 'Pasos fáciles para limpiar profesionalmente tus alfombras y tapicería' :
               'Madaling mga hakbang para malinis professionally ang inyong mga carpet at upholstery'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: 1,
                title: locale === 'en' ? 'Schedule' : locale === 'es' ? 'Programa' : 'Mag-schedule',
                description: locale === 'en' ? 'Call us or book online for a free consultation' :
                           locale === 'es' ? 'Llámanos o reserva en línea para una consulta gratuita' :
                           'Tumawag sa amin o mag-book online para sa libreng consultation'
              },
              {
                step: 2,
                title: locale === 'en' ? 'Pickup' : locale === 'es' ? 'Recogida' : 'Pickup',
                description: locale === 'en' ? 'We pick up your items at no additional cost' :
                           locale === 'es' ? 'Recogemos tus artículos sin costo adicional' :
                           'Kinukuha namin ang inyong mga gamit nang walang dagdag na bayad'
              },
              {
                step: 3,
                title: locale === 'en' ? 'Clean' : locale === 'es' ? 'Limpiar' : 'Linisin',
                description: locale === 'en' ? 'Professional deep cleaning at our facility' :
                           locale === 'es' ? 'Limpieza profunda profesional en nuestras instalaciones' :
                           'Professional deep cleaning sa aming facility'
              },
              {
                step: 4,
                title: locale === 'en' ? 'Deliver' : locale === 'es' ? 'Entregar' : 'I-deliver',
                description: locale === 'en' ? 'We deliver your clean items back to you' :
                           locale === 'es' ? 'Te entregamos tus artículos limpios de vuelta' :
                           'Dine-deliver namin ang inyong malinis na mga gamit'
              }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="bg-indigo-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'en' ? 'Service Areas' :
               locale === 'es' ? 'Áreas de Servicio' :
               'Mga Area ng Serbisyo'}
            </h2>
            <p className="text-xl text-gray-600">
              {locale === 'en' ? 'We proudly serve the following areas with free pickup and delivery' :
               locale === 'es' ? 'Servimos con orgullo las siguientes áreas con recogida y entrega gratuitas' :
               'Nagseserbisyo kami sa mga sumusunod na lugar na may libreng pickup at delivery'}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 text-center">
            {[
              'Manhattan', 'Brooklyn', 'Queens', 'Bronx',
              'Staten Island', 'Nassau County', 'Suffolk County', 'Westchester'
            ].map((area, index) => (
              <div key={index} className="bg-gray-50 rounded-lg py-4 px-6">
                <div className="font-semibold text-gray-900">{area}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-indigo-600 to-purple-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {locale === 'en' ? 'Ready for Professional Cleaning?' :
             locale === 'es' ? '¿Listo para una Limpieza Profesional?' :
             'Handa na ba para sa Professional Cleaning?'}
          </h2>
          <p className="text-xl mb-8 text-indigo-100">
            {locale === 'en' ? 'Get a free quote today and experience the difference professional cleaning makes. Same-day pickup available!' :
             locale === 'es' ? '¡Obtén una cotización gratuita hoy y experimenta la diferencia que hace la limpieza profesional. Recogida el mismo día disponible!' :
             'Kumuha ng libreng quote ngayon at ma-experience ang difference na ginagawa ng professional cleaning. Same-day pickup available!'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={getLocalizedPath('/contact')}
              className="bg-yellow-400 text-gray-900 hover:bg-yellow-300 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105"
            >
              {locale === 'en' ? 'Get Free Quote' :
               locale === 'es' ? 'Obtener Cotización Gratis' :
               'Kumuha ng Libreng Quote'}
            </Link>
            <Link
              href="tel:+15551234567"
              className="border-2 border-white text-white hover:bg-white hover:text-indigo-600 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center"
            >
              <PhoneIcon className="h-5 w-5 mr-2" />
              {locale === 'en' ? 'Call (555) 123-4567' :
               locale === 'es' ? 'Llamar (555) 123-4567' :
               'Tumawag (555) 123-4567'}
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ReyesCarpetCleaningPage