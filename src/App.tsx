import { Footer } from './components/Footer'
import { Nav } from './components/Nav'
import { useSmoothScroll } from './lib/useSmoothScroll'
import { Booking } from './sections/Booking'
import { Clinic } from './sections/Clinic'
import { Dentist } from './sections/Dentist'
import { Faq } from './sections/Faq'
import { Hero } from './sections/Hero'
import { Planning } from './sections/Planning'
import { Simulator } from './sections/Simulator'
import { Testimonials } from './sections/Testimonials'
import { Treatments } from './sections/Treatments'

export default function App() {
  useSmoothScroll()
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Treatments />
        <Simulator />
        <Planning />
        <Clinic />
        <Dentist />
        <Testimonials />
        <Faq />
        <Booking />
      </main>
      <Footer />
    </>
  )
}
