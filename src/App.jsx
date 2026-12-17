import Nav from './components/Nav'
import Cursor from './components/Cursor'
import ScrollProgress from './components/ScrollProgress'
import Preloader from './components/Preloader'
import Hero from './components/Hero'
import Manifesto from './components/Manifesto'
import Process from './components/Process'
import Work from './components/Work'
import Services from './components/Services'
import Pricing from './components/Pricing'
import Team from './components/Team'
import Testimonials from './components/Testimonials'
import Faq from './components/Faq'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="relative">
      <Preloader />
      <Cursor />
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <Manifesto />
        <Process />
        <Work />
        <Services />
        <Pricing />
        <Team />
        <Testimonials />
        <Faq />
        <Footer />
      </main>
    </div>
  )
}
