import { useState } from "react";
import { LanguageProvider } from "@/lib/LanguageContext";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import HowItWorks from "@/components/HowItWorks";
import WhyInspection from "@/components/WhyInspection";
import WorldMap from "@/components/WorldMap";
import Footer from "@/components/Footer";
import ContactModal from "@/components/ContactModal";

export default function HomePage() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <LanguageProvider>
      <div className="min-h-screen">
        <Navbar onContactClick={() => setContactOpen(true)} />
        <Hero />
        <Services />
        <About />
        <HowItWorks />
        <WhyInspection />
        <WorldMap />
        <Footer onContactClick={() => setContactOpen(true)} />
        <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
      </div>
    </LanguageProvider>
  );
}
