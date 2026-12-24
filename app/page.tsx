import Navbar from './components/Navbar'
import Clients from './components/Clients'
import Hero from './components/v2/Hero'
import Results from './components/v2/Results'
import EmailGallery from './components/v2/EmailGallery'
import ServiceList from './components/v2/ServiceList'
import Guarantee from './components/v2/Guarantee'
import AuditOffer from './components/v2/AuditOffer'
import Reviews from './components/v2/Reviews'
import HowItRuns from './components/v2/HowItRuns'
import Compare from './components/v2/Compare'
import { Portfolio, About, HomeFaq, Contact, Footer } from './components/Sections'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Clients />
        <Results />
        <EmailGallery
          title="Emails people actually want to open"
          sub="Sample designs we made for demo brands. Scroll inside any email to read all of it."
        />
        <ServiceList />
        <Guarantee />
        <AuditOffer />
        <Reviews />
        <HowItRuns />
        <Compare />
        <About />
        <Portfolio />
        <HomeFaq />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
