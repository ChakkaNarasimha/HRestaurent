import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Menu from '@/components/Menu'
import Features from '@/components/Features'
import Gallery from '@/components/Gallery'
import Reviews from '@/components/Reviews'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import FloatingActionButtons from '@/components/FloatingActionButtons'

export default function Home() {
  return (
    <main className="w-full">
      <Navbar />
      <Hero />
      <About />
      <Menu />
      <Features />
      <Gallery />
      <Reviews />
      <Contact />
      <Footer />
      <FloatingActionButtons />
    </main>
  )
}
