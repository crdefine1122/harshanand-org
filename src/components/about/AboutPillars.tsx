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
      icon: Sprout,
      badgeKn: "ರೈತರ ಹಿತರಕ್ಷಣೆ",
      badgeEn: "Farmer Welfare",
      badgeBg: "bg-amber-100 text-amber-800 border-amber-200",
      titleKn: "ರೈತರ ಪರ ಧ್ವನಿ & ಅಮರಜಾ ನೀರಾವರಿ",
      titleEn: "Voice for Farmers & Amarja Irrigation",
      descKn:
        "ಅಮರ್ಜಾ ಅಣೆಕಟ್ಟು ವ್ಯಾಪ್ತಿಯ ರೈತರ ನೀರಿನ ಕೊರತೆ ನೀಗಿಸುವುದು, ಕಬ್ಬು ಬೆಳೆಗಾರರ ಬಾಕಿ ಹಣ ಶೀಘ್ರ ಪಾವತಿ ಹಾಗೂ ಬೆಳೆ ಹಾನಿ ಪರಿಹಾರವನ್ನು ನೇರವಾಗಿ ರೈತರ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಜಮೆ ಮಾಡಿಸುವುದು.",
      descEn:
        "Resolving water scarcity under Amarja dam, ensuring prompt sugarcane dues settlement, and delivering direct crop insurance compensation to farmers' bank accounts.",
      accentBorder: "hover:border-amber-400/80",
      glowColor: "from-amber-500/10 to-transparent",
    },
    {
      icon: HeartHandshake,
      badgeKn: "ಸಾಮಾಜಿಕ ಸೇವೆ",
      badgeEn: "Social Welfare",
      badgeBg: "bg-rose-100 text-rose-800 border-rose-200",
      titleKn: "ಎಸ್.ಆರ್.ಜಿ ಫೌಂಡೇಶನ್ ಸಮಾಜಮುಖಿ ಸೇವೆ",
      titleEn: "SRG Foundation & Medical Assistance",
      descKn:
        "ತಾಲ್ಲೂಕಿನ ಬಡ ಹೆಣ್ಣುಮಗಳ ಓಪನ್ ಹಾರ್ಟ್ ಸರ್ಜರಿಗೆ ₹2.5 ಲಕ್ಷ ನೆರವು, 'ಸರ್ಕಾರಿ ಸೇವೆ ಮನೆ ಬಾಗಿಲಿಗೆ' ಯೋಜನೆ ಹಾಗೂ ಉಚಿತ ಗ್ರಾಮೀಣ ಆರೋಗ್ಯ-ರಕ್ತದಾನ ಶಿಬಿರಗಳ ಆಯೋಜನೆ.",
      descEn:
        "Providing full ₹2,50,000 financial aid for girl child open-heart surgery, doorstep delivery of welfare schemes, and comprehensive free medical camps.",
      accentBorder: "hover:border-rose-400/80",
      glowColor: "from-rose-500/10 to-transparent",
    },
    {
      icon: GraduationCap,
      badgeKn: "ಯುವ ಸಬಲೀಕರಣ",
      badgeEn: "Youth & Skills",
      badgeBg: "bg-indigo-100 text-indigo-800 border-indigo-200",
      titleKn: "ಆಳಂದ ಭಾರತ್ ವಿಕಾಸ್ ಅಕಾಡೆಮಿ",
      titleEn: "Bharat Vikas Academy & Youth Empowerment",
      descKn:
        "ಗ್ರಾಮೀಣ ಯುವಕ-ಯುವತಿಯರಿಗೆ ಉಚಿತ ಕೌಶಲ್ಯಾಭಿವೃದ್ಧಿ ತರಬೇತಿ, ಉದ್ಯೋಗ ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ಮಹಾನಗರಗಳಿಗೆ ವಲಸೆ ತಪ್ಪಿಸಲು ಸ್ಥಳೀಯ ಕೈಗಾರಿಕೆ-ಸ್ವಯಂ ಉದ್ಯೋಗಕ್ಕೆ ಉತ್ತೇಜನ.",
      descEn:
        "Equipping youth with vocational skill development, employment coaching, and supporting local enterprise to halt distress migration to Mumbai and Pune.",
      accentBorder: "hover:border-indigo-400/80",
      glowColor: "from-indigo-500/10 to-transparent",
    },
    {
      icon: ShieldCheck,
      badgeKn: "ಪಾರದರ್ಶಕತೆ",
      badgeEn: "Integrity",
      badgeBg: "bg-emerald-100 text-emerald-800 border-emerald-200",
      titleKn: "ಗುಣಮಟ್ಟದ ರಸ್ತೆಗಳು & ಭ್ರಷ್ಟಾಚಾರ ವಿರೋಧಿ ಹೋರಾಟ",
      titleEn: "Quality Roads & Anti-Corruption Fight",
      descKn:
        "ಆಳಂದ ಕ್ಷೇತ್ರದಲ್ಲಿ ಕಳಪೆ ರಸ್ತೆ ನಿರ್ಮಾಣ ಕಾಮಗಾರಿಗಳ ವಿರುದ್ಧ ಸಾರ್ವಜನಿಕ ಪ್ರತಿಭಟನೆಗಳ ನೇತೃತ್ವ. ದೀರ್ಘಕಾಲ ಬಾಳಿಕೆ ಬರುವ ಗುಣಮಟ್ಟದ ಡಾಂಬರು ಮತ್ತು ಸಿಸಿ ರಸ್ತೆಗಳ ನಿರ್ಮಾಣಕ್ಕೆ ಬದ್ಧತೆ.",
      descEn:
        "Leading public struggles against substandard road infrastructure and corruption, ensuring long-lasting asphalt and CC roadways across Aland taluk.",
      accentBorder: "hover:border-emerald-400/80",
      glowColor: "from-emerald-500/10 to-transparent",
    },
  ];

  return (
    <section 
      className="bg-[#f8f9fa] text-slate-900 py-16 sm:py-24 lg:py-28 relative overflow-hidden"
      aria-label="Core Pillars and Leadership Vision"
    >
      {/* Background subtle decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-400/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-20 max-w-7xl mx-auto relative z-10">
        
        {/* =========================================================
            HEADER
            ========================================================= */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18">
          <span className="text-xs sm:text-sm font-bold tracking-widest text-slate-800 uppercase flex items-center justify-center gap-1.5 mb-3">
            <span className="w-2 h-2 rounded-full bg-[#b91c1c]" />
            {language === "kn" ? "ನಮ್ಮ ಮೌಲ್ಯಗಳು & ದೂರದೃಷ್ಟಿ 2030" : "CORE PILLARS & VISION"}
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
            {language === "kn" 
              ? "ಜನಸೇವೆಯನ್ನು ಮುನ್ನಡೆಸುವ ಮೂಲಸ್ತಂಭಗಳು" 
              : "Guiding principles that power our service"}
          </h2>

          <p className="text-slate-600 text-sm sm:text-base lg:text-lg leading-relaxed">
            {language === "kn"
              ? "ಶ್ರೀ ಹರ್ಷಾನಂದ ಗುತ್ತೇದಾರ ಅವರ ಪ್ರತಿಯೊಂದು ನಿರ್ಧಾರವು ರೈತರ ಹಿತ, ಯುವಕರ ಉಜ್ವಲ ಭವಿಷ್ಯ ಮತ್ತು ಪಾರದರ್ಶಕ ಸಾರ್ವಜನಿಕ ಸೇವೆಗೆ ಸದಾ ಕಟಿಬದ್ಧವಾಗಿದೆ."
              : "Every initiative led by Harshanand Guttedar is firmly anchored in transparency, rural prosperity, and youth dignity."}
          </p>
        </div>

        {/* =========================================================
            4-CARD MODERN BENTO GRID
            ========================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-16 sm:mb-20">
          {pillars.map((pillar, idx) => (
            <div
              key={idx}
              className={`group relative p-7 sm:p-9 rounded-2xl sm:rounded-3xl bg-white border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between ${pillar.accentBorder}`}
            >
              {/* Subtle hover gradient glow */}
              <div className={`absolute inset-0 rounded-2xl sm:rounded-3xl bg-gradient-to-br ${pillar.glowColor} opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`} />

              <div className="relative z-10">
                {/* Top Row: Icon + Badge */}
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-900 group-hover:scale-105 group-hover:bg-slate-900 group-hover:text-amber-400 transition-all duration-300 shadow-sm">
                    <pillar.icon className="w-6 h-6 sm:w-7 sm:h-7" />
                  </div>

                  <span className={`text-[11px] sm:text-xs font-bold px-3 py-1 rounded-full border ${pillar.badgeBg}`}>
                    {language === "kn" ? pillar.badgeKn : pillar.badgeEn}
                  </span>
                </div>

                {/* Card Title */}
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight leading-snug mb-3">
                  {language === "kn" ? pillar.titleKn : pillar.titleEn}
                </h3>

                {/* Card Description */}
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {language === "kn" ? pillar.descKn : pillar.descEn}
                </p>
              </div>

              {/* Bottom Feature Pill Indicator */}
              <div className="relative z-10 pt-6 mt-6 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-slate-700">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  {language === "kn" 
                    ? "ಕಲಬುರಗಿಯ ನಾಗರಿಕರಿಗೆ ಬದ್ಧತೆಯ ಸೇವೆ" 
                    : "Dedicated to Kalaburagi Citizens"}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* =========================================================
            LEADER'S PERSONAL PLEDGE CARD (Eye-Catching High-UI)
            ========================================================= */}
        <div className="relative rounded-3xl overflow-hidden p-8 sm:p-12 lg:p-14 bg-gradient-to-br from-[#18181b] via-[#240a0a] to-[#120404] text-white shadow-2xl border border-amber-500/25">
          {/* Subtle Ambient Flare */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Quote Icon & Content */}
            <div className="lg:col-span-8 space-y-6">
              <div className="w-12 h-12 rounded-2xl bg-amber-400/20 border border-amber-400/30 flex items-center justify-center text-amber-400">
                <Quote className="w-6 h-6" />
              </div>

              <blockquote className="text-xl sm:text-2xl lg:text-3xl font-bold leading-relaxed text-slate-100 font-serif sm:font-sans">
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
                <div className="w-13 h-13 rounded-full bg-gradient-to-tr from-amber-400 via-red-500 to-amber-500 p-[2px] shadow-lg shrink-0 overflow-hidden">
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
                  <div className="text-xs sm:text-sm text-amber-300 font-medium">
                    {language === "kn" 
                      ? "ಜನನಾಯಕ • ಸಾರ್ವಜನಿಕ ಸೇವಾ ಮುಖಂಡ, ಕಲಬುರಗಿ" 
                      : "Public Leader • Kalaburagi"}
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Action Box */}
            <div className="lg:col-span-4 flex flex-col gap-4 p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
              <div className="text-sm font-bold text-amber-300 uppercase tracking-wider">
                {language === "kn" ? "ನೇರ ಸಂಪರ್ಕ" : "Direct Connect"}
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {language === "kn"
                  ? "ಸಮಸ್ಯೆಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಲು ಅಥವಾ ಆಂದೋಲನದಲ್ಲಿ ಅಧಿಕೃತ ಸದಸ್ಯರಾಗಿ ಕೈಜೋಡಿಸಲು ನಮ್ಮೊಂದಿಗೆ ನೋಂದಾಯಿಸಿ."
                  : "Reach out directly to report grievances or register for official citizen membership."}
              </p>

              {/* Action Buttons */}
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-bold text-xs sm:text-sm shadow-lg shadow-red-950/40 transition-all"
              >
                <PhoneCall className="w-4 h-4" />
                <span>{language === "kn" ? "ಕಚೇರಿ ಸಂಪರ್ಕಿಸಿ" : "Contact Public Office"}</span>
              </Link>

              <Link
                href="/membership"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs sm:text-sm shadow-md transition-all"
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

