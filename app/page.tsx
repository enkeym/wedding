"use client";

import { useState } from "react";
import SplashScreen from "@/components/ui/SplashScreen";
import ScrollProgress from "@/components/ui/ScrollProgress";
import FloatingBranches from "@/components/ui/FloatingBranches";
import FlyingButterflies from "@/components/ui/FlyingButterflies";
import HeroSection from "@/components/sections/HeroSection";
import CountdownSection from "@/components/sections/CountdownSection";
import TimelineSection from "@/components/sections/TimelineSection";
import DetailsSection from "@/components/sections/DetailsSection";
import RSVPSection from "@/components/sections/RSVPSection";
import MapSection from "@/components/sections/MapSection";
import FooterSection from "@/components/sections/FooterSection";

export default function Home() {
  const [heroReady, setHeroReady] = useState(false);

  return (
    <>
      <SplashScreen onComplete={() => setHeroReady(true)} />
      <ScrollProgress />
      <FloatingBranches />
      <FlyingButterflies />
      <main className="relative z-20">
        <HeroSection ready={heroReady} />
        <CountdownSection />
        <TimelineSection />
        <DetailsSection />
        <RSVPSection />
        <MapSection />
        <FooterSection />
      </main>
    </>
  );
}
