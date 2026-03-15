"use client"

import { useState, useEffect } from "react"
import SplashScreen from "@/components/ui/SplashScreen"
import ScrollProgress from "@/components/ui/ScrollProgress"
import FloatingBranches from "@/components/ui/FloatingBranches"
import FlyingButterflies from "@/components/ui/FlyingButterflies"
import HeroSection from "@/components/sections/HeroSection"
import CountdownSection from "@/components/sections/CountdownSection"
import DetailsSection from "@/components/sections/DetailsSection"
import RSVPSection from "@/components/sections/RSVPSection"
import MapSection from "@/components/sections/MapSection"
import FooterSection from "@/components/sections/FooterSection"

export default function Home() {
  const [heroReady, setHeroReady] = useState(false)
  const [pastHero, setPastHero] = useState(false)

  useEffect(() => {
    if (typeof window !== "undefined") {
      history.scrollRestoration = "manual"
      window.scrollTo(0, 0)
    }
  }, [])

  useEffect(() => {
    const onScroll = () =>
      setPastHero(window.scrollY > window.innerHeight * 0.8)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <>
      <SplashScreen onComplete={() => setHeroReady(true)} />
      <ScrollProgress />
      <FloatingBranches />
      {pastHero && <FlyingButterflies />}
      <main className="relative z-20">
        <HeroSection ready={heroReady} />
        <CountdownSection />
        <DetailsSection />
        <RSVPSection />
        <MapSection />
        <FooterSection />
      </main>
    </>
  )
}
