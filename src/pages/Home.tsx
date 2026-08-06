import React from 'react'
import Hero from '../components/Hero'
import ServicesGrid from '../components/ServicesGrid'
import AppShowcase, { AppBottomBanner } from '../components/AppDownload'
import HowItWorks from '../components/HowItWorks'
import WhyChooseUs from '../components/WhyChooseUs'
import StatsBar from '../components/StatsBar'
import Testimonials from '../components/Testimonials'
import PriceComparison from '../components/PriceComparison'
import FAQ from '../components/FAQ'
import PartnerGaragesMap from '../components/PartnerGaragesMap'

export default function Home() {
  return (
    <main>
      <Hero />
      <ServicesGrid />
      {/* app promo as the third section, mascot-led */}
      <AppShowcase />
      <HowItWorks />
      <WhyChooseUs />
      <StatsBar />
      <Testimonials />
      <PriceComparison />
      <FAQ />
      <PartnerGaragesMap />
      {/* app promoted again at the very end, directly above the footer */}
      <AppBottomBanner />
    </main>
  )
}
