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
  ArrowRight,
  ChevronRight,
} from "lucide-react";

interface AgendaTheme {
  topBar: string;
  cardTint: string;
  border: string;
  iconBox: string;
  titleHover: string;
  actionText: string;
  arrowBg: string;
}

interface AgendaItem {
  id: string;
  num: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  titleKn: string;
  titleEn: string;
  descKn: string;
  descEn: string;
  actionKn: string;
  actionEn: string;
  theme: AgendaTheme;
}

export default function AgendaSection() {
  const { language, t } = useLanguage();

  const agendaItems: AgendaItem[] = [
    {
      id: "economic-prosperity",
      num: "01",
      icon: TrendingUp,
      titleKn: "ರೈತರ ಸಮೃದ್ಧಿ & ಅಮರಜಾ ನೀರಾವರಿ",
      titleEn: "Economic prosperity & Irrigation",
      descKn: "ಆಳಂದದ ತೊಗರಿ ಬೆಳೆಗಾರರಿಗೆ ಜಾಗತಿಕ ರಫ್ತು ಸಂಪರ್ಕ, ಅಮರಜಾ ನೀರಾವರಿ ಯೋಜನೆ ಮತ್ತು ಅರ್ಹರಿಗೆ ನೇರ ಬೆಳೆ ಹಾನಿ ಪರಿಹಾರ.",
      descEn: "Connecting pulse growers to global export markets, securing Amarja irrigation, and direct crop compensation.",
      actionKn: "ಯೋಜನೆ ವೀಕ್ಷಿಸಿ",
      actionEn: "View Priority",
      theme: {
        topBar: "from-[#9c0019] via-[#c51628] to-[#e11d48]",
        cardTint: "from-white via-[#fffafa] to-[#fff1f2]/85",
        border: "border-[#e5bdba]/70 hover:border-[#9c0019]/50",
        iconBox:
          "bg-[#ffdad7]/60 text-[#9c0019] border-[#e5bdba] group-hover:bg-[#9c0019] group-hover:text-white group-hover:border-[#9c0019]",
        titleHover: "group-hover:text-[#9c0019]",
        actionText: "text-[#9c0019]",
        arrowBg:
          "bg-[#ffdad7]/60 text-[#9c0019] group-hover:bg-[#9c0019] group-hover:text-white",
      },
    },
    {
      id: "affordable-healthcare",
      num: "02",
      icon: HeartHandshake,
      titleKn: "ತಾಲೂಕು ಆಸ್ಪತ್ರೆ & ಆರೋಗ್ಯ ಸೇವೆ",
      titleEn: "Affordable healthcare",
      descKn: "ಆಳಂದ ತಾಲೂಕು ಆಸ್ಪತ್ರೆಯನ್ನು 24 ಗಂಟೆ ತಜ್ಞ ವೈದ್ಯರೊಂದಿಗೆ ಮೇಲ್ದರ್ಜೆಗೆ ಏರಿಸುವುದು ಮತ್ತು ಗ್ರಾಮೀಣ ಆಂಬುಲೆನ್ಸ್ ಸೇವೆ.",
      descEn: "Upgrading Aland Taluk Hospital with 24/7 specialist doctors, free medicine counters, and rural ambulances.",
      actionKn: "ಆರೋಗ್ಯ ಸೇವೆ",
      actionEn: "View Priority",
      theme: {
        topBar: "from-[#15803d] via-[#16a34a] to-[#22c55e]",
        cardTint: "from-white via-[#f9fefb] to-[#ecfdf5]/85",
        border: "border-emerald-200/80 hover:border-emerald-600/50",
        iconBox:
          "bg-emerald-100/80 text-emerald-800 border-emerald-200 group-hover:bg-emerald-700 group-hover:text-white group-hover:border-emerald-700",
        titleHover: "group-hover:text-emerald-800",
        actionText: "text-emerald-800",
        arrowBg:
          "bg-emerald-100/80 text-emerald-800 group-hover:bg-emerald-700 group-hover:text-white",
      },
    },
    {
      id: "education-excellence",
      num: "03",
      icon: GraduationCap,
      titleKn: "ಸರ್ಕಾರಿ ಶಾಲೆಗಳ ಆಧುನೀಕರಣ & ಕೌಶಲ್ಯ",
      titleEn: "Education excellence",
      descKn: "ಸರ್ಕಾರಿ ಶಾಲೆಗಳ ಹೈಟೆಕ್ ಆಧುನೀಕರಣ, ಬಡ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಗುಣಮಟ್ಟದ ಉಚಿತ ವಸತಿ ನಿಲಯ ಹಾಗೂ ಯುವ ಕೌಶಲ್ಯಾಭಿವೃದ್ಧಿ.",
      descEn: "Modernizing government schools into high-tech hubs, free student hostels, and youth skill coaching.",
      actionKn: "ಶಿಕ್ಷಣ ಗುರಿ",
      actionEn: "View Priority",
      theme: {
        topBar: "from-[#d97706] via-[#f59e0b] to-[#ffc329]",
        cardTint: "from-white via-[#fffdf7] to-[#fef9e7]/90",
        border: "border-amber-200/80 hover:border-amber-500/60",
        iconBox:
          "bg-[#ffc329]/25 text-[#795900] border-amber-300/70 group-hover:bg-[#ffc329] group-hover:text-[#1e1b19] group-hover:border-[#ffc329]",
        titleHover: "group-hover:text-[#854d0e]",
        actionText: "text-[#854d0e]",
        arrowBg:
          "bg-[#ffc329]/25 text-[#795900] group-hover:bg-[#ffc329] group-hover:text-[#1e1b19]",
      },
    },
    {
      id: "government-reform",
      num: "04",
      icon: Landmark,
      titleKn: "ಗುಣಮಟ್ಟದ ರಸ್ತೆ & ಆಡಳಿತ ಸುಧಾರಣೆ",
      titleEn: "Government reform & Quality roads",
      descKn: "KKRDB ಕಳಪೆ ಕಾಮಗಾರಿಗಳಿಗೆ ಮುಕ್ತಿ, ದೀರ್ಘಕಾಲ ಬಾಳಿಕೆ ಬರುವ ಗುಣಮಟ್ಟದ ಡಾಂಬರು-ಸಿಸಿ ರಸ್ತೆಗಳ ನಿರ್ಮಾಣ ಮತ್ತು ಪಾರದರ್ಶಕತೆ.",
      descEn: "Ending substandard percentage politics, building durable asphalt and CC roads, and ensuring responsive civic speed.",
      actionKn: "ಮೂಲಸೌಕರ್ಯ",
      actionEn: "View Priority",
      theme: {
        topBar: "from-[#853108] via-[#c2410c] to-[#ea580c]",
        cardTint: "from-white via-[#fffaf7] to-[#fff3eb]/90",
        border: "border-orange-200/80 hover:border-orange-600/50",
        iconBox:
          "bg-orange-100/80 text-[#853108] border-orange-200 group-hover:bg-[#9a3412] group-hover:text-white group-hover:border-[#9a3412]",
        titleHover: "group-hover:text-[#9a3412]",
        actionText: "text-[#9a3412]",
        arrowBg:
          "bg-orange-100/80 text-[#853108] group-hover:bg-[#9a3412] group-hover:text-white",
      },
    },
    {
      id: "public-safety",
      num: "05",
      icon: ShieldCheck,
      titleKn: "ಶುದ್ಧ ಕುಡಿಯುವ ನೀರು & ಸುರಕ್ಷತೆ",
      titleEn: "Public safety & Clean water",
      descKn: "ಪ್ರತಿ ಹಳ್ಳಿಗೂ ಶುದ್ಧ ಫ್ಲೋರೈಡ್ ಮುಕ್ತ ನೀರು, ಪ್ರಮುಖ ಕೇಂದ್ರಗಳಲ್ಲಿ ಸಿಸಿಟಿವಿ ಭದ್ರತೆ ಹಾಗೂ ಸ್ತ್ರೀಶಕ್ತಿ ಸಂಘಗಳಿಗೆ ಶೂನ್ಯ ಬಡ್ಡಿ ಸಾಲ.",
      descEn: "Delivering fluoride-free tap water to every village, CCTV security networks, and zero-interest loans for women SHGs.",
      actionKn: "ನೀರು & ಭದ್ರತೆ",
      actionEn: "View Priority",
      theme: {
        topBar: "from-[#1d4ed8] via-[#2563eb] to-[#3b82f6]",
        cardTint: "from-white via-[#f8fbff] to-[#eff6ff]/90",
        border: "border-blue-200/80 hover:border-blue-600/50",
        iconBox:
          "bg-blue-100/80 text-blue-800 border-blue-200 group-hover:bg-blue-700 group-hover:text-white group-hover:border-blue-700",
        titleHover: "group-hover:text-blue-800",
        actionText: "text-blue-800",
        arrowBg:
          "bg-blue-100/80 text-blue-800 group-hover:bg-blue-700 group-hover:text-white",
      },
    },
    {
      id: "transparency",
      num: "06",
      icon: Scale,
      titleKn: "ಪಾರದರ್ಶಕ ಆಶ್ರಯ ಮನೆಗಳು & ಜನಸೇವೆ",
      titleEn: "Government transparency & Housing",
      descKn: "ರಾಜಕೀಯ ಹಸ್ತಕ್ಷೇಪವಿಲ್ಲದೆ ಅರ್ಹರಿಗೆ ಆಶ್ರಯ ಮನೆ ಹಂಚಿಕೆ, ಗ್ರಾಮ ಪಂಚಾಯತಿ ಡಿಜಿಟಲೀಕರಣ ಮತ್ತು 'ಜನರಿಂದ ಜನರಿಗಾಗಿ' ಸೇವೆ.",
      descEn: "Transparent allocation of Ashraya housing to genuine poor, digitalizing Gram Panchayats, and dedicated citizen service.",
      actionKn: "ಪಾರದರ್ಶಕತೆ",
      actionEn: "View Priority",
      theme: {
        topBar: "from-[#6d28d9] via-[#7c3aed] to-[#9333ea]",
        cardTint: "from-white via-[#fcfaff] to-[#f5f3ff]/90",
        border: "border-violet-200/80 hover:border-violet-600/50",
        iconBox:
          "bg-violet-100/80 text-violet-800 border-violet-200 group-hover:bg-violet-700 group-hover:text-white group-hover:border-violet-700",
        titleHover: "group-hover:text-violet-800",
        actionText: "text-violet-800",
        arrowBg:
          "bg-violet-100/80 text-violet-800 group-hover:bg-violet-700 group-hover:text-white",
      },
    },
  ];

  return (
    <section
      id="agenda"
      className="relative z-10 bg-white text-[#1e1b19] pt-6 sm:pt-10 lg:pt-12 pb-14 sm:pb-20 lg:pb-24"
      aria-label="Our Priorities Section"
    >
      <div className="w-[95%] max-w-[1600px] mx-auto">

        {/* Top Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-12">
          <div className="max-w-2xl">
            {/* Big Headline */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1e1b19] tracking-tight leading-[1.15]">
              {language === "kn" ? (
                <>
                  ಬಲಿಷ್ಠ ಭವಿಷ್ಯಕ್ಕಾಗಿ{" "}
                  <span className="block mt-1 text-[#9c0019]">ನಮ್ಮ ಆದ್ಯತೆಗಳು</span>
                </>
              ) : (
                <>
                  Our priorities for a{" "}
                  <span className="block mt-1 text-[#9c0019]">stronger future</span>
                </>
              )}
            </h2>
            <div className="h-1 w-16 sm:w-20 rounded-full bg-gradient-to-r from-[#9c0019] via-[#c51628] to-[#ffc329] mt-3" />
          </div>

          {/* Top-Right "All Agenda ->" Pill Button */}
          <Link
            href="/initiatives"
            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#9c0019] hover:bg-[#c51628] text-white font-bold text-xs sm:text-sm transition-all duration-200 self-start md:self-auto group shrink-0 shadow-md shadow-red-900/20"
          >
            <span>{t("ಎಲ್ಲಾ ಆದ್ಯತೆಗಳು", "All Agenda")}</span>
            <span className="w-6 h-6 rounded-full bg-[#ffc329] text-[#1e1b19] flex items-center justify-center transition-transform group-hover:translate-x-1 shrink-0">
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        </div>

        {/* 6 Priority Cards Styled Like Quick Services & Direct Redirection */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {agendaItems.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.id}
                href="/initiatives"
                className={`group relative overflow-hidden rounded-xl sm:rounded-2xl bg-gradient-to-br ${item.theme.cardTint} border ${item.theme.border} p-5 sm:p-6 flex flex-col justify-between shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer`}
              >
                {/* Vibrant top accent bar */}
                <div className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${item.theme.topBar}`} />

                <div>
                  {/* Icon + Number badge row */}
                  <div className="flex items-start justify-between gap-2">
                    <div
                      className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl border flex items-center justify-center transition-all duration-300 shadow-2xs ${item.theme.iconBox}`}
                    >
                      <Icon className="w-5 h-5 stroke-[1.85]" />
                    </div>
                    <span className="text-[11px] sm:text-xs font-black tracking-widest text-[#5c403e]/35 select-none">
                      {item.num}
                    </span>
                  </div>

                  {/* Title */}
                  <h3
                    className={`text-lg sm:text-xl font-bold text-[#1e1b19] tracking-tight mt-4 mb-2 transition-colors leading-snug ${item.theme.titleHover}`}
                  >
                    {language === "kn" ? item.titleKn : item.titleEn}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-[#5c403e] leading-relaxed font-normal">
                    {language === "kn" ? item.descKn : item.descEn}
                  </p>
                </div>

                {/* Bottom Action Link Strip */}
                <div className="pt-3.5 mt-4 border-t border-[#e9e1dd]/80 flex items-center justify-between gap-1 text-xs font-bold">
                  <span
                    className={`text-[11px] font-bold uppercase tracking-wider transition-colors truncate ${item.theme.actionText}`}
                  >
                    {language === "kn" ? item.actionKn : item.actionEn}
                  </span>
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center transition-all shrink-0 ${item.theme.arrowBg}`}
                  >
                    <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

      </div>
    </section>
  );
}
