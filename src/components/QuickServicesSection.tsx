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
  ChevronRight
} from "lucide-react";

interface QuickServiceItem {
  id: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  titleKn: string;
  titleEn: string;
  descKn: string;
  descEn: string;
  href: string;
  actionKn: string;
  actionEn: string;
}

export default function QuickServicesSection() {
  const { language } = useLanguage();

  const services: QuickServiceItem[] = [
    {
      id: "grievance",
      icon: FileText,
      titleKn: "ಜನಸ್ಪಂದನ ಅರ್ಜಿ ಸಲ್ಲಿಕೆ",
      titleEn: "Citizen Grievances",
      descKn: "ಕುಂದುಕೊರತೆ ಹಾಗೂ ತುರ್ತು ಗ್ರಾಮ ಸಮಸ್ಯೆಗಳ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ ಪರಿಹಾರ ಪಡೆಯಿರಿ.",
      descEn: "Submit public grievances and local civic petitions for direct redressal.",
      href: "/portal",
      actionKn: "ಅರ್ಜಿ ಸಲ್ಲಿಸಿ",
      actionEn: "Submit Petition",
    },
    {
      id: "farmers",
      icon: Sprout,
      titleKn: "ರೈತ ಸಂಪರ್ಕ & ರಫ್ತು ಸಲಹೆ",
      titleEn: "Farmer Advisory Desk",
      descKn: "ತೊಗರಿ ಬೆಂಬಲ ಬೆಲೆ, ಮಣ್ಣು ಪರೀಕ್ಷೆ ಹಾಗೂ ಜಿಐ ರಫ್ತು ನೇರ ಮಾರ್ಗದರ್ಶನ.",
      descEn: "Assistance for GI red gram export linkages, MSP, and agronomy advice.",
      href: "/farmers#enquiry",
      actionKn: "ಸಲಹಾ ವಿನಂತಿ",
      actionEn: "Farmer Advisory",
    },
    {
      id: "events",
      icon: Calendar,
      titleKn: "ಸಾರ್ವಜನಿಕ ಸಮಾವೇಶ & ಸಭೆಗಳು",
      titleEn: "Public Events & Rallies",
      descKn: "ಆಳಂದ ಕ್ಷೇತ್ರದ ಸಾರ್ವಜನಿಕ ಸಭೆಗಳು ಹಾಗೂ ಜನಸ್ಪಂದನ ಭೇಟಿಗಳ ವೇಳಾಪಟ್ಟಿ.",
      descEn: "Constituency town halls, grievance darshan days, and village visits.",
      href: "/events",
      actionKn: "ವೇಳಾಪಟ್ಟಿ ವೀಕ್ಷಿಸಿ",
      actionEn: "View Schedules",
    },
    {
      id: "articles",
      icon: BookOpen,
      titleKn: "ಅಭಿವೃದ್ಧಿ ಲೇಖನಗಳು & ಮಾಧ್ಯಮ",
      titleEn: "Articles & Insights",
      descKn: "ಕ್ಷೇತ್ರದ ಸಮಗ್ರ ಪ್ರಗತಿ, ಕೃಷಿ ನೀತಿ ಹಾಗೂ ಆಳಂದ 2030 ದೂರದೃಷ್ಟಿ ವರದಿಗಳು.",
      descEn: "Constituency progress updates, agricultural policy, and press briefs.",
      href: "/articles",
      actionKn: "ಲೇಖನಗಳನ್ನು ಓದಿ",
      actionEn: "Read Articles",
    },
  ];

  return (
    <section
      id="quick-services"
      className="relative z-10 bg-[#fafbfc] text-slate-900 py-7 sm:py-14 lg:py-16 border-b border-slate-200/80"
      aria-label="Quick Services Section"
    >
      <div className="w-full px-3 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-20 max-w-7xl mx-auto">
        
        {/* Header Row — Simple, Clean and Compact */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 mb-5 sm:mb-9">
          <div>
            <span className="text-[11px] sm:text-sm font-bold tracking-widest text-slate-800 uppercase flex items-center gap-1.5 mb-1 sm:mb-1.5">
              <span className="w-2 h-2 rounded-full bg-red-600" />
              {language === "kn" ? "ತ್ವರಿತ ಸೇವೆಗಳು" : "QUICK SERVICES"}
            </span>
            <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              {language === "kn" ? "ತ್ವರಿತ ಸೇವೆಗಳು & ಸಾರ್ವಜನಿಕ ಸಂಪರ್ಕ" : "Quick Services & Direct Redirection"}
            </h2>
          </div>

          <Link
            href="/portal"
            className="inline-flex items-center gap-2 sm:gap-2.5 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full border border-slate-300 hover:border-slate-900 text-slate-800 hover:text-slate-950 font-semibold text-xs sm:text-sm transition-all duration-200 shrink-0 self-start sm:self-auto group cursor-pointer hover:bg-white shadow-2xs"
          >
            <span>{language === "kn" ? "ನಾಗರಿಕ ಪೋರ್ಟಲ್" : "Citizen Portal"}</span>
            <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-slate-900 text-white flex items-center justify-center transition-transform group-hover:translate-x-1">
              <ArrowRight className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
            </span>
          </Link>
        </div>

        {/* 2x2 Compact Grid on Mobile & Tablet, 4 in a Single Row on Desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5">
          {services.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.id}
                href={item.href}
                className="group relative rounded-xl sm:rounded-2xl bg-white border border-slate-200/90 p-3.5 sm:p-6 flex flex-col justify-between hover:border-slate-400 hover:shadow-lg transition-all duration-300 cursor-pointer"
              >
                <div>
                  {/* Compact Icon */}
                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-center text-slate-800 group-hover:bg-slate-950 group-hover:text-amber-400 group-hover:border-slate-950 transition-all duration-300 shadow-2xs">
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.75]" />
                  </div>

                  {/* Title */}
                  <h3 className="text-[13px] sm:text-lg font-bold text-slate-900 tracking-tight mt-2.5 sm:mt-4 mb-1 sm:mb-1.5 group-hover:text-red-700 transition-colors leading-snug">
                    {language === "kn" ? item.titleKn : item.titleEn}
                  </h3>

                  {/* Description */}
                  <p className="text-[11px] sm:text-xs text-slate-500 leading-snug sm:leading-relaxed font-normal line-clamp-2">
                    {language === "kn" ? item.descKn : item.descEn}
                  </p>
                </div>

                {/* Bottom Redirection Link */}
                <div className="pt-2.5 mt-2.5 sm:pt-4 sm:mt-4 border-t border-slate-100 flex items-center justify-between gap-1 text-xs font-bold text-slate-700 group-hover:text-slate-950">
                  <span className="text-[10px] sm:text-[11px] font-semibold text-slate-400 uppercase tracking-wider group-hover:text-red-600 transition-colors truncate">
                    {language === "kn" ? item.actionKn : item.actionEn}
                  </span>
                  <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-slate-100 group-hover:bg-red-600 group-hover:text-white flex items-center justify-center transition-all shrink-0">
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
