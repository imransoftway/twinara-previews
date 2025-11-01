import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Rooms from '@/components/Rooms'
import Activities from '@/components/Activities'
import Amenities from '@/components/Amenities'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Rooms />
      <Activities />
      <Amenities />
      <Contact />
      <Footer />
    </main>
  )
}