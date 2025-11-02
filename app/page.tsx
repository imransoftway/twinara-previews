import Header from '../components/Header';
import Hero from '../components/Hero';
import Accommodations from '../components/Accommodations';
import Activities from '../components/Activities';
import Dining from '../components/Dining';
import Gallery from '../components/Gallery';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Accommodations />
      <Activities />
      <Dining />
      <Gallery />
      <Contact />
      <Footer />
    </main>
  );
}