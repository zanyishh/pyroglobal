"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/sections/HeroSection";
import BiomassSection from "@/sections/BiomassSection";
import SolidEnergySection from "@/sections/SolidEnergySection";
import AboutSection from "@/sections/AboutSection";
import WhyChooseUsSection from "@/sections/WhyChooseUsSection";
import IndustriesSection from "@/sections/IndustriesSection";
import SupplyCapacitySection from "@/sections/SupplyCapacitySection";
import GallerySection from "@/sections/GallerySection";
import FAQSection from "@/sections/FAQSection";
import { ContactFormProvider } from "@/context/ContactFormContext";
import ContactFormModal from "@/components/ContactFormModal";

export default function Home() {
  return (
    <ContactFormProvider>
      <main className="relative min-h-screen overflow-hidden">
        <Navbar />
        <HeroSection />
        <BiomassSection />
        <SolidEnergySection />
        <AboutSection />
        <WhyChooseUsSection />
        <IndustriesSection />
        <SupplyCapacitySection />
        <GallerySection />
        <FAQSection />
        <Footer />
      </main>
      <ContactFormModal />
    </ContactFormProvider>
  );
}
