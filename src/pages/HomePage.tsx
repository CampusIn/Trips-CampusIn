import { Header } from '../components/layout/Header'
import { FaqSection } from '../components/sections/FaqSection'
import { Footer } from '../components/sections/Footer'
import { HeroSection } from '../components/sections/HeroSection'
import { PhotoBoothSection } from '../components/sections/PhotoBoothSection'
import { UpcomingTripsSection } from '../components/sections/UpcomingTripsSection'
import { WhyTravelSection } from '../components/sections/WhyTravelSection'
import { navLinks } from '../data/home'

export function HomePage() {
  return (
    <div className="bg-ink-950 text-paper-100">
      <Header links={navLinks} />
      <main>
        <HeroSection />
        <UpcomingTripsSection />
        <WhyTravelSection />
        <PhotoBoothSection />
        <FaqSection />
        <Footer />
      </main>
    </div>
  )
}
