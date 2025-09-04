import { getDictionary } from '@/dictionaries'
import { LanguageProvider } from '@/contexts/LanguageContext'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import HomePage from '@/components/HomePage'

export const metadata = {
  title: 'Monarca Home Services - Tu Hogar, Nuestro Compromiso Real',
  description: 'Servicios profesionales de limpieza, reparaciones y asistencia personalizada en Estados Unidos.',
}

export default async function SpanishPage() {
  const dictionary = await getDictionary('es')
  
  return (
    <LanguageProvider dictionary={dictionary} locale="es" showLanguageSelector={true}>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <HomePage />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  )
}