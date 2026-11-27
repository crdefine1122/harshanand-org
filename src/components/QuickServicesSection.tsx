"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import {
  FileText,
  Sprout,
  Calendar,
  BookOpen,
  ArrowRight,
  ChevronRight,
  Sparkles,
} from "lucide-react";

interface QuickServiceTheme {
  topBar: string;
  cardTint: string;
  border: string;
  iconBox: string;
  titleHover: string;
  actionText: string;
  arrowBg: string;
}

interface QuickServiceItem {
  id: string;
  num: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  titleKn: string;
  titleEn: string;
  descKn: string;
  descEn: string;
  href: string;
  actionKn: string;
  actionEn: string;
  theme: QuickServiceTheme;
}

export default function QuickServicesSection() {
  const { language } = useLanguage();

  const services: QuickServiceItem[] = [
    {
      id: "grievance",
      num: "01",
      icon: FileText,
      titleKn: "ಜನಸ್ಪಂದನ ಅರ್ಜಿ ಸಲ್ಲಿಕೆ",
      titleEn: "Citizen Grievances",
      descKn: "ಕುಂದುಕೊರತೆ ಹಾಗೂ ತುರ್ತು ಗ್ರಾಮ ಸಮಸ್ಯೆಗಳ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ ಪರಿಹಾರ ಪಡೆಯಿರಿ.",
      descEn: "Submit public grievances and local civic petitions for direct redressal.",
      href: "/portal",
      actionKn: "ಅರ್ಜಿ ಸಲ್ಲಿಸಿ",
      actionEn: "Submit Petition",
      theme: {
        topBar: "from-[#9c0019] via-[#c51628] to-[#e11d48]",
        cardTint: "from-white via-[#fffafa] to-[#fff1f2]/85",
        border: "border-[#e5bdba]/70 hover:border-[#9c0019]/50",
        iconBox: "bg-[#ffdad7]/60 text-[#9c0019] border-[#e5bdba] group-hover:bg-[#9c0019] group-hover:text-white group-hover:border-[#9c0019]",
        titleHover: "group-hover:text-[#9c0019]",
        actionText: "text-[#9c0019]",
        arrowBg: "bg-[#ffdad7]/60 text-[#9c0019] group-hover:bg-[#9c0019] group-hover:text-white",
      },
    },
    {
      id: "farmers",
      num: "02",
      icon: Sprout,
      titleKn: "ರೈತ ಸಂಪರ್ಕ & ರಫ್ತು ಸಲಹೆ",
      titleEn: "Farmer Advisory Desk",
      descKn: "ತೊಗರಿ ಬೆಂಬಲ ಬೆಲೆ, ಮಣ್ಣು ಪರೀಕ್ಷೆ ಹಾಗೂ ಜಿಐ ರಫ್ತು ನೇರ ಮಾರ್ಗದರ್ಶನ.",
      descEn: "Assistance for GI red gram export linkages, MSP, and agronomy advice.",
      href: "/farmers#enquiry",
      actionKn: "ಸಲಹಾ ವಿನಂತಿ",
      actionEn: "Farmer Advisory",
      theme: {
        topBar: "from-[#15803d] via-[#16a34a] to-[#22c55e]",
        cardTint: "from-white via-[#f9fefb] to-[#ecfdf5]/85",
        border: "border-emerald-200/80 hover:border-emerald-600/50",
        iconBox: "bg-emerald-100/80 text-emerald-800 border-emerald-200 group-hover:bg-emerald-700 group-hover:text-white group-hover:border-emerald-700",
        titleHover: "group-hover:text-emerald-800",
        actionText: "text-emerald-800",
        arrowBg: "bg-emerald-100/80 text-emerald-800 group-hover:bg-emerald-700 group-hover:text-white",
      },
    },
    {
      id: "events",
      num: "03",
      icon: Calendar,
      titleKn: "ಸಾರ್ವಜನಿಕ ಸಮಾವೇಶ & ಸಭೆಗಳು",
      titleEn: "Public Events & Rallies",
      descKn: "ಆಳಂದ ಕ್ಷೇತ್ರದ ಸಾರ್ವಜನಿಕ ಸಭೆಗಳು ಹಾಗೂ ಜನಸ್ಪಂದನ ಭೇಟಿಗಳ ವೇಳಾಪಟ್ಟಿ.",
      descEn: "Constituency town halls, grievance darshan days, and village visits.",
      href: "/events",
      actionKn: "ವೇಳಾಪಟ್ಟಿ ವೀಕ್ಷಿಸಿ",
      actionEn: "View Schedules",
      theme: {
        topBar: "from-[#d97706] via-[#f59e0b] to-[#ffc329]",
        cardTint: "from-white via-[#fffdf7] to-[#fef9e7]/90",
        border: "border-amber-200/80 hover:border-amber-500/60",
        iconBox: "bg-[#ffc329]/25 text-[#795900] border-amber-300/70 group-hover:bg-[#ffc329] group-hover:text-[#1e1b19] group-hover:border-[#ffc329]",
        titleHover: "group-hover:text-[#854d0e]",
        actionText: "text-[#854d0e]",
        arrowBg: "bg-[#ffc329]/25 text-[#795900] group-hover:bg-[#ffc329] group-hover:text-[#1e1b19]",
      },
    },
    {
      id: "articles",
      num: "04",
      icon: BookOpen,
      titleKn: "ಅಭಿವೃದ್ಧಿ ಲೇಖನಗಳು & ಮಾಧ್ಯಮ",
      titleEn: "Articles & Insights",
      descKn: "ಕ್ಷೇತ್ರದ ಸಮಗ್ರ ಪ್ರಗತಿ, ಕೃಷಿ ನೀತಿ ಹಾಗೂ ಆಳಂದ 2030 ದೂರದೃಷ್ಟಿ ವರದಿಗಳು.",
      descEn: "Constituency progress updates, agricultural policy, and press briefs.",
      href: "/articles",
      actionKn: "ಲೇಖನಗಳನ್ನು ಓದಿ",
      actionEn: "Read Articles",
      theme: {
        topBar: "from-[#853108] via-[#c2410c] to-[#ea580c]",
        cardTint: "from-white via-[#fffaf7] to-[#fff3eb]/90",
        border: "border-orange-200/80 hover:border-orange-600/50",
        iconBox: "bg-orange-100/80 text-[#853108] border-orange-200 group-hover:bg-[#9a3412] group-hover:text-white group-hover:border-[#9a3412]",
        titleHover: "group-hover:text-[#9a3412]",
        actionText: "text-[#9a3412]",
        arrowBg: "bg-orange-100/80 text-[#853108] group-hover:bg-[#9a3412] group-hover:text-white",
      },
    },
  ];

  return (
    <section
      id="quick-services"
      className="relative z-10 bg-gradient-to-br from-[#fff5ef] via-[#f9efe8] to-[#fff8f1] text-[#1e1b19] py-8 sm:py-14 lg:py-16 border-y border-[#e5bdba]/60 overflow-hidden"
      aria-label="Quick Services Section"
    >
      {/* Subtle heritage dot texture + warm saffron & crimson ambient glows */}
      <div
        className="absolute inset-0 opacity-[0.045] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#9c0019 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#ffc329]/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#9c0019]/10 blur-3xl pointer-events-none" />

      <div className="w-[95%] max-w-[1600px] mx-auto relative z-10">

        {/* Header Row — Vibrant Public-Leader Identity */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3.5 sm:gap-6 mb-6 sm:mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#9c0019]/10 border border-[#9c0019]/20 text-[11px] sm:text-xs font-bold tracking-widest text-[#9c0019] uppercase mb-2">
              <Sparkles className="w-3 h-3 text-[#c51628]" />
              <span>{language === "kn" ? "ತ್ವರಿತ ಸೇವೆಗಳು" : "QUICK SERVICES"}</span>
            </span>
            <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-[#1e1b19] tracking-tight">
              {language === "kn" ? (
                <>
                  ತ್ವರಿತ ಸೇವೆಗಳು &{" "}
                  <span className="text-[#9c0019]">ಸಾರ್ವಜನಿಕ ಸಂಪರ್ಕ</span>
                </>
              ) : (
                <>
                  Quick Services &{" "}
                  <span className="text-[#9c0019]">Direct Redirection</span>
                </>
              )}
            </h2>
            <div className="h-1 w-16 sm:w-20 rounded-full bg-gradient-to-r from-[#9c0019] via-[#c51628] to-[#ffc329] mt-2" />
          </div>

          <Link
            href="/portal"
            className="inline-flex items-center gap-2.5 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full bg-[#9c0019] hover:bg-[#c51628] text-white font-bold text-xs sm:text-sm transition-all duration-200 shrink-0 self-start sm:self-auto group cursor-pointer shadow-md shadow-red-900/20"
          >
            <span>{language === "kn" ? "ನಾಗರಿಕ ಪೋರ್ಟಲ್" : "Citizen Portal"}</span>
            <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#ffc329] text-[#1e1b19] flex items-center justify-center transition-transform group-hover:translate-x-1">
              <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            </span>
          </Link>
        </div>

        {/* 2x2 Compact Grid on Mobile & Tablet, 4 in a Single Row on Desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5 xl:gap-6">
          {services.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`group relative overflow-hidden rounded-xl sm:rounded-2xl bg-gradient-to-br ${item.theme.cardTint} border ${item.theme.border} p-3.5 sm:p-6 flex flex-col justify-between shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer`}
              >
                {/* Vibrant top accent bar */}
                <div className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${item.theme.topBar}`} />

                <div>
                  {/* Icon + Number badge row */}
                  <div className="flex items-start justify-between gap-2">
                    <div className={`w-9 h-9 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl border flex items-center justify-center transition-all duration-300 shadow-2xs ${item.theme.iconBox}`}>
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.85]" />
                    </div>
                    <span className="text-[10px] sm:text-xs font-black tracking-widest text-[#5c403e]/35 select-none">
                      {item.num}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className={`text-[13px] sm:text-lg font-bold text-[#1e1b19] tracking-tight mt-2.5 sm:mt-4 mb-1 sm:mb-1.5 transition-colors leading-snug ${item.theme.titleHover}`}>
                    {language === "kn" ? item.titleKn : item.titleEn}
                  </h3>

                  {/* Description */}
                  <p className="text-[11px] sm:text-xs text-[#5c403e] leading-snug sm:leading-relaxed font-normal line-clamp-2">
                    {language === "kn" ? item.descKn : item.descEn}
                  </p>
                </div>

                {/* Bottom Redirection Link */}
                <div className="pt-2.5 mt-2.5 sm:pt-4 sm:mt-4 border-t border-[#e9e1dd]/80 flex items-center justify-between gap-1 text-xs font-bold">
                  <span className={`text-[10px] sm:text-[11px] font-bold uppercase tracking-wider transition-colors truncate ${item.theme.actionText}`}>
                    {language === "kn" ? item.actionKn : item.actionEn}
                  </span>
                  <div className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center transition-all shrink-0 ${item.theme.arrowBg}`}>
                    <ChevronRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 transition-transform group-hover:translate-x-0.5" />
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
