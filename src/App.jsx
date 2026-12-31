import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Meet from './components/Meet.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import Showcase from './components/Showcase.jsx'
import Features from './components/Features.jsx'
import Marquee from './components/Marquee.jsx'
import Faq from './components/Faq.jsx'
import Cta from './components/Cta.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Meet />
        <HowItWorks />
        <Showcase />
        <Features />
        <Marquee />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  )
}
