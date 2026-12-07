"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { 
  Sprout, 
  ShieldCheck, 
  GraduationCap, 
  HeartHandshake, 
  ArrowRight, 
  PhoneCall,
  CheckCircle,
  Quote
} from "lucide-react";

export default function AboutPillars() {
  const { language } = useLanguage();

  const pillars = [
    {
      num: "01",
      icon: Sprout,
      badgeKn: "ರೈತರ ಹಿತರಕ್ಷಣೆ",
      badgeEn: "Farmer Welfare",
      titleKn: "ರೈತರ ಪರ ಧ್ವನಿ & ಅಮರಜಾ ನೀರಾವರಿ",
      titleEn: "Voice for Farmers & Amarja Irrigation",
      descKn:
        "ಅಮರ್ಜಾ ಅಣೆಕಟ್ಟು ವ್ಯಾಪ್ತಿಯ ರೈತರ ನೀರಿನ ಕೊರತೆ ನೀಗಿಸುವುದು, ಕಬ್ಬು ಬೆಳೆಗಾರರ ಬಾಕಿ ಹಣ ಶೀಘ್ರ ಪಾವತಿ ಹಾಗೂ ಬೆಳೆ ಹಾನಿ ಪರಿಹಾರವನ್ನು ನೇರವಾಗಿ ರೈತರ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಜಮೆ ಮಾಡಿಸುವುದು.",
      descEn:
        "Resolving water scarcity under Amarja dam, ensuring prompt sugarcane dues settlement, and delivering direct crop insurance compensation to farmers' bank accounts.",
      topRule: "from-[#9c0019] via-[#c51628] to-[#ffc329]/60",
      iconStyle: "bg-[#ffdad7]/70 text-[#9c0019] border-[#e5bdba]",
      badgeStyle: "text-[#9c0019]",
    },
    {
      num: "02",
      icon: HeartHandshake,
      badgeKn: "ಸಾಮಾಜಿಕ ಸೇವೆ",
      badgeEn: "Social Welfare",
      titleKn: "ಎಸ್.ಆರ್.ಜಿ ಫೌಂಡೇಶನ್ ಸಮಾಜಮುಖಿ ಸೇವೆ",
      titleEn: "SRG Foundation & Medical Assistance",
      descKn:
        "ತಾಲ್ಲೂಕಿನ ಬಡ ಹೆಣ್ಣುಮಗಳ ಓಪನ್ ಹಾರ್ಟ್ ಸರ್ಜರಿಗೆ ₹2.5 ಲಕ್ಷ ನೆರವು, 'ಸರ್ಕಾರಿ ಸೇವೆ ಮನೆ ಬಾಗಿಲಿಗೆ' ಯೋಜನೆ ಹಾಗೂ ಉಚಿತ ಗ್ರಾಮೀಣ ಆರೋಗ್ಯ-ರಕ್ತದಾನ ಶಿಬಿರಗಳ ಆಯೋಜನೆ.",
      descEn:
        "Providing full ₹2,50,000 financial aid for girl child open-heart surgery, doorstep delivery of welfare schemes, and comprehensive free medical camps.",
      topRule: "from-[#d97706] via-[#ffc329] to-[#9c0019]/50",
      iconStyle: "bg-[#ffc329]/25 text-[#853108] border-amber-300/70",
      badgeStyle: "text-[#853108]",
    },
    {
      num: "03",
      icon: GraduationCap,
      badgeKn: "ಯುವ ಸಬಲೀಕರಣ",
      badgeEn: "Youth & Skills",
      titleKn: "ಆಳಂದ ಭಾರತ್ ವಿಕಾಸ್ ಅಕಾಡೆಮಿ",
      titleEn: "Bharat Vikas Academy & Youth Empowerment",
      descKn:
        "ಗ್ರಾಮೀಣ ಯುವಕ-ಯುವತಿಯರಿಗೆ ಉಚಿತ ಕೌಶಲ್ಯಾಭಿವೃದ್ಧಿ ತರಬೇತಿ, ಉದ್ಯೋಗ ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ಮಹಾನಗರಗಳಿಗೆ ವಲಸೆ ತಪ್ಪಿಸಲು ಸ್ಥಳೀಯ ಕೈಗಾರಿಕೆ-ಸ್ವಯಂ ಉದ್ಯೋಗಕ್ಕೆ ಉತ್ತೇಜನ.",
      descEn:
        "Equipping youth with vocational skill development, employment coaching, and supporting local enterprise to halt distress migration to Mumbai and Pune.",
      topRule: "from-[#853108] via-[#c2410c] to-[#ffc329]/60",
      iconStyle: "bg-orange-100/80 text-[#853108] border-orange-200",
      badgeStyle: "text-[#853108]",
    },
    {
      num: "04",
      icon: ShieldCheck,
      badgeKn: "ಪಾರದರ್ಶಕತೆ",
      badgeEn: "Integrity",
      titleKn: "ಗುಣಮಟ್ಟದ ರಸ್ತೆಗಳು & ಭ್ರಷ್ಟಾಚಾರ ವಿರೋಧಿ ಹೋರಾಟ",
      titleEn: "Quality Roads & Anti-Corruption Fight",
      descKn:
        "ಆಳಂದ ಕ್ಷೇತ್ರದಲ್ಲಿ ಕಳಪೆ ರಸ್ತೆ ನಿರ್ಮಾಣ ಕಾಮಗಾರಿಗಳ ವಿರುದ್ಧ ಸಾರ್ವಜನಿಕ ಪ್ರತಿಭಟನೆಗಳ ನೇತೃತ್ವ. ದೀರ್ಘಕಾಲ ಬಾಳಿಕೆ ಬರುವ ಗುಣಮಟ್ಟದ ಡಾಂಬರು ಮತ್ತು ಸಿಸಿ ರಸ್ತೆಗಳ ನಿರ್ಮಾಣಕ್ಕೆ ಬದ್ಧತೆ.",
      descEn:
        "Leading public struggles against substandard road infrastructure and corruption, ensuring long-lasting asphalt and CC roadways across Aland taluk.",
      topRule: "from-[#15803d] via-[#16a34a] to-[#ffc329]/60",
      iconStyle: "bg-emerald-100/80 text-emerald-800 border-emerald-200",
      badgeStyle: "text-emerald-800",
    },
  ];

  return (
    <section
      className="bg-gradient-to-b from-[#fff8f5] via-[#f9efe8] to-[#faf2ee] text-[#1e1b19] py-16 sm:py-24 lg:py-28 border-t border-[#e5bdba]/60 relative overflow-hidden"
      aria-label="Core Pillars and Leadership Vision"
    >
      {/* Subtle heritage dot texture & warm theme ambient glows */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#9c0019 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
      />
      <div className="absolute -top-24 right-0 w-96 h-96 bg-[#ffc329]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -left-24 w-96 h-96 bg-[#9c0019]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-[95%] max-w-[1600px] mx-auto relative z-10">

        {/* =========================================================
            HEADER (Matching Warm Aland Civic Theme)
            ========================================================= */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-20">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#9c0019]/10 border border-[#9c0019]/20 text-[11px] sm:text-xs font-bold tracking-widest text-[#9c0019] uppercase mb-3">
            <span className="w-2 h-2 rounded-full bg-[#9c0019]" />
            <span>
              {language === "kn" ? "ನಮ್ಮ ಮೌಲ್ಯಗಳು & ದೂರದೃಷ್ಟಿ 2030" : "CORE PILLARS & VISION"}
            </span>
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1e1b19] tracking-tight leading-tight mb-4">
            {language === "kn" ? (
              <>
                ಜನಸೇವೆಯನ್ನು ಮುನ್ನಡೆಸುವ{" "}
                <span className="text-[#9c0019]">ಮೂಲಸ್ತಂಭಗಳು</span>
              </>
            ) : (
              <>
                Guiding principles that power{" "}
                <span className="text-[#9c0019]">our service</span>
              </>
            )}
          </h2>

          <div className="h-1 w-20 rounded-full bg-gradient-to-r from-[#9c0019] via-[#c51628] to-[#ffc329] mx-auto mb-5" />

          <p className="text-[#5c403e] text-sm sm:text-base lg:text-lg leading-relaxed">
            {language === "kn"
              ? "ಶ್ರೀ ಹರ್ಷಾನಂದ ಗುತ್ತೇದಾರ ಅವರ ಪ್ರತಿಯೊಂದು ನಿರ್ಧಾರವು ರೈತರ ಹಿತ, ಯುವಕರ ಉಜ್ವಲ ಭವಿಷ್ಯ ಮತ್ತು ಪಾರದರ್ಶಕ ಸಾರ್ವಜನಿಕ ಸೇವೆಗೆ ಸದಾ ಕಟಿಬದ್ಧವಾಗಿದೆ."
              : "Every initiative led by Harshanand Guttedar is firmly anchored in transparency, rural prosperity, and youth dignity."}
          </p>
        </div>

        {/* =========================================================
            OPEN EDITORIAL PILLARS SHOWCASE (No Boxed Cards)
            ========================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-16 gap-y-12 sm:gap-y-14 mb-16 sm:mb-20">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;

            return (
              <div
                key={pillar.num}
                className="group relative pt-6 flex flex-col justify-between"
              >
                {/* Open architectural gradient rule across the top */}
                <div className="absolute top-0 inset-x-0 h-[3px] rounded-full bg-[#e5bdba]/50 overflow-hidden">
                  <div
                    className={`h-full w-2/3 group-hover:w-full bg-gradient-to-r ${pillar.topRule} transition-all duration-500`}
                  />
                </div>

                <div>
                  {/* Index numeral + Icon + Eyebrow tag row */}
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-11 h-11 rounded-xl border flex items-center justify-center shadow-2xs transition-transform duration-300 group-hover:scale-105 ${pillar.iconStyle}`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span
                        className={`text-xs font-extrabold uppercase tracking-widest ${pillar.badgeStyle}`}
                      >
                        {language === "kn" ? pillar.badgeKn : pillar.badgeEn}
                      </span>
                    </div>

                    <span className="text-3xl sm:text-4xl font-black text-[#9c0019]/15 group-hover:text-[#9c0019]/30 transition-colors select-none leading-none">
                      {pillar.num}
                    </span>
                  </div>

                  {/* Pillar Headline */}
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#1e1b19] group-hover:text-[#9c0019] transition-colors tracking-tight leading-snug mb-3">
                    {language === "kn" ? pillar.titleKn : pillar.titleEn}
                  </h3>

                  {/* Pillar Description */}
                  <p className="text-[#5c403e] text-sm sm:text-base leading-relaxed">
                    {language === "kn" ? pillar.descKn : pillar.descEn}
                  </p>
                </div>

                {/* Open Bottom Dedication Line */}
                <div className="pt-4 mt-5 border-t border-[#e5bdba]/60 flex items-center gap-2 text-xs font-bold text-[#5c403e]">
                  <CheckCircle className="w-4 h-4 text-[#9c0019] shrink-0" />
                  <span>
                    {language === "kn"
                      ? "ಆಳಂದ ನಾಗರಿಕರಿಗೆ ಬದ್ಧತೆಯ ಸೇವೆ"
                      : "Dedicated to Aland Citizens"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* =========================================================
            LEADER'S PERSONAL PLEDGE BANNER (Aland Editorial Crimson Theme)
            ========================================================= */}
        <div className="relative rounded-3xl overflow-hidden p-8 sm:p-12 lg:p-14 bg-gradient-to-br from-[#2a060c] via-[#5c0815] to-[#1e1b19] text-white shadow-2xl border border-[#ffc329]/30">
          {/* Subtle Ambient Flare */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#ffc329]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

            {/* Quote Icon & Content */}
            <div className="lg:col-span-8 space-y-6">
              <div className="w-12 h-12 rounded-2xl bg-[#ffc329]/20 border border-[#ffc329]/35 flex items-center justify-center text-[#ffc329]">
                <Quote className="w-6 h-6" />
              </div>

              <blockquote className="text-xl sm:text-2xl lg:text-3xl font-bold leading-relaxed text-[#fff8f5] font-sans">
                {language === "kn" ? (
                  <>
                    &ldquo;ಜನಸೇವೆ ಎಂದರೆ ಕೇವಲ ಅಧಿಕಾರವಲ್ಲ; ಅದು ಜನರ ಕಣ್ಣೀರನ್ನು ಒರೆಸಿ, ಪ್ರತಿಯೊಬ್ಬ ರೈತ ಮತ್ತು ಯುವಕನ ಮುಖದಲ್ಲಿ ನಗು ತರುವ ಪವಿತ್ರ ಜವಾಬ್ದಾರಿ.&rdquo;
                  </>
                ) : (
                  <>
                    &ldquo;Public service is not about power; it is a sacred duty to wipe tears, stand with farmers, and ignite hope in every young heart.&rdquo;
                  </>
                )}
              </blockquote>

              <div className="flex items-center gap-4 pt-2">
                <div className="w-13 h-13 rounded-full bg-gradient-to-tr from-[#ffc329] via-[#9c0019] to-[#ffc329] p-[2px] shadow-lg shrink-0 overflow-hidden">
                  <img
                    src="/images/portrait-harshanand.jpg"
                    alt="Shri Harshanand Guttedar"
                    className="w-full h-full rounded-full object-cover object-top"
                  />
                </div>

                <div>
                  <div className="text-lg font-extrabold text-white tracking-tight">
                    {language === "kn" ? "ಹರ್ಷಾನಂದ ಗುತ್ತೇದಾರ" : "Harshanand Guttedar"}
                  </div>
                  <div className="text-xs sm:text-sm text-[#ffc329] font-medium">
                    {language === "kn"
                      ? "ಜನನಾಯಕ • ಸಾರ್ವಜನಿಕ ಸೇವಾ ಮುಖಂಡ, ಆಳಂದ"
                      : "Public Leader • Aland"}
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Action Area */}
            <div className="lg:col-span-4 flex flex-col gap-4 p-6 rounded-2xl bg-white/8 border border-white/15 backdrop-blur-md">
              <div className="text-sm font-bold text-[#ffc329] uppercase tracking-wider">
                {language === "kn" ? "ನೇರ ಸಂಪರ್ಕ" : "Direct Connect"}
              </div>

              <p className="text-xs sm:text-sm text-[#fff8f5]/80 leading-relaxed">
                {language === "kn"
                  ? "ಸಮಸ್ಯೆಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಲು ಅಥವಾ ಆಂದೋಲನದಲ್ಲಿ ಅಧಿಕೃತ ಸದಸ್ಯರಾಗಿ ಕೈಜೋಡಿಸಲು ನಮ್ಮೊಂದಿಗೆ ನೋಂದಾಯಿಸಿ."
                  : "Reach out directly to report grievances or register for official citizen membership."}
              </p>

              {/* Action Buttons */}
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#9c0019] hover:bg-[#c51628] text-white font-bold text-xs sm:text-sm shadow-lg shadow-red-950/40 transition-all"
              >
                <PhoneCall className="w-4 h-4" />
                <span>{language === "kn" ? "ಕಚೇರಿ ಸಂಪರ್ಕಿಸಿ" : "Contact Public Office"}</span>
              </Link>

              <Link
                href="/membership"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#ffc329] hover:bg-[#f9bd22] text-[#1e1b19] font-bold text-xs sm:text-sm shadow-md transition-all"
              >
                <span>{language === "kn" ? "ಸದಸ್ಯತ್ವ ನೋಂದಣಿ" : "Register Membership"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

