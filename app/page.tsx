"use client";

import SplashScreen from "@/components/ui/SplashScreen";
import ScrollProgress from "@/components/ui/ScrollProgress";
import FloatingBranches from "@/components/ui/FloatingBranches";
import HeroSection from "@/components/sections/HeroSection";
import CountdownSection from "@/components/sections/CountdownSection";
import TimelineSection from "@/components/sections/TimelineSection";
import DetailsSection from "@/components/sections/DetailsSection";
import RSVPSection from "@/components/sections/RSVPSection";
import MapSection from "@/components/sections/MapSection";
import FooterSection from "@/components/sections/FooterSection";

export default function Home() {
  return (
    <>
      <SplashScreen />
      <ScrollProgress />
      <FloatingBranches />
      <main className="relative z-20">
        <HeroSection />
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
