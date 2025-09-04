// src/app/es/services/reyes-carpet-cleaning/page.tsx - Página en español
import { getDictionary } from '@/dictionaries'
import { LanguageProvider } from '@/contexts/LanguageContext'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ReyesCarpetCleaningPage from '@/components/ReyesCarpetCleaningPage'

export const metadata = {
  title: 'Reyes Carpet Cleaning - Limpieza Profesional de Alfombras y Detailing',
  description: 'Limpieza experta de alfombras pared a pared, cuidado de sofás, tapicería y servicios de detailing automotriz.',
}

export default async function CarpetCleaningSpanishPage() {
  const dictionary = await getDictionary('es')
  
  return (
    <LanguageProvider dictionary={dictionary} locale="es" showLanguageSelector={true}>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <ReyesCarpetCleaningPage />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  )
}