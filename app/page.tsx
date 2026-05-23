"use client"

import Hero from '@/components/Hero'
import HowItWorks from '@/components/testimonials'
import Footer from '@/components/Footer'
import FloatWA from '@/components/FloatWA'
import NavBar from '@/components/NavBar'
import OrderSection from '@/components/OrderSection'
import AnnouncementBanner from '@/components/announcementBanner'
import { useState } from 'react'




 
export default function Page() {
  const [cartCount, setCartCount] = useState(0)
  return (
    <main className="w-full">
    <div>
      <AnnouncementBanner/>
      <NavBar cartCount={cartCount} />
      <Hero />
      <OrderSection onCartCountChange={setCartCount} />
      <HowItWorks />
      <Footer />
      <FloatWA />
</div>
</main>
  )
}