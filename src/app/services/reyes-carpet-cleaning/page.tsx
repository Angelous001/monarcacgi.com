import { getDictionary } from '@/dictionaries'
import { LanguageProvider } from '@/contexts/LanguageContext'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ReyesCarpetCleaningPage from '@/components/ReyesCarpetCleaningPage'

export const metadata = {
  title: 'Reyes Carpet Cleaning - Professional Carpet, Upholstery & Car Detailing',
  description: 'Expert wall-to-wall carpet cleaning, sofa care, upholstery cleaning, and car detailing services. Free pickup and delivery available.',
}

export default async function CarpetCleaningMainPage() {
  const dictionary = await getDictionary('en')
  
  return (
    <LanguageProvider dictionary={dictionary} locale="en" showLanguageSelector={true}>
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