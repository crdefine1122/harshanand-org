"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import {
  HeartHandshake,
  ArrowRight,
  Landmark,
  Pen,
} from "lucide-react";

export default function Hero() {
  const { language } = useLanguage();

  return (
    /* Hero is a normal-flow section — Navbar is fixed above it via page pt-20 sm:pt-24 */
    <section
      id="home"
      aria-label="Hero Section"
      className="relative w-full bg-[#fff8f5] overflow-hidden py-10 lg:py-16"
    >

      <div className="w-[95%] max-w-[1600px] mx-auto relative z-10">

        {/* ── Main 12-col grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 2xl:gap-16 items-center">

          {/* ───── LEFT COLUMN — cols 1-7 ───── */}
          <div className="lg:col-span-7 flex flex-col space-y-6">

            <div className="space-y-3">
              {/* Kicker line */}
              <span className="flex items-center gap-2 text-[11px] font-bold tracking-widest uppercase text-[#853108]">
                <span className="w-8 h-0.5 bg-[#853108] shrink-0" />
                {language === "kn"
                  ? "ಕೃತಜ್ಞತೆಯ ಸಂಕಲ್ಪ — ಜನಾದೇಶದ ಗೌರವ"
                  : "Gratitude's Resolve — Honouring the People's Mandate"}
              </span>

              {/* Main headline */}
              <h1 className="text-[2.1rem] leading-[1.1] sm:text-[2.6rem] sm:leading-[1.08] md:text-[3rem] md:leading-[1.06] lg:text-[3.5rem] lg:leading-[1.04] xl:text-[54px] xl:leading-[66px] 2xl:text-[62px] 2xl:leading-[74px] font-extrabold text-[#1e1b19] tracking-tight">
                {language === "kn" ? (
                  <>
                    ನಿಮ್ಮ ವಿಶ್ವಾಸ, ನನ್ನ ಪ್ರಾಣ;
                    <br />
                    <span className="text-[#9c0019] underline decoration-[#ffc329] decoration-[3px] underline-offset-[6px]">
                      ಆಳಂದದ ಪ್ರಗತಿಯೇ
                    </span>{" "}
                    ನನ್ನ ಧ್ಯೇಯ.
                  </>
                ) : (
                  <>
                    Your trust, my life;
                    <br />
                    <span className="text-[#9c0019] underline decoration-[#ffc329] decoration-[3px] underline-offset-[6px]">
                      Aland&apos;s Progress
                    </span>{" "}
                    is my purpose.
                  </>
                )}
              </h1>

              {/* Sub-paragraph */}
              <p className="text-[#5c403e] text-base sm:text-lg lg:text-xl leading-relaxed font-medium pt-1 max-w-2xl xl:max-w-3xl 2xl:max-w-4xl">
                {language === "kn"
                  ? "ಜನರ ಪ್ರೀತಿ, ಹಿರಿಯರ ಹಾರೈಕೆ ಹಾಗೂ ತಾಯಂದಿರ ಮಮತೆಯೇ ನನ್ನ ಸಾರ್ವಜನಿಕ ಬದುಕಿನ ಅಡಿಪಾಯ. ಹೆಮ್ಮೆಯ ಆಳಂದವನ್ನು ಸರ್ವಾಂಗೀಣ ಮಾದರಿ ಕ್ಷೇತ್ರವನ್ನಾಗಿಸುವ ಪವಿತ್ರ ಪಯಣ ನಿರಂತರ."
                  : "The love of people, blessings of elders and warmth of mothers are the foundation of my public life. The sacred journey of making Aland a model constituency continues."}
              </p>
            </div>

            {/* Quote card — matches code.html: white card, left border in saffron, quote icon */}
            <div className="relative bg-white rounded-xl p-5 sm:p-6 shadow-md border-l-4 border-l-[#ffc329]">
              <div className="flex items-start gap-4">
                <Landmark className="text-[#9c0019] w-8 h-8 shrink-0 mt-0.5" />
                <div className="space-y-3">
                  <p className="text-[#1e1b19] text-sm sm:text-base leading-relaxed italic">
                    {language === "kn"
                      ? '"ನನ್ನ ಪ್ರತಿ ಉಸಿರು, ಪ್ರತಿ ಹೆಜ್ಜೆ ಆಳಂದದ ರೈತರು, ತಾಯಂದಿರು ಮತ್ತು ಯುವಕರ ಗೌರವಯುತ ಭವಿಷ್ಯಕ್ಕಾಗಿ ಮುಡಿಪು. ಸತತ 3 ಬಾರಿ ನೀವು ನೀಡಿದ ಜನಾದೇಶ ಕೇವಲ ಅಧಿಕಾರವಲ್ಲ — ಅದು ನನ್ನ ಮೇಲಿಟ್ಟ ಪವಿತ್ರ ಜವಾಬ್ದಾರಿ."'
                      : '"Every breath, every step of mine is dedicated to the dignified future of Aland\'s farmers, mothers and youth. The mandate you have given 3 times is not mere power — it is a sacred responsibility placed on me."'}
                  </p>
                  <div className="flex items-center justify-between pt-2 border-t border-stone-100">
                    <div>
                      <span className="block font-bold text-sm text-[#9c0019]">
                        {language === "kn" ? "ಶ್ರೀ ಹರ್ಷಾನಂದ ಗುತ್ತೇದಾರ" : "Shri Harshanand Guttedar"}
                      </span>
                      <span className="block text-[11px] text-[#5c403e]">
                        {language === "kn"
                          ? "ಜನನಾಯಕ • ಆಳಂದ ವಿಧಾನಸಭಾ ಕ್ಷೇತ್ರ"
                          : "Public Leader • Aland Constituency"}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-100 text-[#1e1b19] text-[11px] font-semibold border border-stone-200">
                      <Pen className="w-3 h-3 text-[#9c0019]" />
                      {language === "kn" ? "ಸ್ವಂತ ಸಹಿ & ವಾಗ್ದಾನ" : "Personal Pledge"}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                href="/membership"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#ffc329] text-[#1e1b19] text-sm font-bold shadow-md hover:bg-[#f9bd22] transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <HeartHandshake className="w-4 h-4 shrink-0" />
                <span>
                  {language === "kn" ? "ಆಳಂದ ಅಭಿವೃದ್ಧಿ ಸಂಕಲ್ಪಕ್ಕೆ ಜೊತೆಯಾಗಿ" : "Join Aland's Progress Mission"}
                </span>
              </Link>
              <Link
                href="#quick-services"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-stone-100 text-[#1e1b19] text-sm font-semibold hover:bg-stone-200 transition-colors shadow-sm border border-stone-200"
              >
                <span>
                  {language === "kn" ? "ತ್ವರಿತ ಸೇವೆಗಳು" : "QUICK SERVICES"}
                </span>
                <ArrowRight className="w-4 h-4 text-[#9c0019]" />
              </Link>
            </div>
          </div>

          {/* ───── RIGHT COLUMN — cols 8-12 ───── */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md sm:max-w-lg lg:max-w-[480px] xl:max-w-[540px] 2xl:max-w-[580px]">
              <img
                src="/images/harshanand-hero-campaign.png"
                alt={
                  language === "kn"
                    ? "ಶ್ರೀ ಹರ್ಷಾನಂದ ಗುತ್ತೇದಾರ — ಆಳಂದ ತಾಲೂಕು & ವಿಧಾನಸೌಧ"
                    : "Shri Harshanand Guttedar — Aland Taluka & Vidhana Soudha"
                }
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
