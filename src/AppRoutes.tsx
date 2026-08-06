import React from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsAndConditions from './pages/TermsAndConditions'
import ServicePage from './pages/ServicePage'
import OurServices from './pages/OurServices'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import SectionTabBar from './components/SectionTabBar'
import LocationPopup from './components/LocationPopup'
import { BookingProvider } from './booking/BookingContext'
import { CityProvider } from './context/CityContext'
import { useLenis } from './animations/useLenis'
import LandingPage from './data/landing/LandingPage'
import BookingSuccess from './data/landing/BookingSuccess'

function ScrollToHash() {
  const location = useLocation()

  React.useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1)
      // wait a frame so the target page/section has rendered
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        })
      })
    } else {
      window.scrollTo({ top: 0 })
    }
  }, [location.pathname, location.hash])

  return null
}

function Shell() {
  useLenis()
  const location = useLocation()
  const isHome = location.pathname === '/'

  return (
    <div className={`min-h-screen bg-white text-brand-ink ${isHome ? 'pb-14 md:pb-0' : ''}`}>
      <ScrollToHash />
      <LocationPopup />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<OurServices />} />
        <Route path="/services/:slug" element={<ServicePage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
        <Route path="/lp/services" element={<LandingPage />} />
        <Route path="/lp/booking-success" element={<BookingSuccess />} />
      </Routes>
      <Footer />
      {/* mobile-only fixed section tabs, home page only */}
      {isHome && <SectionTabBar />}
    </div>
  )
}

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <BookingProvider>
        <CityProvider>
          <Shell />
        </CityProvider>
      </BookingProvider>
    </BrowserRouter>
  )
}
