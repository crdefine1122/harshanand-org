"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { HeartHandshake, ArrowRight, ArrowDown } from "lucide-react";

export default function Hero() {
  const { language } = useLanguage();

  return (
    <section
      id="home"
      className="relative w-full h-[calc(92vh+25px)] min-h-[525px] max-h-[885px] flex overflow-hidden"
      aria-label="Hero Section"
    >
      {/* Background Image — fixed aspect, not over-zoomed */}
      <img
        src="/images/hero.jpg"
        alt="Harshanand Guttedar addressing the public"
        className="absolute inset-0 w-full h-full object-cover
          object-[72%_20%]
          sm:object-[70%_25%]
          md:object-[60%_center]
          lg:object-[center_center]"
        style={{ zIndex: 0 }}
      />

      {/* Mobile overlay: bottom-heavy gradient */}
      <div
        className="absolute inset-0 lg:hidden pointer-events-none"
        style={{
          zIndex: 1,
          background: `
            linear-gradient(to bottom,
              rgba(0,0,0,0.3) 0%,
              rgba(0,0,0,0.05) 30%,
              rgba(0,0,0,0.15) 55%,
              rgba(0,0,0,0.75) 80%,
              rgba(0,0,0,0.92) 100%
            )
          `,
        }}
      />

      {/* Desktop: warm amber gradient from left */}
      <div
        className="absolute inset-0 hidden lg:block pointer-events-none"
        style={{
          zIndex: 1,
          background: `
            linear-gradient(to right,
              rgba(120,40,0,0.92) 0%,
              rgba(140,50,5,0.85) 18%,
              rgba(100,30,5,0.65) 35%,
              rgba(0,0,0,0.2) 55%,
              rgba(0,0,0,0.02) 100%
            )
          `,
        }}
      />

      {/* Golden light flare top-left (desktop) */}
      <div
        className="absolute top-0 left-0 w-[55%] h-[45%] hidden lg:block pointer-events-none"
        style={{
          zIndex: 2,
          background: "radial-gradient(ellipse at 10% 10%, rgba(255,180,30,0.4) 0%, transparent 65%)",
        }}
      />

      {/* Content — text positioned cleanly starting from the bottom of hero */}
      <div
        className="
          relative w-full
          px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-20
          flex flex-col justify-end
          min-h-full
          pb-7 sm:pb-9 lg:pb-11
          pt-28
          mt-auto
        "
        style={{ zIndex: 3 }}
      >
        <div className="max-w-2xl flex flex-col items-start">
          {/* Main Headline (Bilingual: Responsive to Language Toggle — From Harsha S Guttedar.docx) */}
          <h1 className="text-[2.1rem] leading-[1.1] sm:text-5xl md:text-[3.4rem] lg:text-6xl xl:text-[64px] 2xl:text-7xl font-extrabold text-white tracking-tight drop-shadow-lg">
            {language === "kn" ? (
              <>
                ಆಳಂದದ ಕನಸುಗಳಿಗೆ
                <br />
                ಹೊಸ ಭರವಸೆ…
              </>
            ) : (
              <>
                New hope for
                <br />
                Aland&apos;s dreams…
              </>
            )}
          </h1>

          {/* Tagline (Bilingual — From Harsha S Guttedar.docx) */}
          <p className="text-lg sm:text-2xl md:text-[1.65rem] lg:text-3xl xl:text-[38px] font-bold text-amber-200/95 leading-snug mt-2 sm:mt-3 drop-shadow-md">
            {language === "kn"
              ? "ಜನರ ಆಶಯ • ಜನಸೇವೆ • ಆಳಂದದ ಪ್ರಗತಿ"
              : "People's Aspiration • Public Service • Progress of Aland"}
          </p>

          {/* Subtitle (Bilingual — Concise from Harsha S Guttedar.docx) */}
          <p className="text-white/85 text-xs sm:text-sm md:text-base lg:text-[17px] leading-relaxed max-w-md lg:max-w-xl mt-3.5 sm:mt-4 drop-shadow">
            {language === "kn"
              ? "ಆಳಂದ ವಿಧಾನಸಭಾ ಕ್ಷೇತ್ರದ ಜನರ ಆಶಯಗಳು, ಸ್ಥಳೀಯ ಸಮಸ್ಯೆಗಳು ಮತ್ತು ಅಭಿವೃದ್ಧಿಯ ಕನಸುಗಳಿಗೆ ಆದ್ಯತೆ ನೀಡುವ ಜನಪರ ಸಂಕಲ್ಪ."
              : "Dedicated to prioritizing the aspirations of Aland's citizens, resolving local issues, and realizing our dreams of holistic progress."}
          </p>

          {/* Hero Actions: Membership Registration Button (Kept in Hero as requested) + Quick Services Jump */}
          <div className="flex flex-wrap items-center gap-3.5 mt-6 sm:mt-8 z-10">
            <Link
              href="/membership"
              className="inline-flex items-center gap-2.5 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-bold text-xs sm:text-sm text-slate-950 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-400 hover:from-amber-300 hover:to-amber-200 shadow-xl shadow-amber-500/25 transition-all duration-200 group cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
            >
              <HeartHandshake className="w-4 h-4 text-slate-950" />
              <span>
                {language === "kn" ? "ಅಧಿಕೃತ ಸದಸ್ಯತ್ವ ನೋಂದಣಿ" : "Register for Membership"}
              </span>
              <span className="w-5 h-5 rounded-full bg-slate-950/15 flex items-center justify-center transition-transform group-hover:translate-x-1">
                <ArrowRight className="w-3 h-3 text-slate-950" />
              </span>
            </Link>

            <Link
              href="#quick-services"
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-3.5 sm:py-4 rounded-full font-semibold text-xs sm:text-sm text-white/90 hover:text-white border border-white/25 hover:border-white/50 bg-black/40 hover:bg-black/60 backdrop-blur-md transition-all duration-200 cursor-pointer shadow-lg"
            >
              <span>{language === "kn" ? "ತ್ವರಿತ ಸೇವೆಗಳು" : "Quick Services"}</span>
              <ArrowDown className="w-3.5 h-3.5 text-amber-300" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
