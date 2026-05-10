import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Products from '@/components/Products';
import Brands from '@/components/Brands';
import WhyUs from '@/components/WhyUs';
import Stats from '@/components/Stats';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <Navbar />
      <Hero />
      <About />
      <Products />
      <Brands />
      <WhyUs />
      <Stats />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </main>
  );
}
