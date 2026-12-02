"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import {
  HeartHandshake,
  ArrowRight,
  ThumbsUp,
  Landmark,
  Pen,
  Heart,
  UserCheck,
} from "lucide-react";

/** Non-interactive Karnataka monuments, heritage archways, and warm saffron glow backdrop for Hero. */
function HeroBackgroundDecor() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
      {/* Karnataka Monuments & Heritage Arches Background Artwork */}
      <img
        src="/images/hero-monuments-bg.jpg"
        alt=""
        className="w-full h-full object-cover object-right lg:object-center opacity-60 sm:opacity-75 lg:opacity-90"
      />

      {/* Soft left-side & mobile cream scrim to guarantee sharp headline & quote readability while keeping monuments visible behind portrait */}
      <div
        className="absolute inset-0 lg:hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,248,245,0.75) 0%, rgba(255,248,245,0.45) 48%, rgba(255,248,245,0.18) 100%)",
        }}
      />
      <div
        className="hidden lg:block absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(255,248,245,0.55) 0%, rgba(255,248,245,0.18) 45%, transparent 72%)",
        }}
      />

      {/* Subtle top & bottom seam blends */}
      <div className="absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[#fff8f5]/70 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#fff8f5]/80 to-transparent" />
    </div>
  );
}

export default function Hero() {
  const { language } = useLanguage();

  return (
    /* Hero is a normal-flow section — Navbar is fixed above it via page pt-20 sm:pt-24 */
    <section
      id="home"
      aria-label="Hero Section"
      className="relative w-full bg-gradient-to-br from-[#fff8f5] via-[#fdf3e7] to-[#ffefc9]/55 overflow-hidden py-10 lg:py-16"
    >
      <HeroBackgroundDecor />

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
                  ? "ಜನರ ಪ್ರೀತಿ, ಹಿರಿಯರ ಹಾರೈಕೆ ಹಾಗೂ ತಾಯಂದಿರ ಮಮತೆಯೇ ನನ್ನ ಸಾರ್ವಜನಿಕ ಬದುಕಿನ ಅಡಿಪಾಯ. ಕಲಬುರಗಿಯ ಹೆಮ್ಮೆಯ ಆಳಂದವನ್ನು ಸರ್ವಾಂಗೀಣ ಮಾದರಿ ಕ್ಷೇತ್ರವನ್ನಾಗಿಸುವ ಪವಿತ್ರ ಪಯಣ ನಿರಂತರ."
                  : "The love of people, blessings of elders and warmth of mothers are the foundation of my public life. The sacred journey of making Kalaburagi's pride — Aland — a model constituency continues."}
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
            <div className="relative w-full max-w-md sm:max-w-lg lg:max-w-[480px] xl:max-w-[540px] 2xl:max-w-[600px] pb-10 sm:pb-12">

              {/* Framed transparent portrait card — Hero monuments flow naturally behind Shri Harshanand */}
              <div className="relative w-full rounded-md overflow-hidden shadow-xl bg-white/55 backdrop-blur-[1px] border-2 border-[#d4af7a]/55 p-2">
                <div className="relative rounded-sm overflow-hidden aspect-[4/5] bg-gradient-to-b from-amber-50/15 via-transparent to-amber-100/20 border border-[#d4af7a]/35">
                  <img
                    src="/images/portrait-harshanand-nobg.png"
                    alt="Portrait of Shri Harshanand Guttedar"
                    className="relative z-10 w-full h-full object-cover object-top"
                  />

                  {/* Leadership sash badge — top left */}
                  <div className="absolute top-4 left-4 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#9c0019] text-white text-[11px] font-bold shadow-lg">
                    <UserCheck className="w-3.5 h-3.5" />
                    <span>{language === "kn" ? "ಜನಸೇವಕ • ಆಳಂದ" : "Public Servant • Aland"}</span>
                  </div>

                  {/* Bottom scrim + name */}
                  <div className="absolute bottom-0 inset-x-0 z-20 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-4">
                    <span className="block font-bold text-sm text-white">
                      {language === "kn" ? "ಶ್ರೀ ಹರ್ಷಾನಂದ ಗುತ್ತೇದಾರ" : "Shri Harshanand Guttedar"}
                    </span>
                    <span className="block text-[11px] text-[#f9bd22]">
                      {language === "kn" ? "ಆಳಂದ ಕ್ಷೇತ್ರದ ಪ್ರಗತಿಯ ರೂವಾರಿ" : "Architect of Aland's Progress"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Overlapping townhall card — absolute -bottom, -left like code.html */}
              <div className="absolute -bottom-4 -left-3 sm:-left-6 lg:-left-10 w-[92%] sm:w-auto sm:max-w-sm md:max-w-md rounded-xl overflow-hidden shadow-2xl bg-white p-2.5 z-20">
                <div className="flex items-center gap-3">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg overflow-hidden shrink-0 bg-stone-100">
                    <img
                      src="/images/townhall-aland.jpg"
                      alt="Jan Samvad townhall"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col min-w-0 pr-2">
                    <div className="flex items-center gap-1 text-[#795900] text-[10px] font-bold mb-0.5">
                      <Heart className="w-3 h-3 fill-current" />
                      <span>{language === "kn" ? "ಹಿರಿಯರ ಆಶೀರ್ವಾದ" : "Elders' Blessings"}</span>
                    </div>
                    <h4 className="font-bold text-sm text-[#1e1b19] leading-tight truncate">
                      {language === "kn" ? "ಜನರ ಮುಕ್ತ ಸಂವಾದ" : "People's Open Dialogue"}
                    </h4>
                    <p className="text-[11px] text-[#5c403e] line-clamp-2 mt-0.5">
                      {language === "kn"
                        ? "ಗ್ರಾಮ ಪಂಚಾಯತಿ ಮಟ್ಟದಲ್ಲಿ ಜನರ ನೋವು-ನಲಿವಿಗೆ ನೇರ ಪರಿಹಾರ."
                        : "Direct solutions for citizens' concerns at Gram Panchayat level."}
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating satisfaction pill — top right of image card */}
              <div className="absolute -top-3 -right-2 sm:-right-4 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-full shadow-lg flex items-center gap-2 z-20 border border-stone-100">
                <div className="w-6 h-6 rounded-full bg-[#795900] text-white flex items-center justify-center shrink-0">
                  <ThumbsUp className="w-3.5 h-3.5" />
                </div>
                <div className="text-left leading-tight">
                  <span className="block text-xs font-bold text-[#1e1b19]">
                    {language === "kn" ? "98% ತೃಪ್ತಿಕರ ಸ್ಪಂದನೆ" : "98% Citizen Satisfaction"}
                  </span>
                  <span className="block text-[10px] text-[#5c403e]">
                    {language === "kn" ? "24/7 ಸದಾ ನಿಮ್ಮ ಸೇವೆಯಲ್ಲಿ" : "24/7 Always at your service"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
