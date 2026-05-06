import Navbar from '../components/layout/Navbar'
import HeroContent from '../components/layout/HeroContent'
import CryptoExplorer from '../components/crypto/CryptoExplorer'
import FeatureShowcase from '../components/layout/Featureshowcase'
import CryptoBasics from '../components/crypto/CryptoBasics'
import CtaSection from '../components/layout/CtaSection'
import Footer from '../components/layout/Footer'

function Home() {
  return (
    <div>
      <Navbar />
      <HeroContent />
      <CryptoExplorer />
      <FeatureShowcase />
      <CryptoBasics />
      <CtaSection />
      
      <Footer />
    </div>
  )
}

export default Home