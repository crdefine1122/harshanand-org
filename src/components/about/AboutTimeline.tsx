"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

interface Milestone {
  year: string;
  titleKn: string;
  titleEn: string;
  descriptionKn: string;
  descriptionEn: string;
  imageLabelKn: string;
  imageLabelEn: string;
  imageUrl: string;
  dotColor: string;
}

export default function AboutTimeline() {
  const { language } = useLanguage();

  const milestones: Milestone[] = [
    {
      year: "ಪರಂಪರೆ",
      titleKn: "ರಾಜಕೀಯ ಪರಂಪರೆ ಮತ್ತು ಯುವ ನಾಯಕತ್ವ",
      titleEn: "Political Legacy & Youth Organization",
      descriptionKn:
        "ಹಿರಿಯ ನಾಯಕ ಹಾಗೂ ಆಳಂದದ ಮಾಜಿ ಶಾಸಕರಾದ ಸುಭಾಷ್ ಆರ್. ಗುತ್ತೇದಾರ್ ಅವರ ರಾಜಕೀಯ ಮಾರ್ಗದರ್ಶನದಲ್ಲಿ ಬೆಳೆದು, ಯುವ ಮೋರ್ಚಾ ಹಾಗೂ ಸಾಮಾಜಿಕ ಸಂಘಟನೆಯಲ್ಲಿ ಮುಂಚೂಣಿಗೆ ಬಂದರು.",
      descriptionEn:
        "Growing under the guidance of former MLA Subhash R. Guttedar, actively organizing youth forces and constituency-wide social outreach.",
      imageLabelKn: "ಆಳಂದ ಯುವ ಸಂಘಟನೆ ಮತ್ತು ಸಾರ್ವಜನಿಕ ಭೇಟಿ",
      imageLabelEn: "Youth mobilization and constituency community visits",
      imageUrl: "/images/townhall-aland.jpg",
      dotColor: "bg-[#b91c1c] ring-red-100",
    },
    {
      year: "ಹ್ಯಾಟ್ರಿಕ್ ಜಯ",
      titleKn: "ಆಳಂದ ಜಿಲ್ಲಾ ಪಂಚಾಯತ್ ಸತತ 3 ಬಾರಿ ಗೆಲುವು",
      titleEn: "Hat-trick Win in District Panchayat Elections",
      descriptionKn:
        "ಆಳಂದ ಜಿಲ್ಲಾ ಪಂಚಾಯತ್ ಚುನಾವಣೆಯಲ್ಲಿ ಜನಸಾಮಾನ್ಯರ ಪ್ರೀತಿ-ವಿಶ್ವಾಸದಿಂದ ಸತತವಾಗಿ 3 ಬಾರಿ ವಿಜಯ ಸಾಧಿಸಿ, ಹ್ಯಾಟ್ರಿಕ್ ಗೆಲುವಿನ ಮೂಲಕ ಅಭಿವೃದ್ಧಿ ಕಾಮಗಾರಿಗಳ ನೇತೃತ್ವ ವಹಿಸಿದರು.",
      descriptionEn:
        "Achieved a historic hat-trick victory by winning the Aland District Panchayat elections three consecutive times with sweeping citizen support.",
      imageLabelKn: "ಜಿಲ್ಲಾ ಪಂಚಾಯತ್ ಸಾರ್ವಜನಿಕ ಸಭೆ",
      imageLabelEn: "District Panchayat citizen review and community assemblies",
      imageUrl: "/images/tur-dal-farms.jpg",
      dotColor: "bg-[#b91c1c] ring-red-100",
    },
    {
      year: "ಜನಸೇವೆ",
      titleKn: "ಎಸ್.ಆರ್.ಜಿ ಫೌಂಡೇಶನ್ & ಭಾರತ್ ವಿಕಾಸ್ ಅಕಾಡೆಮಿ",
      titleEn: "SRG Foundation & Bharat Vikas Academy",
      descriptionKn:
        "ತಾಲ್ಲೂಕಿನ ಬಡ ಹೆಣ್ಣುಮಗಳ ಓಪನ್ ಹಾರ್ಟ್ ಸರ್ಜರಿಗೆ ₹2.5 ಲಕ್ಷ ನೆರವು, ಉಚಿತ ಆರೋಗ್ಯ ಶಿಬಿರಗಳು ಮತ್ತು 'ಸರ್ಕಾರಿ ಸೇವೆ ಮನೆ ಬಾಗಿಲಿಗೆ' ಯೋಜನೆಗಳ ಮೂಲಕ ಜನಸೇವೆ.",
      descriptionEn:
        "Provided ₹2,50,000 full aid for girl child open-heart surgery, regular blood donation drives, and doorstep delivery of public welfare programs.",
      imageLabelKn: "ಉಚಿತ ಆರೋಗ್ಯ ಮತ್ತು ಶೈಕ್ಷಣಿಕ ಶಿಬಿರಗಳು",
      imageLabelEn: "Free medical assistance and rural education camps",
      imageUrl: "/images/health-camp.jpg",
      dotColor: "bg-[#b91c1c] ring-red-100",
    },
    {
      year: "ಹೋರಾಟ & ಪ್ರಶಸ್ತಿ",
      titleKn: "ರೈತರ ಪರ ಹೋರಾಟ & ಕರ್ನಾಟಕ ಟಿವಿ ಲೀಡರ್ ಅವಾರ್ಡ್",
      titleEn: "Farmer Rights & Karnataka TV Leader Award",
      descriptionKn:
        "ಅಮರ್ಜಾ ಅಣೆಕಟ್ಟು ಕಬ್ಬು ಬೆಳೆಗಾರರ ಬಾಕಿ ಹಣ ಪಾವತಿ ಮತ್ತು ಕಳಪೆ ರಸ್ತೆಗಳ ವಿರುದ್ಧ ಹೋರಾಟ. ಇವರ ಯುವ ನಾಯಕತ್ವ ಗುರುತಿಸಿ 'ಕರ್ನಾಟಕ ಟಿವಿ ಲೀಡರ್ ಅವಾರ್ಡ್ (ಜನಮೆಚ್ಚಿದ ಯುವನಾಯಕ)' ಪ್ರಶಸ್ತಿ ಗೌರವ.",
      descriptionEn:
        "Championed sugarcane farmers in Amarja dam region and opposed poor road construction. Honored with Karnataka TV Leader Award for outstanding leadership.",
      imageLabelKn: "ಪ್ರಜಾ ಹೋರಾಟ ಮತ್ತು ಜನಮೆಚ್ಚಿದ ಯುವನಾಯಕ ಪ್ರಶಸ್ತಿ",
      imageLabelEn: "Public movements and State Youth Leader recognition",
      imageUrl: "/images/public-rally.jpg",
      dotColor: "bg-emerald-600 ring-emerald-100",
    },
  ];

  return (
    <section 
      className="bg-white text-slate-900 py-16 sm:py-24 lg:py-28 border-b border-slate-100"
      aria-label="Our History and Journey Timeline"
    >
      <div className="w-full px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-20 max-w-7xl mx-auto">
        
        {/* =========================================================
            HEADER (Exact Reference Screenshot 2)
            ========================================================= */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <span className="text-xs sm:text-sm font-bold tracking-widest text-slate-800 uppercase flex items-center justify-center gap-1.5 mb-3">
            <span className="w-2 h-2 rounded-full bg-[#b91c1c]" />
            {language === "kn" ? "ನಮ್ಮ ಇತಿಹಾಸ" : "OUR HISTORY"}
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            {language === "kn" 
              ? "ನಾಯಕತ್ವ ಮತ್ತು ಪ್ರಗತಿಯ ಸಾರ್ಥಕ ಹೆಜ್ಜೆಗಳು" 
              : "A journey of leadership and progress"}
          </h2>
        </div>

        {/* =========================================================
            TIMELINE CONTENT:
            Desktop: Alternating zigzag [Left <-> Right] around center line
            Mobile: Clean stacked Image -> Text per milestone
            ========================================================= */}
        <div className="relative">

          {/* Desktop Central Continuous Vertical Line */}
          <div className="hidden lg:block absolute left-1/2 top-8 bottom-16 w-[2px] bg-gradient-to-b from-[#9c0019]/30 via-[#e5bdba] to-[#ffc329]/50 -translate-x-1/2 z-0" />

          {/* Timeline Milestones List */}
          <div className="space-y-16 sm:space-y-20 lg:space-y-24">
            {milestones.map((milestone, idx) => {
              const isReversed = idx % 2 === 1;

              return (
                <div
                  key={idx}
                  className="relative lg:grid lg:grid-cols-11 lg:gap-8 xl:gap-10 items-center"
                >
                  {/* IMAGE BLOCK (Alternates Left on even rows, Right on odd rows on Desktop) */}
                  <div
                    className={`lg:col-span-5 mb-6 lg:mb-0 ${
                      isReversed ? "lg:order-3" : "lg:order-1"
                    }`}
                  >
                    <div className="relative w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg border border-[#e5bdba]/70 bg-[#fff8f5] group hover:shadow-xl transition-all duration-300">
                      <img
                        src={milestone.imageUrl}
                        alt={
                          language === "kn"
                            ? milestone.imageLabelKn
                            : milestone.imageLabelEn
                        }
                        className="w-full h-[220px] sm:h-[280px] lg:h-[300px] object-cover group-hover:scale-105 transition-transform duration-500 rounded-2xl sm:rounded-3xl"
                      />

                      {/* Corner Tag */}
                      <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm border border-[#e5bdba]/80 text-xs font-bold text-[#9c0019] shadow-sm">
                        {milestone.year}
                      </div>
                    </div>
                  </div>

                  {/* CENTER: Timeline Dot & Connecting Node */}
                  <div className="hidden lg:flex lg:col-span-1 lg:order-2 justify-center relative z-10">
                    <div
                      className={`w-5 h-5 rounded-full ${milestone.dotColor} ring-8 shadow-md flex items-center justify-center transition-transform hover:scale-125`}
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-white" />
                    </div>
                  </div>

                  {/* TEXT BLOCK (Alternates Right on even rows, Left on odd rows on Desktop) */}
                  <div
                    className={`lg:col-span-5 flex flex-col justify-center space-y-2 sm:space-y-3 ${
                      isReversed
                        ? "lg:order-1 lg:text-right lg:items-end lg:pr-4"
                        : "lg:order-3 lg:text-left lg:items-start lg:pl-4"
                    }`}
                  >
                    {/* Big Year / Era Heading */}
                    <div className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#9c0019]/25 tracking-tight leading-none">
                      {milestone.year}
                    </div>

                    {/* Milestone Title */}
                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#1e1b19] tracking-tight pt-1">
                      {language === "kn" ? milestone.titleKn : milestone.titleEn}
                    </h3>

                    {/* Milestone Description */}
                    <p className="text-[#5c403e] text-sm sm:text-base lg:text-[1.05rem] leading-relaxed max-w-xl">
                      {language === "kn"
                        ? milestone.descriptionKn
                        : milestone.descriptionEn}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}

