import React from 'react';
import Hero from '../components/Hero';
import AboutSection from '../components/AboutSection';
import ServicesSection from '../components/ServicesSection';
import PricingSection from '../components/PricingSection';
import FAQSection from '../components/FAQSection';
import ContactSection from '../components/ContactSection';
import Marquee from '../components/Marquee';

export default function HomePage({ setIsEnrollOpen }) {
  return (
    <main className="bg-[#000000] text-white overflow-hidden">
      {/* 1. Hero Section */}
      <Hero setIsEnrollOpen={setIsEnrollOpen} />

      {/* 2. About Us Section */}
      <AboutSection setIsEnrollOpen={setIsEnrollOpen} />

      {/* 3. Services Section */}
      <ServicesSection setIsEnrollOpen={setIsEnrollOpen} />

      {/* 4. Pricing Section */}
      <PricingSection setIsEnrollOpen={setIsEnrollOpen} />

      {/* 5. Super FAQ Section */}
      <FAQSection />

      {/* 6. Contact Us Section */}
      <ContactSection />

      {/* Marquee Banner */}
      <Marquee />
    </main>
  );
}
