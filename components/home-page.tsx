"use client";

import { Footer, Nav } from "@/components/nav";
import {
  AIFramework,
  GlobalGTM,
  Industries,
  Platform,
} from "@/components/sections-b";
import {
  AudienceRouter,
  Hero,
  LogoBar,
  Services,
} from "@/components/sections-a";
import {
  Company,
  Contact,
  Ecosystem,
  IndustriesMarq,
  Work,
} from "@/components/sections-c";
export function HomePage() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <Nav onCTA={scrollToContact} />
      <main>
        <Hero onCTA={scrollToContact} />
        <LogoBar />
        <AudienceRouter />
        <Services />
        <Platform />
        <AIFramework />
        <Industries />
        <GlobalGTM />
        <Ecosystem />
        <Work />
        <IndustriesMarq />
        <Company />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
