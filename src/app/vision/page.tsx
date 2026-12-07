"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeroBanner from "@/components/common/PageHeroBanner";
import { useLanguage } from "@/context/LanguageContext";
import {
  Sprout,
  Droplets,
  Briefcase,
  GraduationCap,
  ArrowRight,
  Target,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

export default function VisionPage() {
  const { language } = useLanguage();

  const horizonMetrics = [
    {
      value: "50+",
      labelKn: "ರಫ್ತು ಶ್ರೇಣಿಯ ಎಫ್‌ಪಿಒಗಳು",
      labelEn: "Export-Grade FPOs",
      accent: "from-[#9c0019] to-[#e11d48]",
    },
    {
      value: "100",
      labelKn: "ಕೆರೆಗಳ ಪುನಶ್ಚೇತನ ಗುರಿ",
      labelEn: "Rejuvenated Lakes",
      accent: "from-[#d97706] to-[#ffc329]",
    },
    {
      value: "25,000",
      labelKn: "ಸ್ಥಳೀಯ ಉದ್ಯೋಗ ಸೃಷ್ಟಿ",
      labelEn: "Local Youth Jobs",
      accent: "from-[#15803d] to-[#22c55e]",
    },
    {
      value: "100%",
      labelKn: "ಗ್ರಾಮಗಳಿಗೆ ಸಂಚಾರಿ ಆರೋಗ್ಯ",
      labelEn: "Village Health Reach",
      accent: "from-[#853108] to-[#ea580c]",
    },
  ];

  const flagshipVision = {
    number: "01",
    icon: Sprout,
    image: "/images/gi-dal-export.jpg",
    badgeKn: "ಕೃಷಿ ರಫ್ತು ಕ್ರಾಂತಿ",
    badgeEn: "Agro-Export Capital",
    titleKn: "ಭಾರತದ ಪ್ರಮುಖ ತೊಗರಿ ರಫ್ತು ರಾಜಧಾನಿಯಾಗಿ ಆಳಂದ",
    titleEn: "India's Premier GI Pulse Export Capital",
    descKn:
      "ಆಳಂದದ ಜಿಐ ಮಾನ್ಯತೆಯುಳ್ಳ ತೊಗರಿ ಬೆಳೆಗೆ ಅಂತಾರಾಷ್ಟ್ರೀಯ ಮಾರುಕಟ್ಟೆ ಸಂಪರ್ಕ, ಆಳಂದದಲ್ಲಿ ಹೈಟೆಕ್ ಸಂಸ್ಕರಣಾ ಟರ್ಮಿನಲ್ ಮತ್ತು ದಲ್ಲಾಳಿ ಮುಕ್ತ ನೇರ ಬೆಂಬಲ ಬೆಲೆ ಖಾತ್ರಿ.",
    descEn:
      "Elevating Aland's GI-tagged red gram to global markets with direct port logistics, solar cold-chain hubs in Aland, and guaranteed premium pricing for smallholders.",
    targetsKn: [
      "50+ ರಫ್ತು ಶ್ರೇಣಿಯ ಎಫ್‌ಪಿಒಗಳು",
      "10,000 MT ಸೋಲಾರ್ ಶೀತಲ ಗೋದಾಮು",
      "ಶೇ.40 ಅಧಿಕ ಬೆಳೆ ಆದಾಯ",
    ],
    targetsEn: [
      "50+ Export-grade FPOs",
      "10,000 MT Solar Cold Storage",
      "40% Higher Net Farm Income",
    ],
  };

  const posterPillars = [
    {
      number: "02",
      icon: Droplets,
      image: "/images/tur-dal-farms.jpg",
      badgeKn: "ಶಾಶ್ವತ ಜಲ ಭದ್ರತೆ",
      badgeEn: "Water & Irrigation",
      titleKn: "ಪ್ರತಿ ಹೊಲಕ್ಕೂ ನೀರು & 100 ಕೆರೆಗಳ ಪುನಶ್ಚೇತನ",
      titleEn: "Guaranteed Water Security & 100 Lake Rejuvenation",
      descKn:
        "ಬೆಣ್ಣೆತೊರಾ ಮತ್ತು ಅಮರ್ಜಾ ಕಾಲುವೆಗಳ ಹೂಳೆತ್ತುವಿಕೆ, ಆಳಂದದ 100 ಪುರಾತನ ಕೆರೆಗಳ ಪುನರುಜ್ಜೀವನ ಮತ್ತು ಕಡಿಮೆ ನೀರಿನಲ್ಲಿ ಹೆಚ್ಚು ಇಳುವರಿ ನೀಡುವ ಸೋಲಾರ್ ಹನಿ ನೀರಾವರಿ ಕ್ರಾಂತಿ.",
      descEn:
        "Desilting tail-end canal distributaries, rejuvenating 100 historic stepwells and irrigation tanks, and deploying solar micro-drip networks across drought-prone villages.",
      targetsKn: [
        "100 ಪುನಶ್ಚೇತನಗೊಂಡ ಕೆರೆಗಳು",
        "25,000 ಹೆಕ್ಟೇರ್ ಹನಿ ನೀರಾವರಿ",
        "ಅಂತರ್ಜಲ ಮಟ್ಟದಲ್ಲಿ 3 ಮೀಟರ್ ಏರಿಕೆ",
      ],
      targetsEn: [
        "100 Rejuvenated Lakes",
        "25,000 Hectares Drip Irrigated",
        "3-Meter Groundwater Table Rise",
      ],
      topGradient: "from-[#15803d] via-[#16a34a] to-[#22c55e]",
      badgeClass: "bg-emerald-100 text-emerald-900 border-emerald-200",
    },
    {
      number: "03",
      icon: Briefcase,
      image: "/images/processing-hub.jpg",
      badgeKn: "ಯುವ ಉದ್ಯೋಗ",
      badgeEn: "Local Jobs & Industry",
      titleKn: "25,000 ಸ್ಥಳೀಯ ಉದ್ಯೋಗ ಸೃಷ್ಟಿ & ಕೌಶಲ್ಯ ಪಾರ್ಕ್",
      titleEn: "25,000 Local Jobs & Agro-Industrial Parks",
      descKn:
        "ಆಳಂದದ ಯುವಕರು ಬೆಂಗಳೂರು ಅಥವಾ ಮುಂಬೈಗೆ ವಲಸೆ ಹೋಗುವುದನ್ನು ತಡೆಗಟ್ಟಿ, ಸ್ಥಳೀಯವಾಗಿಯೇ ಉದ್ಯೋಗ ಸೃಷ್ಟಿಸುವ ಆಹಾರ ಸಂಸ್ಕರಣಾ ಪಾರ್ಕ್‌ಗಳು ಮತ್ತು ಐಟಿ ಕೌಶಲ್ಯ ಕೇಂದ್ರಗಳ ಸ್ಥಾಪನೆ.",
      descEn:
        "Halting youth distress migration by anchoring agro-processing clusters, technical vocational academies, and modern business incubators in Aland.",
      targetsKn: [
        "25,000 ಹೊಸ ಉದ್ಯೋಗಗಳು",
        "5 ಬೃಹತ್ ಕೌಶಲ್ಯ ಕೇಂದ್ರಗಳು",
        "ಯುವ ನವೋದ್ಯಮಗಳಿಗೆ ಆರ್ಥಿಕ ನೆರವು",
      ],
      targetsEn: [
        "25,000 Local Jobs",
        "5 Mega Skill Academies",
        "Micro-grants for Rural Startups",
      ],
      topGradient: "from-[#d97706] via-[#f59e0b] to-[#ffc329]",
      badgeClass: "bg-[#ffc329]/25 text-[#795900] border-amber-300",
    },
    {
      number: "04",
      icon: GraduationCap,
      image: "/images/taluk-library.jpg",
      badgeKn: "ಶಿಕ್ಷಣ & ಆರೋಗ್ಯ",
      badgeEn: "Smart Education & Health",
      titleKn: "ಮಾದರಿ ಡಿಜಿಟಲ್ ಶಾಲೆಗಳು & ಸಂಚಾರಿ ಆಸ್ಪತ್ರೆ ಜಾಲ",
      titleEn: "Smart School Modernization & Village Health Vans",
      descKn:
        "ಪ್ರತಿ ಗ್ರಾಮ ಪಂಚಾಯಿತಿಯಲ್ಲಿ ಸುಸಜ್ಜಿತ ಡಿಜಿಟಲ್ ಗ್ರಂಥಾಲಯ, ಸರ್ಕಾರಿ ಶಾಲೆಗಳ ಉನ್ನತೀಕರಣ ಮತ್ತು ದೂರದ ಹಳ್ಳಿಗಳ ಬಾಗಿಲಲ್ಲೇ ಉಚಿತ ತಪಾಸಣೆ ಒದಗಿಸುವ 24/7 ಮೊಬೈಲ್ ಹೆಲ್ತ್ ಕ್ಲಿನಿಕ್ ಜಾಲ.",
      descEn:
        "Equipping rural schools with modern science and computer labs while deploying doctor-staffed diagnostic vans ensuring no mother or elder lacks timely medical care.",
      targetsKn: [
        "ಪ್ರತಿ ಪಂಚಾಯಿತಿಗೆ ಡಿಜಿಟಲ್ ಲೈಬ್ರರಿ",
        "ಉಚಿತ ಸ್ಪರ್ಧಾತ್ಮಕ ಪರೀಕ್ಷಾ ತರಬೇತಿ",
        "100% ಗ್ರಾಮಗಳಿಗೆ ಸಂಚಾರಿ ಆಸ್ಪತ್ರೆ",
      ],
      targetsEn: [
        "Digital Library in Every Panchayat",
        "Free Civil Service Coaching",
        "100% Village Mobile Health Reach",
      ],
      topGradient: "from-[#9c0019] via-[#c51628] to-[#e11d48]",
      badgeClass: "bg-[#ffdad7]/75 text-[#9c0019] border-[#e5bdba]",
    },
  ];

  const FlagshipIcon = flagshipVision.icon;

  return (
    <main className="min-h-screen bg-[#fff8f5] text-[#1e1b19] relative overflow-x-hidden">
      <Navbar />

      <PageHeroBanner
        badgeKn="ದೂರದೃಷ್ಟಿ 2030"
        badgeEn="VISION 2030 FOR ALAND"
        titleKn={
          <>
            ಆಳಂದದ ಸಮಗ್ರ ಪ್ರಗತಿಗಾಗಿ{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-red-400">
              ದೂರದೃಷ್ಟಿ 2030
            </span>
          </>
        }
        titleEn={
          <>
            Strategic Blueprint for{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-red-400">
              Aland Vision 2030
            </span>
          </>
        }
        subtitleKn="ರೈತರ ಆರ್ಥಿಕ ಸ್ವಾವಲಂಬನೆ, ಶಾಶ್ವತ ನೀರಾವರಿ, ಯುವಕರ ಉದ್ಯೋಗ ಮತ್ತು ಪಾರದರ್ಶಕ ಆಡಳಿತದೊಂದಿಗೆ ಆಳಂದವನ್ನು ಕರ್ನಾಟಕದ ಮಾದರಿ ಕ್ಷೇತ್ರವಾಗಿಸುವ ಮಹಾಸಂಕಲ್ಪ."
        subtitleEn="A transformative developmental blueprint led by Shri Harshanand Guttedar to empower farmers, secure water, and generate youth prosperity across Aland."
        breadcrumbLabelKn="ದೂರದೃಷ್ಟಿ"
        breadcrumbLabelEn="Vision"
        icon={Target}
      />

      {/* =====================================================================
          VISION 2030 UNIQUE 1 + 3 ARCHITECTURAL BLUEPRINT MOSAIC
          ===================================================================== */}
      <section
        className="relative py-12 sm:py-16 lg:py-22 bg-gradient-to-b from-[#fff8f5] via-[#faf0ea] to-[#fff8f5] overflow-hidden"
        aria-label="Vision 2030 Strategic Pillars"
      >
        {/* Subtle Architectural Blueprint Grid */}
        <div
          className="absolute inset-0 opacity-[0.035] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(to right, #9c0019 1px, transparent 1px), linear-gradient(to bottom, #9c0019 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
        <div className="absolute -top-24 right-0 w-96 h-96 rounded-full bg-[#ffc329]/15 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-[#9c0019]/10 blur-3xl pointer-events-none" />

        <div className="w-[95%] max-w-[1440px] mx-auto relative z-10 space-y-12 sm:space-y-16">
          {/* Header + Quantitative KPI Strip */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-6 space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#9c0019]/10 border border-[#9c0019]/20 text-[11px] font-bold tracking-widest text-[#9c0019] uppercase">
                <Sparkles className="w-3 h-3 text-[#c51628]" />
                <span>{language === "kn" ? "ಮುಂದಿನ ದಶಕದ ಕಾರ್ಯಯೋಜನೆ" : "THE DECADE OF TRANSFORMATION"}</span>
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1e1b19] tracking-tight leading-tight">
                {language === "kn" ? (
                  <>
                    ಕೇವಲ ಭರವಸೆಗಳಲ್ಲ;{" "}
                    <span className="text-[#9c0019]">ಅಳತೆ ಮಾಡಬಹುದಾದ ನೈಜ ಅಭಿವೃದ್ಧಿ</span>
                  </>
                ) : (
                  <>
                    Beyond Words:{" "}
                    <span className="text-[#9c0019]">Measurable, Accountable Progress</span>
                  </>
                )}
              </h2>
              <div className="h-1 w-20 rounded-full bg-gradient-to-r from-[#9c0019] via-[#c51628] to-[#ffc329]" />
            </div>

            <p className="lg:col-span-6 text-[#5c403e] text-sm sm:text-base leading-relaxed">
              {language === "kn"
                ? "ಆಳಂದದ ಪ್ರತಿಯೊಬ್ಬ ನಾಗರಿಕನ ಅಗತ್ಯತೆಗಳನ್ನು ಪರಿಗಣಿಸಿ ರೂಪಿಸಲಾದ ವೈಜ್ಞಾನಿಕ ಅಭಿವೃದ್ಧಿ ನೀಲನಕ್ಷೆ. ಕೃಷಿ, ನೀರು, ಉದ್ಯೋಗ ಮತ್ತು ಆರೋಗ್ಯವೇ ನಮ್ಮ ಪ್ರಮುಖ ಧ್ಯೇಯ."
                : "A scientifically structured roadmap addressing the fundamental challenges of Aland, transforming potential into measurable prosperity for every family."}
            </p>
          </div>

          {/* 4 Horizon Quantitative KPI Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {horizonMetrics.map((m, idx) => (
              <div
                key={idx}
                className="relative overflow-hidden rounded-2xl bg-white border border-[#e5bdba]/70 p-4 sm:p-5 shadow-xs"
              >
                <div className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${m.accent}`} />
                <div className="text-2xl sm:text-3xl font-black text-[#1e1b19] tracking-tight">
                  {m.value}
                </div>
                <div className="text-[11px] sm:text-xs font-bold text-[#5c403e] mt-1">
                  {language === "kn" ? m.labelKn : m.labelEn}
                </div>
              </div>
            ))}
          </div>

          {/* 1. FLAGSHIP PANORAMA FEATURE (VISION 01 SPLIT SHOWCASE) */}
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#24060b] via-[#4a0913] to-[#1e1b19] text-white shadow-2xl border border-[#ffc329]/30 grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Photo Window */}
            <div className="lg:col-span-5 relative min-h-[260px] sm:min-h-[340px] overflow-hidden">
              <img
                src={flagshipVision.image}
                alt={language === "kn" ? flagshipVision.titleKn : flagshipVision.titleEn}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#24060b] via-[#24060b]/35 to-transparent" />

              {/* Floating Pillar Badge */}
              <div className="relative z-10 p-6 flex items-center justify-between">
                <span className="px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-[#ffc329]/40 text-xs font-extrabold text-[#ffc329] tracking-wider uppercase">
                  {language === "kn"
                    ? `ದೂರದೃಷ್ಟಿ ${flagshipVision.number}`
                    : `FLAGSHIP VISION ${flagshipVision.number}`}
                </span>
              </div>
            </div>

            {/* Right Blueprint Copy & Metrics */}
            <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#ffc329] text-[#1e1b19] flex items-center justify-center shadow-lg shrink-0">
                    <FlagshipIcon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#ffe8a3]">
                    {language === "kn" ? flagshipVision.badgeKn : flagshipVision.badgeEn}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white leading-tight tracking-tight">
                  {language === "kn" ? flagshipVision.titleKn : flagshipVision.titleEn}
                </h3>

                <p className="text-sm sm:text-base text-[#fff8f5]/85 leading-relaxed max-w-2xl">
                  {language === "kn" ? flagshipVision.descKn : flagshipVision.descEn}
                </p>
              </div>

              <div className="pt-4 border-t border-white/15 flex flex-wrap gap-2.5">
                {(language === "kn" ? flagshipVision.targetsKn : flagshipVision.targetsEn).map(
                  (t, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-bold text-[#ffe8a3] backdrop-blur-sm"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#ffc329] shrink-0" />
                      <span>{t}</span>
                    </span>
                  )
                )}
              </div>
            </div>
          </div>

          {/* 2. THREE VISUAL VERTICAL POSTER PILLARS (02, 03, 04) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-7 items-stretch">
            {posterPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.number}
                  className="group relative rounded-3xl overflow-hidden bg-white border border-[#e5bdba]/80 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                >
                  {/* Top Visual Media Header */}
                  <div className="relative h-52 w-full overflow-hidden">
                    <img
                      src={pillar.image}
                      alt={language === "kn" ? pillar.titleKn : pillar.titleEn}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1e060a]/90 via-[#1e060a]/30 to-transparent" />

                    {/* Top Gradient Trim */}
                    <div
                      className={`absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r ${pillar.topGradient}`}
                    />

                    {/* Overlaid Pillar Index & Floating Icon */}
                    <div className="absolute bottom-4 inset-x-5 flex items-end justify-between gap-3">
                      <span className="text-4xl font-black text-white/90 tracking-tighter leading-none">
                        {pillar.number}
                      </span>
                      <div className="w-11 h-11 rounded-2xl bg-white/95 text-[#9c0019] flex items-center justify-center shadow-lg">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                  </div>

                  {/* Middle Copy */}
                  <div className="p-6 sm:p-7 flex-1 space-y-3">
                    <span
                      className={`inline-block px-3 py-1 rounded-full border text-[11px] font-bold uppercase tracking-wider ${pillar.badgeClass}`}
                    >
                      {language === "kn" ? pillar.badgeKn : pillar.badgeEn}
                    </span>

                    <h3 className="text-xl sm:text-[22px] font-extrabold text-[#1e1b19] tracking-tight leading-snug group-hover:text-[#9c0019] transition-colors">
                      {language === "kn" ? pillar.titleKn : pillar.titleEn}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#5c403e] leading-relaxed">
                      {language === "kn" ? pillar.descKn : pillar.descEn}
                    </p>
                  </div>

                  {/* Bottom Embedded Targets Matrix */}
                  <div className="px-6 py-4 bg-[#fff8f5] border-t border-[#e5bdba]/60 space-y-2">
                    {(language === "kn" ? pillar.targetsKn : pillar.targetsEn).map((t, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 text-xs font-bold text-[#1e1b19]"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#15803d] shrink-0" />
                        <span>{t}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Join the Movement CTA */}
          <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#28070d] via-[#5c0815] to-[#1e1b19] border border-[#ffc329]/30 text-white shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center sm:text-left">
              <h4 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                {language === "kn"
                  ? "ಆಳಂದ 2030 ನಿರ್ಮಾಣದಲ್ಲಿ ಜೊತೆಯಾಗಿ"
                  : "Be a Partner in Aland Vision 2030"}
              </h4>
              <p className="text-xs sm:text-sm text-[#fff8f5]/80 max-w-lg">
                {language === "kn"
                  ? "ನಿಮ್ಮ ಸಲಹೆಗಳು, ಕಲ್ಪನೆಗಳು ಮತ್ತು ಅಧಿಕೃತ ಸದಸ್ಯತ್ವದೊಂದಿಗೆ ನವ ಆಳಂದವನ್ನು ಜೊತೆಯಾಗಿ ಕಟ್ಟೋಣ."
                  : "Register for official citizen membership, share your proposals, and collaborate with our grassroots team in Aland."}
              </p>
            </div>
            <Link
              href="/membership"
              className="px-7 py-3.5 rounded-full bg-gradient-to-r from-[#ffc329] to-[#f59e0b] hover:from-[#fde68a] hover:to-[#ffc329] text-[#1e1b19] font-extrabold text-xs sm:text-sm shadow-lg transition-all shrink-0 inline-flex items-center gap-2"
            >
              <span>{language === "kn" ? "ಸದಸ್ಯತ್ವ ನೋಂದಣಿ" : "Register Membership"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
