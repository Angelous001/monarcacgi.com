import { getDictionary } from '@/dictionaries'
import { LanguageProvider } from '@/contexts/LanguageContext'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import HomePage from '@/components/HomePage'

export const metadata = {
  title: 'Monarca Home Services - Your Home, Our Royal Commitment',
  description: 'Professional home cleaning, handyman services, maid assistance, and carpet cleaning in the USA. Light or deep cleaning, expert repairs, and personalized assistance.',
}

export default async function MainPage() {
  const dictionary = await getDictionary('en')
  
  return (
    <LanguageProvider dictionary={dictionary} locale="en" showLanguageSelector={true}>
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