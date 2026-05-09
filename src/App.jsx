import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import TrustBar from './components/TrustBar/TrustBar'
import Features from './components/Features/Features'
import HowItWorks from './components/HowItWorks/HowItWorks'
import Categories from './components/Categories/Categories'
import Testimonials from './components/Testimonials/Testimonials'
import CTABanner from './components/CTABanner/CTABanner'
import Footer from './components/Footer/Footer'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Features />
        <HowItWorks />
        <Categories />
        <Testimonials />
        <CTABanner />
      </main>
      <Footer />
    </>
  )
}

export default App
