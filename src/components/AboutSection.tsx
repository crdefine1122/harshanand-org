"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import AnimatedCounter from "@/components/common/AnimatedCounter";
import { ArrowRight } from "lucide-react";

interface LaurelBadgeProps {
  title: string;
  line1: string;
  line2: string;
  line3: string;
  wreathColor: string;
  line1Color?: string;
}

/** Renders an award or foundation badge flanked by mirrored laurel wreaths. */
function LaurelBadge({ title, line1, line2, line3, wreathColor, line1Color }: LaurelBadgeProps) {
  const leafPaths = (
    <>
      <path d="M12 2C8 6 6 12 7 18C7.5 21 9 24 11 26C10 23 9.5 20 10 17C10.5 13 12 9 14 6L12 2Z" />
      <path d="M7 8C4 11 3 15 4 19C4.5 21 6 23 8 24C6.5 22 5.5 19 6 16C6.5 13 8 10 9 8L7 8Z" opacity="0.8" />
      <path d="M11 28C8 28 5 26 3 23C2 21 2 18 3 15C3 18 4 21 6 23C8 25 10 26 12 26L11 28Z" opacity="0.6" />
    </>
  );

  return (
    <div className="flex items-center gap-1 select-none shrink-0" title={title}>
      <svg className={`w-4 sm:w-5 h-7 sm:h-8 ${wreathColor}`} viewBox="0 0 24 36" fill="currentColor">
        {leafPaths}
      </svg>
      <div className="flex flex-col text-[7.5px] sm:text-[8.5px] font-black uppercase leading-tight tracking-wider text-slate-800 text-center">
        <span className={`font-extrabold ${line1Color ?? ""}`}>{line1}</span>
        <span className="text-[6.5px] sm:text-[7.5px] text-slate-600 font-semibold">{line2}</span>
        <span className="text-[6px] sm:text-[7px] text-slate-500 font-bold mt-0.5">{line3}</span>
      </div>
      <svg className={`w-4 sm:w-5 h-7 sm:h-8 ${wreathColor} -scale-x-100`} viewBox="0 0 24 36" fill="currentColor">
        {leafPaths}
      </svg>
    </div>
  );
}

export default function AboutSection() {
  const { language, t } = useLanguage();

  return (
    <section
      id="about"
      className="relative z-10 bg-white text-slate-900 py-14 sm:py-20 lg:py-24 border-t border-slate-100"
      aria-label="About Harshanand Guttedar Section"
    >
      <div className="w-[95%] max-w-[1600px] mx-auto">
        
        {/* Top Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 mb-10 sm:mb-16 items-start">
          {/* Label on Top-Left */}
          <div className="lg:col-span-3 pt-1 sm:pt-2">
            <span className="text-xs sm:text-sm font-bold tracking-widest text-slate-800 uppercase flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-900" />
              {language === "kn" ? "ನಮ್ಮ ಪರಿಚಯ" : "ABOUT US"}
            </span>
          </div>

          {/* Big Headline (From Harsha S Guttedar.docx) */}
          <div className="lg:col-span-9 max-w-3xl">
            <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-[50px] font-extrabold text-slate-900 tracking-tight leading-[1.15]">
              {language === "kn" ? (
                <>
                  ಜನರ ಆಶಯಗಳಿಂದ{" "}
                  <span className="block mt-1">ಅಭಿವೃದ್ಧಿಯ ಹೊಸ ಅಧ್ಯಾಯದವರೆಗೆ!</span>
                </>
              ) : (
                <>
                  From people&apos;s aspirations to{" "}
                  <span className="block mt-1">a new chapter of development</span>
                </>
              )}
            </h2>
          </div>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 xl:gap-10 items-center">
          
          {/* 1. Left Column: Image 1 - Shri Harshanand Guttedar Official Portrait */}
          <div className="lg:col-span-4 xl:col-span-4 flex justify-center">
            <div className="w-full max-w-md lg:max-w-none overflow-hidden rounded-2xl sm:rounded-3xl shadow-lg border border-slate-100 bg-slate-50 group">
              <img
                src="/images/portrait-harshanand.jpg"
                alt={
                  language === "kn"
                    ? "ಶ್ರೀ ಹರ್ಷಾನಂದ ಗುತ್ತೇದಾರ ಅವರ ಅಧಿಕೃತ ಭಾವಚಿತ್ರ"
                    : "Shri Harshanand Guttedar Official Portrait"
                }
                className="w-full h-[320px] sm:h-[420px] lg:h-[480px] object-cover object-top group-hover:scale-105 transition-transform duration-500 rounded-2xl sm:rounded-3xl"
              />
            </div>
          </div>

          {/* 2. Middle Column: Text + Stat Box + CTA & Awards Row */}
          <div className="lg:col-span-4 xl:col-span-4 flex flex-col justify-center space-y-5 sm:space-y-7">
            {/* Mission Statement Paragraph (From Harsha S Guttedar.docx) */}
            <p className="text-slate-800 text-sm sm:text-base lg:text-[1rem] font-medium leading-relaxed">
              {language === "kn"
                ? "ಆಳಂದ ವಿಧಾನಸಭಾ ಕ್ಷೇತ್ರದ ಕುರಿತು ಸಮಗ್ರ ಮಾಹಿತಿ, ಸ್ಥಳೀಯ ಸಮಸ್ಯೆಗಳು, ಸಾರ್ವಜನಿಕ ಸೌಲಭ್ಯಗಳು ಮತ್ತು ಅಭಿವೃದ್ಧಿ ಯೋಜನೆಗಳನ್ನು ಒಂದೇ ವೇದಿಕೆಯಲ್ಲಿ ಒದಗಿಸುವ ನಿಮ್ಮದೇ ಜಾಲತಾಣ."
                : "Your very own platform introducing comprehensive information on Aland constituency, addressing local grievances, and driving transparent development."}
            </p>

            {/* Stat Box (3x Hat-trick ZP member + 50K+ supporters) */}
            <div className="p-5 sm:p-6 rounded-2xl border border-slate-200/90 bg-white shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-0">
              {/* Stat 1: 3x ZP Winner */}
              <div className="flex-1 sm:pr-4">
                <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-none mb-1 tabular-nums">
                  3<span className="text-[#b91c1c] font-black">x</span>
                </div>
                <div className="text-xs sm:text-sm text-slate-600 font-medium leading-snug">
                  {language === "kn" ? "ಜಿ.ಪಂ ಸತತ ಹ್ಯಾಟ್ರಿಕ್ ಗೆಲುವು" : "Consecutive ZP Victories"}
                </div>
              </div>

              {/* Vertical divider */}
              <div className="hidden sm:block w-[1px] h-12 bg-slate-200 self-center" />
              <div className="sm:hidden w-full h-[1px] bg-slate-100" />

              {/* Stat 2: 50K+ Supporters */}
              <div className="flex-1 sm:pl-6">
                <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-none mb-1 tabular-nums">
                  <AnimatedCounter
                    from={10}
                    to={50}
                    duration={1800}
                    suffix={<span className="font-extrabold text-[#b91c1c]">K+</span>}
                  />
                </div>
                <div className="text-xs sm:text-sm text-slate-600 font-medium leading-snug">
                  {language === "kn" ? "ಕ್ಷೇತ್ರದ ಕೈಜೋಡಿಸಿದ ಜನರು" : "Supporters Across Aland"}
                </div>
              </div>
            </div>

            {/* Structured 3-Badge Trust Strip: Leader Award, SRG Foundation, HSG Foundation */}
            <div className="rounded-2xl border border-[#e9e1dd] bg-[#faf7f4] px-2 sm:px-3 py-3 grid grid-cols-3 divide-x divide-[#e9e1dd] items-center shadow-2xs">
              <div className="flex justify-center px-1">
                <LaurelBadge
                  title="Karnataka TV Leader Award"
                  line1="LEADER"
                  line2="AWARD"
                  line3={language === "kn" ? "ಜನಮೆಚ್ಚಿದ ನಾಯಕ" : "YOUTH LEADER"}
                  wreathColor="text-amber-600"
                  line1Color="text-amber-700"
                />
              </div>
              <div className="flex justify-center px-1">
                <LaurelBadge
                  title="SRG Foundation Secretary & Bharat Vikas Academy Convenor"
                  line1="SRG"
                  line2="FOUNDATION"
                  line3={language === "kn" ? "ಜನಸೇವೆ" : "SERVICE"}
                  wreathColor="text-slate-700"
                />
              </div>
              <div className="flex justify-center px-1">
                <LaurelBadge
                  title="HSG Foundation"
                  line1="HSG"
                  line2="FOUNDATION"
                  line3={language === "kn" ? "ಜನಸೇವೆ" : "SERVICE"}
                  wreathColor="text-[#9c0019]"
                  line1Color="text-[#9c0019]"
                />
              </div>
            </div>

            {/* Clean Action Row */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/about"
                className="inline-flex items-center gap-2.5 sm:gap-3 px-5 sm:px-6 py-3 sm:py-3.5 rounded-full bg-[#18181b] hover:bg-[#27272a] text-white font-semibold text-xs sm:text-sm transition-all duration-200 shadow-md group shrink-0 whitespace-nowrap"
              >
                <span>{t("ನಮ್ಮ ಪರಿಚಯ", "About Us")}</span>
                <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-white flex items-center justify-center transition-transform group-hover:translate-x-0.5 shrink-0">
                  <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-slate-900" />
                </span>
              </Link>

              <Link
                href="/journey"
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-3 sm:py-3.5 rounded-full border border-[#e5bdba] bg-white hover:bg-[#faf2ee] text-[#9c0019] font-semibold text-xs sm:text-sm transition-all duration-200 shadow-2xs shrink-0 whitespace-nowrap"
              >
                <span>{t("ಜೀವನ ಪಯಣ", "Life Journey")}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

          </div>

          {/* 3. Right Column: Image 2 */}
          <div className="lg:col-span-4 xl:col-span-4 flex justify-center">
            <div className="w-full max-w-md lg:max-w-none overflow-hidden rounded-2xl sm:rounded-3xl shadow-lg border border-slate-100 bg-slate-50 group">
              <img
                src="/images/townhall-aland.jpg"
                alt={
                  language === "kn"
                    ? "ಕಲಬುರಗಿ ಜನರೊಂದಿಗೆ ಸಮಾವೇಶ & ರೈತ ಸಮ್ಮೇಳನ"
                    : "Community Gathering & Farmer Assembly in Aland"
                }
                className="w-full h-[320px] sm:h-[420px] lg:h-[480px] object-cover group-hover:scale-105 transition-transform duration-500 rounded-2xl sm:rounded-3xl"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
