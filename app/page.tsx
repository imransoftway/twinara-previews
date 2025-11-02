import Header from '@/components/header'
import Hero from '@/components/hero'
import Accommodations from '@/components/accommodations'
import Activities from '@/components/activities'
import Dining from '@/components/dining'
import Contact from '@/components/contact'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Accommodations />
      <Activities />
      <Dining />
      <Contact />
      <Footer />
    </main>
  )
}