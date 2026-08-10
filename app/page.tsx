import Navbar from '@/components/navbar'
import Hero from '@/components/hero'
import Services from '@/components/services'
import About from '@/components/about'
import Portfolio from '@/components/portfolio'
import Process from '@/components/process'
import FAQ from '@/components/faq'
import Contact from '@/components/contact'
import Footer from '@/components/footer'
import AnalyticsTracker from '@/components/analytics-tracker'

export default function Home() {
  return (
    <main>
      <AnalyticsTracker />
      <Navbar />
      <Hero />
      <Services />
      <About />
      <Portfolio />
      <Process />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  )
}
