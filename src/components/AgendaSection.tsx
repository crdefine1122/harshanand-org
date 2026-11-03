"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { 
  TrendingUp, 
  HeartHandshake, 
  GraduationCap, 
  Landmark,
  ShieldCheck,
  Scale,
  ArrowRight 
} from "lucide-react";

interface AgendaItem {
  id: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  titleKn: string;
  titleEn: string;
  descKn: string;
  descEn: string;
}

export default function AgendaSection() {
  const { language, t } = useLanguage();

  const agendaItems: AgendaItem[] = [
    {
      id: "economic-prosperity",
      icon: TrendingUp,
      titleKn: "ರೈತರ ಸಮೃದ್ಧಿ & ಅಮರಜಾ ನೀರಾವರಿ",
      titleEn: "Economic prosperity & Irrigation",
      descKn: "ಕಲಬುರಗಿಯ ತೊಗರಿ ಬೆಳೆಗಾರರಿಗೆ ಜಾಗತಿಕ ರಫ್ತು ಸಂಪರ್ಕ, ಅಮರಜಾ ನೀರಾವರಿ ಯೋಜನೆ ಮತ್ತು ಅರ್ಹರಿಗೆ ನೇರ ಬೆಳೆ ಹಾನಿ ಪರಿಹಾರ.",
      descEn: "Connecting pulse growers to global export markets, securing Amarja irrigation, and direct crop compensation.",
    },
    {
      id: "affordable-healthcare",
      icon: HeartHandshake,
      titleKn: "ತಾಲೂಕು ಆಸ್ಪತ್ರೆ & ಆರೋಗ್ಯ ಸೇವೆ",
      titleEn: "Affordable healthcare",
      descKn: "ಆಳಂದ ತಾಲೂಕು ಆಸ್ಪತ್ರೆಯನ್ನು 24 ಗಂಟೆ ತಜ್ಞ ವೈದ್ಯರೊಂದಿಗೆ ಮೇಲ್ದರ್ಜೆಗೆ ಏರಿಸುವುದು ಮತ್ತು ಗ್ರಾಮೀಣ ಆಂಬುಲೆನ್ಸ್ ಸೇವೆ.",
      descEn: "Upgrading Aland Taluk Hospital with 24/7 specialist doctors, free medicine counters, and rural ambulances.",
    },
    {
      id: "education-excellence",
      icon: GraduationCap,
      titleKn: "ಸರ್ಕಾರಿ ಶಾಲೆಗಳ ಆಧುನೀಕರಣ & ಕೌಶಲ್ಯ",
      titleEn: "Education excellence",
      descKn: "ಸರ್ಕಾರಿ ಶಾಲೆಗಳ ಹೈಟೆಕ್ ಆಧುನೀಕರಣ, ಬಡ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಗುಣಮಟ್ಟದ ಉಚಿತ ವಸತಿ ನಿಲಯ ಹಾಗೂ ಯುವ ಕೌಶಲ್ಯಾಭಿವೃದ್ಧಿ.",
      descEn: "Modernizing government schools into high-tech hubs, free student hostels, and youth skill coaching.",
    },
    {
      id: "government-reform",
      icon: Landmark,
      titleKn: "ಗುಣಮಟ್ಟದ ರಸ್ತೆ & ಆಡಳಿತ ಸುಧಾರಣೆ",
      titleEn: "Government reform & Quality roads",
      descKn: "KKRDB ಕಳಪೆ ಕಾಮಗಾರಿಗಳಿಗೆ ಮುಕ್ತಿ, ದೀರ್ಘಕಾಲ ಬಾಳಿಕೆ ಬರುವ ಗುಣಮಟ್ಟದ ಡಾಂಬರು-ಸಿಸಿ ರಸ್ತೆಗಳ ನಿರ್ಮಾಣ ಮತ್ತು ಪಾರದರ್ಶಕತೆ.",
      descEn: "Ending substandard percentage politics, building durable asphalt and CC roads, and ensuring responsive civic speed.",
    },
    {
      id: "public-safety",
      icon: ShieldCheck,
      titleKn: "ಶುದ್ಧ ಕುಡಿಯುವ ನೀರು & ಸುರಕ್ಷತೆ",
      titleEn: "Public safety & Clean water",
      descKn: "ಪ್ರತಿ ಹಳ್ಳಿಗೂ ಶುದ್ಧ ಫ್ಲೋರೈಡ್ ಮುಕ್ತ ನೀರು, ಪ್ರಮುಖ ಕೇಂದ್ರಗಳಲ್ಲಿ ಸಿಸಿಟಿವಿ ಭದ್ರತೆ ಹಾಗೂ ಸ್ತ್ರೀಶಕ್ತಿ ಸಂಘಗಳಿಗೆ ಶೂನ್ಯ ಬಡ್ಡಿ ಸಾಲ.",
      descEn: "Delivering fluoride-free tap water to every village, CCTV security networks, and zero-interest loans for women SHGs.",
    },
    {
      id: "transparency",
      icon: Scale,
      titleKn: "ಪಾರದರ್ಶಕ ಆಶ್ರಯ ಮನೆಗಳು & ಜನಸೇವೆ",
      titleEn: "Government transparency & Housing",
      descKn: "ರಾಜಕೀಯ ಹಸ್ತಕ್ಷೇಪವಿಲ್ಲದೆ ಅರ್ಹರಿಗೆ ಆಶ್ರಯ ಮನೆ ಹಂಚಿಕೆ, ಗ್ರಾಮ ಪಂಚಾಯತಿ ಡಿಜಿಟಲೀಕರಣ ಮತ್ತು 'ಜನರಿಂದ ಜನರಿಗಾಗಿ' ಸೇವೆ.",
      descEn: "Transparent allocation of Ashraya housing to genuine poor, digitalizing Gram Panchayats, and dedicated citizen service.",
    },
  ];

  return (
    <section
      id="agenda"
      className="relative z-10 bg-white text-slate-900 pt-6 sm:pt-10 lg:pt-12 pb-14 sm:pb-20 lg:pb-24"
      aria-label="Political Agenda Section"
    >
      <div className="w-full px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-20 max-w-7xl mx-auto">
        
        {/* Top Header Row (Matching Reference Screenshot) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-12">
          <div className="max-w-2xl">
            {/* Small label with dot */}
            <span className="text-xs sm:text-sm font-bold tracking-widest text-slate-800 uppercase flex items-center gap-1.5 mb-2.5">
              <span className="w-2 h-2 rounded-full bg-slate-900" />
              {language === "kn" ? "ನಮ್ಮ ಆದ್ಯತೆಗಳು" : "POLITICAL AGENDA"}
            </span>

            {/* Big Headline */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
              {language === "kn" ? (
                <>
                  ಬಲಿಷ್ಠ ಭವಿಷ್ಯಕ್ಕಾಗಿ{" "}
                  <span className="block mt-1">ನಮ್ಮ ಆದ್ಯತೆಗಳು</span>
                </>
              ) : (
                <>
                  Our priorities for a{" "}
                  <span className="block mt-1">stronger future</span>
                </>
              )}
            </h2>
          </div>

          {/* Top-Right "All Agenda ->" Pill Button */}
          <Link
            href="/initiatives"
            className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-slate-300 hover:border-slate-900 text-slate-800 hover:text-slate-950 font-semibold text-xs sm:text-sm transition-all duration-200 self-start md:self-auto group shrink-0 hover:bg-slate-50"
          >
            <span>{t("ಎಲ್ಲಾ ಆದ್ಯತೆಗಳು", "All Agenda")}</span>
            <span className="w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center transition-transform group-hover:translate-x-1 shrink-0">
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        </div>

        {/* 6 Clean Minimalist Priority Cards in 3x2 Grid (Exact Reference UI) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {agendaItems.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.id}
                className="group relative rounded-3xl bg-white border border-slate-200/90 p-7 sm:p-8 flex flex-col justify-between hover:border-slate-400 hover:shadow-xl transition-all duration-300"
              >
                <div>
                  {/* Clean Outline Line Icon */}
                  <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-center text-slate-800 group-hover:bg-slate-950 group-hover:text-amber-400 group-hover:border-slate-950 transition-all duration-300 shadow-2xs">
                    <Icon className="w-6 h-6 stroke-[1.6]" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-[22px] font-bold text-slate-900 tracking-tight mt-6 mb-2.5 group-hover:text-amber-600 transition-colors leading-snug">
                    {language === "kn" ? item.titleKn : item.titleEn}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-normal">
                    {language === "kn" ? item.descKn : item.descEn}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
