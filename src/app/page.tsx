"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import QuickServicesSection from "@/components/QuickServicesSection";
import AboutSection from "@/components/AboutSection";
import AgendaSection from "@/components/AgendaSection";
import WhySupportSection from "@/components/WhySupportSection";
import FAQSection from "@/components/FAQSection";
import SocialMediaSection from "@/components/SocialMediaSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900 relative overflow-x-hidden pt-20 sm:pt-24">
      {/* 1. Header Navigation Bar */}
      <Navbar />

      {/* 2. Hero Section */}
      <Hero />

      {/* 3. Quick Services, Online Forms, Articles & Events Grid */}
      <QuickServicesSection />

      {/* 4. Section 2: About Us (Pure white background) */}
      <AboutSection />

      {/* 5. Section 3: Political Agenda & Priorities (Expandable hover cards) */}
      <AgendaSection />

      {/* 6. Section 4: Why Support Us (Bg #f4f2ee, 6 Bento boxes of varied sizes) */}
      <WhySupportSection />

      {/* 7. Section 5: Common Questions / FAQ Accordion */}
      <FAQSection />

      {/* 8. Follow Us On Social Media */}
      <SocialMediaSection />

      {/* 9. Footer: Floating CTA Banner + 4-Column Footer + Newsletter */}
      <Footer />
    </main>
  );
}
