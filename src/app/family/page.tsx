"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/context/LanguageContext";
import {
  Heart,
  Home,
  Users,
  Sparkles,
  Quote,
  ArrowRight,
  ShieldCheck,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  Award,
  Landmark,
} from "lucide-react";

export default function FamilyPage() {
  const { language } = useLanguage();
  const [activeValueIdx, setActiveValueIdx] = useState(0);

  const familyValues = [
    {
      num: "01",
      icon: Home,
      tagKn: "ಅತಿಥಿ ಧರ್ಮ",
      tagEn: "Hospitality",
      titleKn: "ಅತಿಥಿ ಸತ್ಕಾರ & ಬಾಗಿಲು ಸದಾ ಮುಕ್ತ",
      titleEn: "Unconditional Hospitality & Open Doors",
      previewKn: "ಬಡವರು ಮತ್ತು ಕಷ್ಟದಲ್ಲಿರುವವರಿಗೆ ಸದಾ ತೆರೆದ ಮನೆಯ ಬಾಗಿಲು.",
      previewEn: "Doors forever open to every citizen seeking shelter or support.",
      descKn:
        "ಮನೆಗೆ ಬಂದ ಯಾವುದೇ ಬಡವ ಅಥವಾ ಕಷ್ಟದಲ್ಲಿರುವ ವ್ಯಕ್ತಿ ಬರಿಗೈಯಲ್ಲಿ ಮರಳಬಾರದು ಎಂಬುದು ನಮ್ಮ ಕುಟುಂಬದ ಹಿರಿಯರು ಕಲಿಸಿಕೊಟ್ಟ ಮೊದಲ ಮೌಲ್ಯ.",
      descEn:
        "Generations have lived by the sacred principle that no citizen or traveler leaving our home should depart without shelter, warmth, and respectful assistance.",
      pledgeKn: "ಪ್ರತಿದಿನ ಸಾರ್ವಜನಿಕರಿಗೆ ಮುಕ್ತ ದರ್ಶನ ಹಾಗೂ ನೇರ ನೆರವು",
      pledgeEn: "Daily open-door citizen assistance in Aland",
      gradient: "from-[#9c0019] via-[#e11d48] to-[#ffc329]",
      glow: "rgba(156, 0, 25, 0.09)",
    },
    {
      num: "02",
      icon: Heart,
      tagKn: "ಮಣ್ಣಿನ ನಂಟು",
      tagEn: "Agrarian Pride",
      titleKn: "ರೈತರ ಮತ್ತು ಕಾರ್ಮಿಕರ ಬೆವರಿಗೆ ಗೌರವ",
      titleEn: "Reverence for the Soil and Labor",
      previewKn: "ಅನ್ನದಾತ ರೈತರ ಏಳಿಗೆಯೇ ಕುಟುಂಬದ ಜೀವನ ಸಿದ್ಧಾಂತ.",
      previewEn: "Treating Kalyana Karnataka's farmers with deep reverence.",
      descKn:
        "ಕೃಷಿಯೇ ನಮ್ಮ ನಾಡಿನ ಬೆನ್ನೆಲುಬು. ಅನ್ನ ನೀಡುವ ರೈತನಿಗೆ ಗೌರವ ಮತ್ತು ಕಷ್ಟಕ್ಕೆ ಸ್ಪಂದಿಸುವುದು ನಮ್ಮ ರಕ್ತದಲ್ಲೇ ಹರಿದು ಬಂದಿರುವ ಸಂಸ್ಕಾರ.",
      descEn:
        "Growing up in a household centered around agriculture, treating farmers with the utmost reverence is an indelible family ethos.",
      pledgeKn: "ತೊಗರಿ ಮತ್ತು ಕಬ್ಬು ಬೆಳೆಗಾರರ ಹಿತರಕ್ಷಣೆಗೆ ಮೊದಲ ಆದ್ಯತೆ",
      pledgeEn: "Unwavering solidarity with pulse & sugarcane growers",
      gradient: "from-[#d97706] via-[#f59e0b] to-[#ffc329]",
      glow: "rgba(255, 195, 41, 0.14)",
    },
    {
      num: "03",
      icon: Users,
      tagKn: "ಶಿಕ್ಷಣ ಸೇವೆ",
      tagEn: "Education Aid",
      titleKn: "ಶಿಕ್ಷಣಕ್ಕೆ ಪ್ರೋತ್ಸಾಹ & ಸಮಾಜಮುಖಿ ಸೇವೆ",
      titleEn: "Philanthropy & Rural Education Trusts",
      previewKn: "ಪ್ರತಿಭಾವಂತ ಬಡ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಉಚಿತ ಶುಲ್ಕ ಮತ್ತು ಪುಸ್ತಕ ನೆರವು.",
      previewEn: "Funding rural education, student trusts, and life-saving surgery.",
      descKn:
        "ಬಡ ಕುಟುಂಬಗಳ ಪ್ರತಿಭಾವಂತ ಮಕ್ಕಳಿಗೆ ಉಚಿತ ಪುಸ್ತಕ, ಶುಲ್ಕ ನೆರವು ಮತ್ತು ಶಿಕ್ಷಣಕ್ಕೆ ನೆರವಾಗಲು ಕುಟುಂಬ ವತಿಯಿಂದ ನಿರಂತರ ಸಹಾಯ.",
      descEn:
        "Establishing private philanthropic trusts that sponsor higher education and vocational fees for bright children of marginal farmers.",
      pledgeKn: "ಎಸ್.ಆರ್.ಜಿ ಫೌಂಡೇಶನ್ ಮೂಲಕ ನಿರಂತರ ಶೈಕ್ಷಣಿಕ & ವೈದ್ಯಕೀಯ ನೆರವು",
      pledgeEn: "Continuous scholarships & healthcare via SRG Foundation",
      gradient: "from-[#853108] via-[#c2410c] to-[#ffc329]",
      glow: "rgba(194, 65, 12, 0.1)",
    },
    {
      num: "04",
      icon: ShieldCheck,
      tagKn: "ಸತ್ಯಸಂಧತೆ",
      tagEn: "Word of Honor",
      titleKn: "ಧರ್ಮ, ಸತ್ಯ ಮತ್ತು ಕೊಟ್ಟ ಮಾತಿಗೆ ಬದ್ಧತೆ",
      titleEn: "Integrity, Truth & Kept Promises",
      previewKn: "ಅಧಿಕಾರಕ್ಕಿಂತ ಜನರಿಗೆ ಕೊಟ್ಟ ಮಾತೇ ಶ್ರೇಷ್ಠ ಎಂಬ ದೃಢ ಸಂಕಲ್ಪ.",
      previewEn: "Honoring every promise made to communities over expediency.",
      descKn:
        "ಸಾರ್ವಜನಿಕ ಜೀವನದಲ್ಲಿ ಮಾತು ಕೊಡುವುದು ಸುಲಭ, ಆದರೆ ಅದನ್ನು ಉಳಿಸಿಕೊಳ್ಳುವುದೇ ನಿಜವಾದ ನಾಯಕತ್ವ. ನಮ್ಮ ಕುಟುಂಬ ಸದಾ ಪ್ರಾಮಾಣಿಕತೆಗೆ ಮೊದಲ ಆದ್ಯತೆ ನೀಡಿದೆ.",
      descEn:
        "Upholding word of honor above temporary political expediency—a steadfast family legacy trusted by communities across Kalyana Karnataka.",
      pledgeKn: "ಜಾತಿ-ಮತ ಭೇದವಿಲ್ಲದೆ ಪ್ರತಿಯೊಬ್ಬ ನಾಗರಿಕನಿಗೂ ಸಮಾನ ನ್ಯಾಯ",
      pledgeEn: "Trusted integrity across communities in Aland",
      gradient: "from-[#15803d] via-[#16a34a] to-[#ffc329]",
      glow: "rgba(21, 128, 61, 0.09)",
    },
  ];

  const activeValue = familyValues[activeValueIdx];
  const ActiveIcon = activeValue.icon;

  return (
    <main className="min-h-screen bg-[#fff8f5] text-[#1e1b19] relative overflow-x-hidden">
      <Navbar />

      {/* =====================================================================
          1. BESPOKE EDITORIAL HERO STAGE ON WEBSITE WARM THEME
          ===================================================================== */}
      <section
        className="relative pt-28 sm:pt-34 pb-16 sm:pb-24 overflow-hidden bg-gradient-to-br from-[#fff8f5] via-[#faf0ea] to-[#fff5e8] border-b border-[#e5bdba]/60"
        aria-label="Family Roots and Heritage Hero"
      >
        {/* Subtle Architectural Grid Mesh */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(to right, #9c0019 1px, transparent 1px), linear-gradient(to bottom, #9c0019 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
        {/* Warm Saffron & Crimson Radial Glows */}
        <div
          className="absolute -top-28 -left-28 w-[520px] h-[520px] rounded-full blur-3xl opacity-25 pointer-events-none"
          style={{ background: "radial-gradient(circle, #ffc329 0%, transparent 70%)" }}
        />
        <div
          className="absolute top-1/4 right-0 w-[520px] h-[520px] rounded-full blur-3xl opacity-15 pointer-events-none"
          style={{ background: "radial-gradient(circle, #9c0019 0%, transparent 68%)" }}
        />

        {/* Oversized Translucent HARSHANAND Watermark */}
        <div className="hidden lg:block absolute right-6 top-28 text-[105px] xl:text-[138px] font-black tracking-tighter text-[#9c0019]/[0.04] select-none pointer-events-none leading-none">
          HARSHANAND
        </div>

        <div className="w-[95%] max-w-[1440px] mx-auto relative z-10">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#5c403e]">
              <li>
                <Link
                  href="/"
                  className="hover:text-[#9c0019] inline-flex items-center gap-1.5 transition-colors"
                >
                  <Home className="w-3.5 h-3.5 text-[#9c0019]" />
                  <span>{language === "kn" ? "ಮುಖಪುಟ" : "Home"}</span>
                </Link>
              </li>
              <li>
                <ChevronRight className="w-3.5 h-3.5 text-[#5c403e]/40" />
              </li>
              <li className="text-[#9c0019] font-bold" aria-current="page">
                {language === "kn" ? "ಕುಟುಂಬ & ಪರಂಪರೆ" : "Family & Heritage"}
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* LEFT: Hero Copy + Generational Quote Strip */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#9c0019]/10 border border-[#9c0019]/20">
                <Sparkles className="w-3.5 h-3.5 text-[#9c0019]" />
                <span className="text-[11px] sm:text-xs font-bold tracking-widest uppercase text-[#9c0019]">
                  {language === "kn" ? "ಕುಟುಂಬ & ಪರಂಪರೆ • ಆಳಂದ" : "FAMILY & HERITAGE • ALAND ROOTS"}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl xl:text-6xl font-black tracking-tight leading-[1.12] text-[#1e1b19]">
                {language === "kn" ? (
                  <>
                    ಜನಸೇವೆ ಎಂಬುದು ನಮ್ಮ ರಕ್ತಗತ ಸಂಸ್ಕಾರ:{" "}
                    <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-[#9c0019] via-[#c51628] to-[#d97706]">
                      ಹಿರಿಯರ ಆದರ್ಶವೇ ದಾರಿದೀಪ
                    </span>
                  </>
                ) : (
                  <>
                    Family Roots, Heritage &{" "}
                    <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-[#9c0019] via-[#c51628] to-[#d97706]">
                      Enduring Civic Values
                    </span>
                  </>
                )}
              </h1>

              <p className="text-sm sm:text-base lg:text-[17px] text-[#5c403e] leading-relaxed max-w-2xl">
                {language === "kn"
                  ? "ಹರ್ಷಾ ಎಸ್. ಗುತ್ತೇದಾರ್ ಅವರು ಆಳಂದ ಕ್ಷೇತ್ರದ ಹಿರಿಯ ನಾಯಕ ಹಾಗೂ ಮಾಜಿ ಶಾಸಕರಾದ ಸುಭಾಷ್ ಆರ್. ಗುತ್ತೇದಾರ್ ಅವರ ಪುತ್ರರಾಗಿದ್ದು, ತಂದೆಯ ರಾಜಕೀಯ ನೆರಳು ಹಾಗೂ ಜನಸೇವೆಯ ಸಂಸ್ಕಾರದಲ್ಲಿ ಬೆಳೆದು ಚಿಕ್ಕ ವಯಸ್ಸಿನಿಂದಲೇ ಸಾರ್ವಜನಿಕ ರಂಗದಲ್ಲಿ ಗುರುತಿಸಿಕೊಂಡಿದ್ದಾರೆ. ಜಾತಿ-ಮತ ಭೇದವಿಲ್ಲದೆ ಜನರ ಕಷ್ಟಗಳಿಗೆ ಸ್ಪಂದಿಸುವುದು ಮತ್ತು ಅನ್ನದಾತರ ಏಳಿಗೆಗೆ ಶ್ರಮಿಸುವುದು ನಮ್ಮ ತಾತ-ತಂದೆಯವರಿಂದ ಬಂದ ಜೀವನ ಧರ್ಮವಾಗಿದೆ."
                  : "Harsha S. Guttedar is the son of senior leader and former MLA of Aland constituency, Subhash R. Guttedar. Raised under his father's political guidance and family traditions of public service, he has been deeply active in public life from an early age, upholding the sacred duty to champion farmer welfare and community harmony."}
              </p>

              {/* Warm Editorial Quote Banner */}
              <div className="relative rounded-2xl p-5 sm:p-6 bg-gradient-to-r from-[#ffdad7]/40 via-white to-[#fff8f5] border border-[#e5bdba] border-l-4 border-l-[#9c0019] shadow-xs max-w-2xl">
                <div className="flex items-start gap-3.5">
                  <Quote className="w-5 h-5 text-[#9c0019] shrink-0 mt-0.5" />
                  <p className="text-sm sm:text-base italic font-medium text-[#1e1b19] leading-relaxed">
                    {language === "kn"
                      ? "“ಸಮಾಜ ನಮಗೆ ಕೊಟ್ಟಿದ್ದನ್ನು ಹತ್ತು ಪಟ್ಟು ಪ್ರೀತಿಯೊಂದಿಗೆ ಸಮಾಜಕ್ಕೇ ಮರಳಿಸಬೇಕು.”"
                      : "“What society has bestowed upon us must be returned tenfold with humility, love, and unwavering service.”"}
                  </p>
                </div>
              </div>

              {/* Action Row */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#family-ethos"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#9c0019] hover:bg-[#c51628] text-white font-bold text-xs sm:text-sm shadow-lg shadow-red-900/20 transition-all"
                >
                  <span>{language === "kn" ? "ಕುಟುಂಬದ ಮೌಲ್ಯಗಳನ್ನು ನೋಡಿ" : "Explore Family Ethos"}</span>
                  <ChevronDown className="w-4 h-4 text-[#ffc329]" />
                </a>
                <Link
                  href="/membership"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-[#faf2ee] border border-[#e5bdba] text-[#1e1b19] font-bold text-xs sm:text-sm shadow-xs transition-all"
                >
                  <span>{language === "kn" ? "ನಮ್ಮೊಂದಿಗೆ ಕೈಜೋಡಿಸಿ" : "Join the Movement"}</span>
                  <ArrowRight className="w-4 h-4 text-[#9c0019]" />
                </Link>
              </div>
            </div>

            {/* RIGHT: Layered Floating Cutout Stage */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="relative w-full max-w-[440px]">
                {/* Warm Halo Glow Behind Cutout */}
                <div
                  className="absolute inset-x-8 top-8 bottom-8 rounded-full blur-2xl opacity-75 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 42%, rgba(255,195,41,0.45) 0%, rgba(156,0,25,0.16) 55%, transparent 80%)",
                  }}
                />

                {/* Sculpted Warm Cream-Rose Frame */}
                <div className="relative rounded-[2.2rem] overflow-hidden bg-gradient-to-b from-[#fffaf6] via-[#f9eae3] to-[#f4dcd6] border border-[#e5bdba] shadow-[0_24px_60px_-15px_rgba(156,0,25,0.2)] pt-6 px-4">
                  <div
                    className="absolute inset-0 opacity-20 mix-blend-multiply pointer-events-none bg-cover bg-center"
                    style={{ backgroundImage: "url('/images/hero-monuments-bg.jpg')" }}
                  />

                  <img
                    src="/images/portrait-harshanand-nobg.png"
                    alt={
                      language === "kn"
                        ? "ಶ್ರೀ ಹರ್ಷಾನಂದ ಗುತ್ತೇದಾರ"
                        : "Shri Harshanand Guttedar"
                    }
                    className="relative z-10 w-full h-[390px] sm:h-[440px] object-contain object-bottom mx-auto drop-shadow-[0_14px_26px_rgba(30,27,25,0.22)]"
                  />

                  {/* Bottom Smooth Warm Gradient Fade */}
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#fff8f5] via-[#fff8f5]/90 to-transparent z-20 pointer-events-none" />

                  <div className="relative z-30 pb-6 px-3 flex items-end justify-between gap-3 -mt-6">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-widest text-[#9c0019] block">
                        {language === "kn" ? "ಗುತ್ತೇದಾರ ಪರಂಪರೆ" : "Ancestral Legacy"}
                      </span>
                      <span className="text-sm sm:text-base font-extrabold text-[#1e1b19]">
                        {language === "kn" ? "ಆಳಂದ ಸೇವಾ ಸಂಕಲ್ಪ" : "Generations of Service"}
                      </span>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-white border border-[#e5bdba] text-[11px] font-bold text-[#9c0019] shadow-2xs shrink-0">
                      {language === "kn" ? "ಆಳಂದ" : "Aland"}
                    </span>
                  </div>
                </div>

                {/* Floating Satellite Pill Top-Left */}
                <div className="hidden sm:flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white/95 border border-[#e5bdba] backdrop-blur-xl shadow-lg absolute -top-4 -left-4 z-30">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#9c0019] to-[#c51628] text-[#ffc329] flex items-center justify-center shrink-0">
                    <Landmark className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-[#5c403e] font-bold">
                      {language === "kn" ? "ಮಾರ್ಗದರ್ಶನ" : "Guided By"}
                    </span>
                    <span className="block text-xs font-extrabold text-[#1e1b19]">
                      {language === "kn" ? "ಶ್ರೀ ಸುಭಾಷ್ ಆರ್. ಗುತ್ತೇದಾರ" : "Shri Subhash R. Guttedar"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. INTERACTIVE SPOTLIGHT STAGE + VERTICAL SELECTOR RAIL
          ===================================================================== */}
      <section
        id="family-ethos"
        className="relative py-16 sm:py-24 bg-gradient-to-b from-[#fff8f5] via-[#f9efe8] to-[#faf2ee] overflow-hidden"
        aria-label="Core Family Values Spotlight"
      >
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[420px] rounded-full blur-3xl pointer-events-none transition-all duration-500"
          style={{ background: `radial-gradient(circle, ${activeValue.glow} 0%, transparent 70%)` }}
        />

        <div className="w-[95%] max-w-[1440px] mx-auto relative z-10 space-y-12">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold tracking-widest uppercase text-[#9c0019] block mb-2">
                {language === "kn" ? "ಮೌಲ್ಯಾಧಾರಿತ ಬದುಕು" : "GENERATIONAL ETHOS"}
              </span>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#1e1b19]">
                {language === "kn" ? (
                  <>
                    ಕುಟುಂಬ ಮುನ್ನಡೆಸುತ್ತಿರುವ{" "}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#9c0019] to-[#d97706]">
                      ಮೂಲ ಮೌಲ್ಯಗಳು
                    </span>
                  </>
                ) : (
                  <>
                    Core Values Instilled in{" "}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#9c0019] to-[#d97706]">
                      Our Family
                    </span>
                  </>
                )}
              </h2>
              <div className="h-1 w-20 rounded-full bg-gradient-to-r from-[#9c0019] via-[#c51628] to-[#ffc329] mt-3" />
            </div>
            <p className="text-xs sm:text-sm text-[#5c403e] max-w-md font-medium">
              {language === "kn"
                ? "ಪ್ರತಿಯೊಂದು ಮೌಲ್ಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ ಕುಟುಂಬದ ಆಳಂದ ಸೇವಾ ದೃಷ್ಟಿಕೋನವನ್ನು ಓದಿ."
                : "Select any chapter on the left rail to inspect the principle shaping our public commitment."}
            </p>
          </div>

          {/* 5-Col Interactive Chapter Selector Rail + 7-Col Luminous Stage */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* LEFT: 4 Interactive Rail Chapters */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-3.5">
              {familyValues.map((val, idx) => {
                const Icon = val.icon;
                const isActive = idx === activeValueIdx;

                return (
                  <button
                    key={val.num}
                    type="button"
                    onClick={() => setActiveValueIdx(idx)}
                    className={`group relative w-full text-left rounded-2xl p-4 sm:p-5 transition-all duration-300 flex items-center gap-4 border cursor-pointer ${
                      isActive
                        ? "bg-white border-[#9c0019]/50 shadow-[0_14px_35px_-10px_rgba(156,0,25,0.18)]"
                        : "bg-white/60 hover:bg-white border-[#e9e1dd] hover:border-[#e5bdba]"
                    }`}
                  >
                    {/* Active Vertical Glow Bar */}
                    {isActive && (
                      <span
                        className={`absolute left-0 top-3 bottom-3 w-1 rounded-r-full bg-gradient-to-b ${val.gradient}`}
                      />
                    )}

                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isActive
                          ? `bg-gradient-to-br ${val.gradient} text-white shadow-md`
                          : "bg-[#faf2ee] text-[#9c0019] border border-[#e5bdba]/70 group-hover:bg-[#ffdad7]/60"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span
                          className={`text-[11px] font-black tracking-widest ${
                            isActive ? "text-[#9c0019]" : "text-[#5c403e]/50"
                          }`}
                        >
                          {val.num}
                        </span>
                        <span className="text-[11px] uppercase tracking-wider font-semibold text-[#5c403e]/75">
                          {language === "kn" ? val.tagKn : val.tagEn}
                        </span>
                      </div>
                      <h3
                        className={`text-sm sm:text-base font-extrabold truncate transition-colors ${
                          isActive ? "text-[#1e1b19]" : "text-[#1e1b19]/85 group-hover:text-[#9c0019]"
                        }`}
                      >
                        {language === "kn" ? val.titleKn : val.titleEn}
                      </h3>
                      <p className="text-xs text-[#5c403e] truncate mt-0.5">
                        {language === "kn" ? val.previewKn : val.previewEn}
                      </p>
                    </div>

                    <ChevronRight
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        isActive
                          ? "text-[#9c0019] translate-x-0.5"
                          : "text-[#5c403e]/40 group-hover:text-[#9c0019]"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* RIGHT: Warm Luminous Editorial Spotlight Stage */}
            <div className="lg:col-span-7 relative rounded-3xl overflow-hidden bg-gradient-to-br from-white via-[#fffaf7] to-[#fff1e6] border border-[#e5bdba] p-7 sm:p-10 lg:p-12 flex flex-col justify-between shadow-[0_20px_50px_-15px_rgba(28,25,23,0.1)]">
              {/* Top Gradient Accent Bar */}
              <div
                className={`absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r ${activeValue.gradient}`}
              />

              {/* Giant Watermark Ordinal */}
              <div className="absolute -bottom-6 right-6 text-[130px] sm:text-[170px] font-black leading-none text-[#9c0019]/[0.05] select-none pointer-events-none">
                {activeValue.num}
              </div>

              <div className="relative z-10 space-y-6">
                <div className="flex items-center justify-between gap-4">
                  <div className="inline-flex items-center gap-3">
                    <div
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${activeValue.gradient} flex items-center justify-center text-white shadow-lg`}
                    >
                      <ActiveIcon className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-widest text-[#9c0019] block">
                        {language === "kn"
                          ? `ಮೌಲ್ಯ ${activeValue.num} • ${activeValue.tagKn}`
                          : `PILLAR ${activeValue.num} • ${activeValue.tagEn}`}
                      </span>
                      <span className="text-xs text-[#5c403e] font-medium">
                        {language === "kn" ? "ಗುತ್ತೇದಾರ ಕುಟುಂಬ ಸಂಸ್ಕಾರ" : "Guttedar Family Ethos"}
                      </span>
                    </div>
                  </div>

                  {/* Stepper Controls */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveValueIdx((prev) =>
                          prev === 0 ? familyValues.length - 1 : prev - 1
                        )
                      }
                      aria-label="Previous value"
                      className="w-9 h-9 rounded-full bg-[#faf2ee] hover:bg-[#9c0019] border border-[#e5bdba] flex items-center justify-center text-[#1e1b19] hover:text-white transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveValueIdx((prev) => (prev + 1) % familyValues.length)
                      }
                      aria-label="Next value"
                      className="w-9 h-9 rounded-full bg-[#faf2ee] hover:bg-[#9c0019] border border-[#e5bdba] flex items-center justify-center text-[#1e1b19] hover:text-white transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#1e1b19] leading-tight tracking-tight">
                  {language === "kn" ? activeValue.titleKn : activeValue.titleEn}
                </h3>

                <p className="text-sm sm:text-base lg:text-lg text-[#5c403e] leading-relaxed max-w-2xl">
                  {language === "kn" ? activeValue.descKn : activeValue.descEn}
                </p>
              </div>

              {/* Stage Footer Pledge & Dots */}
              <div className="relative z-10 pt-8 mt-8 border-t border-[#e5bdba]/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-bold text-[#9c0019]">
                  <span
                    className={`w-2.5 h-2.5 rounded-full bg-gradient-to-r ${activeValue.gradient}`}
                  />
                  <span>
                    {language === "kn" ? activeValue.pledgeKn : activeValue.pledgeEn}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  {familyValues.map((v, idx) => (
                    <button
                      key={v.num}
                      type="button"
                      onClick={() => setActiveValueIdx(idx)}
                      aria-label={`Select value ${idx + 1}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === activeValueIdx
                          ? "w-7 bg-[#9c0019]"
                          : "w-2 bg-[#e5bdba] hover:bg-[#9c0019]/50"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. ASYMMETRIC HERITAGE MOSAIC & ACTION SECTION ON WARM THEME
          ===================================================================== */}
      <section
        className="relative py-12 sm:py-18 lg:py-20 bg-[#fff8f5] border-t border-[#e5bdba]/60"
        aria-label="Generational Public Trust Mosaic"
      >
        <div className="w-[95%] max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          {/* LEFT (7 Cols): Aland Community Feature Card */}
          <div className="lg:col-span-7 relative rounded-3xl overflow-hidden min-h-[340px] sm:min-h-[380px] border border-[#e5bdba] group shadow-xl">
            <img
              src="/images/townhall-aland.jpg"
              alt={
                language === "kn"
                  ? "ಆಳಂದ ಸಾರ್ವಜನಿಕ ಸಭೆಯಲ್ಲಿ ನಾಗರಿಕರೊಂದಿಗೆ ಸಂವಾದ"
                  : "Public dialogue with citizens of Aland"
              }
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1e060a]/95 via-[#3d0a12]/65 to-transparent" />

            <div className="relative z-10 h-full p-7 sm:p-10 flex flex-col justify-end space-y-3">
              <span className="inline-flex items-center gap-1.5 w-fit px-3 py-1 rounded-full bg-[#ffc329]/25 border border-[#ffc329]/50 text-[11px] font-bold uppercase tracking-widest text-[#ffc329] backdrop-blur-md">
                {language === "kn" ? "ನಿರಂತರ ಸೇವೆ" : "CONTINUITY OF TRUST"}
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight max-w-xl">
                {language === "kn"
                  ? "ಹಳ್ಳಿ ಹಳ್ಳಿಗೂ ತಲುಪುವ ಜನಸ್ಪಂದನ ಪರಂಪರೆ"
                  : "Carrying Forward a Legacy Built Village by Village"}
              </h3>
              <p className="text-xs sm:text-sm text-[#fff8f5]/85 max-w-xl leading-relaxed">
                {language === "kn"
                  ? "ತಲೆಮಾರುಗಳಿಂದ ಜನರ ಕಷ್ಟ-ಸುಖಗಳಲ್ಲಿ ಭಾಗಿಯಾಗಿ, ಅಭಿವೃದ್ಧಿ ಮತ್ತು ನಂಬಿಕೆಯ ಸೇತುವೆಯನ್ನು ಗಟ್ಟಿಗೊಳಿಸುತ್ತಿರುವ ಪಯಣ."
                  : "From standing beside farmers during droughts to mentoring rural students, public service remains our family's highest calling."}
              </p>
            </div>
          </div>

          {/* RIGHT (5 Cols): Stacked Crimson Highlight + Warm CTA Tile */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Stat / Recognition Crimson-Gold Panel */}
            <div className="rounded-3xl p-7 sm:p-8 bg-gradient-to-br from-[#9c0019] via-[#b81124] to-[#7a0615] border border-[#9c0019] shadow-xl space-y-5 flex-1 text-white">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#ffe8a3]">
                  {language === "kn" ? "ಪ್ರಮುಖ ಹೆಗ್ಗುರುತುಗಳು" : "FAMILY LEGACY IN ACTION"}
                </span>
                <Award className="w-5 h-5 text-[#ffc329]" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-black/20 border border-white/15 p-4 backdrop-blur-xs">
                  <div className="text-2xl sm:text-3xl font-black text-[#ffc329]">3×</div>
                  <div className="text-xs text-white/90 font-semibold mt-1">
                    {language === "kn"
                      ? "ಸತತ ಜಿಲ್ಲಾ ಪಂಚಾಯತ್ ಗೆಲುವು"
                      : "Consecutive ZP Victories"}
                  </div>
                </div>
                <div className="rounded-2xl bg-black/20 border border-white/15 p-4 backdrop-blur-xs">
                  <div className="text-2xl sm:text-3xl font-black text-[#ffc329]">SRG</div>
                  <div className="text-xs text-white/90 font-semibold mt-1">
                    {language === "kn"
                      ? "ಆರೋಗ್ಯ & ಶಿಕ್ಷಣ ಸೇವಾ ಟ್ರಸ್ಟ್"
                      : "Health & Education Aid"}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Warm CTA Tile */}
            <div className="rounded-3xl p-6 sm:p-7 bg-white border border-[#e5bdba] shadow-sm flex items-center justify-between gap-4">
              <div>
                <h4 className="text-base sm:text-lg font-extrabold text-[#1e1b19]">
                  {language === "kn" ? "ಪೂರ್ಣ ಪಯಣವನ್ನು ವೀಕ್ಷಿಸಿ" : "Explore Public Journey"}
                </h4>
                <p className="text-xs text-[#5c403e] mt-0.5">
                  {language === "kn"
                    ? "ಆಳಂದದ ಅಭಿವೃದ್ಧಿ ಮೈಲಿಗಲ್ಲುಗಳು"
                    : "Timeline & public milestones"}
                </p>
              </div>
              <Link
                href="/journey"
                className="px-5 py-2.5 rounded-full bg-[#9c0019] hover:bg-[#c51628] text-white font-bold text-xs sm:text-sm shadow-md transition-all inline-flex items-center gap-2 shrink-0"
              >
                <span>{language === "kn" ? "ಮುಂದೆ" : "Journey"}</span>
                <ArrowRight className="w-4 h-4 text-[#ffc329]" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
