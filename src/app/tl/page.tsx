import { getDictionary } from '@/dictionaries'
import { LanguageProvider } from '@/contexts/LanguageContext'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import HomePage from '@/components/HomePage'

export const metadata = {
  title: 'Monarca Home Services - Ang Inyong Tahanan, Ang Aming Royal na Pangako',
  description: 'Professional na mga serbisyo sa tahanan sa Estados Unidos.',
}

export default async function FilipinoPage() {
  const dictionary = await getDictionary('tl')
  
  return (
    <LanguageProvider dictionary={dictionary} locale="tl" showLanguageSelector={true}>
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