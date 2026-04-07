import Navbar from './components/Navbar'
import HeroSlider from './components/HeroSlider'
import Services from './components/Services'
import About from './components/About'
import TeamSection from './components/TeamSection'
import CTA from './components/CTA'
import Footer from './components/Footer'
import './styles/global.css'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSlider />
        <Services />
        <About />
        <TeamSection />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
