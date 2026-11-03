"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import AnimatedCounter from "@/components/common/AnimatedCounter";
import { Users, Award, Shield, HeartHandshake } from "lucide-react";

export default function AboutOverview() {
  const { language, t } = useLanguage();

  return (
    <section
      className="bg-white text-slate-900 pt-16 sm:pt-20 lg:pt-24 pb-16 sm:pb-20 border-b border-slate-100"
      aria-label="About Our Movement Overview"
    >
      <div className="w-full px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-20 max-w-7xl mx-auto">

        {/* =========================================================
            1. TOP HEADLINE & SUBTITLE (Exact Reference Screenshot 1)
            ========================================================= */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          {/* Subtle Tag */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-xs font-bold text-slate-800 tracking-wide uppercase mb-4">
            <span className="w-2 h-2 rounded-full bg-[#b91c1c]" />
            {language === "kn" ? "ಹರ್ಷಾ ಎಸ್. ಗುತ್ತೇದಾರ (ಹರ್ಷಾನಂದ ಗುತ್ತೇದಾರ)" : "Harsha S. Guttedar (Harshanand Guttedar)"}
          </div>

          {/* Big Centered Headline (From Harsha S Guttedar.docx) */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-extrabold text-slate-900 tracking-tight leading-[1.15] mb-4 sm:mb-6">
            {language === "kn" ? "ಜನರ ಆಶಯವೇ ಆದ್ಯತೆ, ಆಳಂದದ ಅಭಿವೃದ್ಧಿಯೇ ಗುರಿ!" : "People's Aspirations Priority, Aland's Development Goal"}
          </h1>

          {/* Subtitle (Authentic background from docx) */}
          <p className="text-slate-600 text-sm sm:text-base lg:text-lg leading-relaxed font-normal">
            {language === "kn"
              ? "ಕಲಬುರಗಿ ಜಿಲ್ಲಾ ಪಂಚಾಯತ್ ಸದಸ್ಯರಾಗಿ (ಸತತ 3 ಬಾರಿ ಹ್ಯಾಟ್ರಿಕ್ ಗೆಲುವು), ಎಸ್.ಆರ್.ಜಿ. ಫೌಂಡೇಶನ್ ಕಾರ್ಯದರ್ಶಿಯಾಗಿ ಹಾಗೂ ಆಳಂದ ಭಾರತ ವಿಕಾಸ ಅಕಾಡೆಮಿಯ ಸಂಚಾಲಕರಾಗಿ ತಳಮಟ್ಟದ ಜನಸೇವೆಯಲ್ಲಿ ಮುಂಚೂಣಿಯಲ್ಲಿರುವ ಯುವ ನಾಯಕ."
              : "Serving as a 3-time consecutive Kalaburagi District Panchayat member, Secretary of S.R.G. Foundation, and Convenor of Aland Bharat Vikas Academy."}
          </p>
        </div>

        {/* =========================================================
            2. LARGE FEATURED TEAM / RALLY IMAGE CONTAINER
            ========================================================= */}
        <div className="w-full mb-12 sm:mb-16">
          <div className="relative w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-slate-200 bg-slate-100 group">
            <div className="relative w-full h-[280px] sm:h-[420px] md:h-[500px] lg:h-[560px] overflow-hidden">
              <img
                src="/images/public-rally.jpg"
                alt={
                  language === "kn"
                    ? "ಶ್ರೀ ಹರ್ಷಾನಂದ ಗುತ್ತೇದಾರ ಮತ್ತು ಆಳಂದ ಸಾರ್ವಜನಿಕ ಸಮಾವೇಶ"
                    : "Shri Harshanand Guttedar Addressing Public Gathering in Aland"
                }
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />

              <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 z-10 flex items-center gap-2 sm:gap-3 px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl bg-black/75 backdrop-blur-md text-white border border-white/20 shadow-lg">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs sm:text-sm font-semibold tracking-wide">
                  {language === "kn"
                    ? "ಜನರಿಂದ... ಜನರಿಗಾಗಿ... ಜನರಿಗೋಸ್ಕರ..."
                    : "From the people... for the people... for public welfare"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================
            3. IMPACT STATEMENT BANNER (From Document)
            ========================================================= */}
        <div className="max-w-4xl mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[38px] font-extrabold text-slate-900 tracking-tight leading-[1.25]">
            {language === "kn" ? (
              <>
                ಆಳಂದ ಕ್ಷೇತ್ರದ ಹಿರಿಯ ನಾಯಕ ಹಾಗೂ ಮಾಜಿ ಶಾಸಕರಾದ{" "}
                <span className="text-[#b91c1c]">ಸುಭಾಷ್ ಆರ್. ಗುತ್ತೇದಾರ್</span> ಅವರ ರಾಜಕೀಯ ಪರಂಪರೆಯಲ್ಲಿ ಬೆಳೆದು, ಜನರ ವಿಶ್ವಾಸಾರ್ಹ ಮತ್ತು ನಿರ್ಭೀತ ಯುವ ಧ್ವನಿಯಾಗಿ ಸದಾ ಜನರ ಜೊತೆಗಿದ್ದೇವೆ.
              </>
            ) : (
              <>
                Upholding the political legacy of senior leader and former MLA{" "}
                <span className="text-[#b91c1c]">Subhash R. Guttedar</span>, serving as a dedicated and fearless voice for the citizens of Aland.
              </>
            )}
          </h2>
        </div>

        {/* =========================================================
            4. 4-COLUMN STATS BAR
            ========================================================= */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 pt-4 border-t border-slate-200">

          {/* Stat 1: 3x ZP Win */}
          <div className="flex flex-col">
            <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-none mb-2 tabular-nums">
              3<span className="text-[#b91c1c] font-black">x</span>
            </div>
            <div className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
              {language === "kn" ? "ಜಿ.ಪಂ ಸತತ ಹ್ಯಾಟ್ರಿಕ್ ಗೆಲುವು" : "Consecutive ZP Victories"}
            </div>
          </div>

          {/* Stat 2: 50K+ supporters */}
          <div className="flex flex-col">
            <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-none mb-2 tabular-nums">
              <AnimatedCounter
                from={10}
                to={50}
                duration={1800}
                suffix={<span className="text-[#b91c1c] font-black">K+</span>}
              />
            </div>
            <div className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
              {language === "kn" ? "ಕ್ಷೇತ್ರದ ಕೈಜೋಡಿಸಿದ ಜನರು" : "Supporters Across Aland"}
            </div>
          </div>

          {/* Stat 3: 100+ Village visits */}
          <div className="flex flex-col">
            <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-none mb-2 tabular-nums">
              <AnimatedCounter
                from={20}
                to={100}
                duration={2000}
                suffix={<span className="text-[#b91c1c] font-black">+</span>}
              />
            </div>
            <div className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
              {language === "kn" ? "ಗ್ರಾಮ ವಾಸ್ತವ್ಯ & ತಾಂಡಾ ಸಭೆಗಳು" : "Village Visits & Tanda Meetings"}
            </div>
          </div>

          {/* Stat 4: Medical aid */}
          <div className="flex flex-col">
            <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-none mb-2 tabular-nums">
              ₹2.5<span className="text-[#b91c1c] font-black">L+</span>
            </div>
            <div className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
              {language === "kn" ? "ಹೃದಯ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ & ಆರೋಗ್ಯ ನೆರವು" : "Open-Heart & Medical Aid"}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

