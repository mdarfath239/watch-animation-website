import Navigation from './components/Navigation'
import HeroCanvas from './components/HeroCanvas'
import MacroBand from './components/MacroBand'
import CraftsmanshipSection from './components/CraftsmanshipSection'
import GallerySection from './components/GallerySection'
import ReserveSection from './components/ReserveSection'
import Footer from './components/Footer'
import PerspectivesSection from './components/PerspectivesSection'

export default function Home() {
  return (
    <main style={{ backgroundColor: '#060606', minHeight: '100vh' }}>
      <Navigation />
      <HeroCanvas />
      <MacroBand />
      <PerspectivesSection />
      <CraftsmanshipSection />
      <GallerySection />
      <ReserveSection />
      <Footer />
    </main>
  )
}
