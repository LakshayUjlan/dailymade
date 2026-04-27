import Navbar from '../components/Navbar.jsx'
import HeroSection from '../components/HeroSection.jsx'
import HowItWorks from '../components/HowItWorks.jsx'
import FeaturesSection from '../components/FeaturesSection.jsx'
import StyleQuiz from '../components/StyleQuiz.jsx'
import Testimonials from '../components/Testimonials.jsx'
import CtaSection from '../components/CtaSection.jsx'
import Footer from '../components/Footer.jsx'

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <HowItWorks />
      <FeaturesSection />
      <StyleQuiz />
      <Testimonials />
      <CtaSection />
      <Footer />
    </>
  )
}
