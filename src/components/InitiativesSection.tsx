"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/context/LanguageContext";
import type {
  InitiativeItemCms,
  InitiativesCmsBundle,
} from "@/lib/initiatives-cms-defaults";
import {
  TrendingUp,
  HeartPulse,
  GraduationCap,
  Landmark,
  Building2,
  Droplets,
  SunMedium,
  Briefcase,
  ShieldAlert,
  Scale,
  Sprout,
  Users,
  ArrowRight,
  Phone,
  CheckCircle2,
  Calendar,
  Sparkles,
  Home,
  ChevronRight,
  X,
} from "lucide-react";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  TrendingUp,
  HeartPulse,
  GraduationCap,
  Landmark,
  Building2,
  Droplets,
  SunMedium,
  Briefcase,
  ShieldAlert,
  Scale,
  Sprout,
  Users,
};

const THEME_CONFIG: Record<
  string,
  {
    topBar: string;
    cardBg: string;
    border: string;
    headerBand: string;
    iconOrb: string;
    badge: string;
    hoverTitle: string;
    statusDot: string;
  }
> = {
  crimson: {
    topBar: "from-[#9c0019] via-[#c51628] to-[#e11d48]",
    cardBg: "from-white via-[#fffafa] to-[#fff1f2]/85",
    border: "border-[#e5bdba]/75 hover:border-[#9c0019]/50",
    headerBand: "from-[#9c0019]/10 via-[#ffdad7]/40 to-transparent",
    iconOrb: "bg-gradient-to-br from-[#9c0019] to-[#c51628] text-white shadow-red-900/20",
    badge: "bg-[#ffdad7]/70 text-[#9c0019] border-[#e5bdba]",
    hoverTitle: "group-hover:text-[#9c0019]",
    statusDot: "bg-[#9c0019]",
  },
  emerald: {
    topBar: "from-[#15803d] via-[#16a34a] to-[#22c55e]",
    cardBg: "from-white via-[#f9fefb] to-[#ecfdf5]/85",
    border: "border-emerald-200/80 hover:border-emerald-600/50",
    headerBand: "from-emerald-100/70 via-emerald-50/40 to-transparent",
    iconOrb: "bg-gradient-to-br from-[#15803d] to-[#16a34a] text-white shadow-emerald-900/20",
    badge: "bg-emerald-100/80 text-emerald-900 border-emerald-200",
    hoverTitle: "group-hover:text-emerald-800",
    statusDot: "bg-emerald-600",
  },
  saffron: {
    topBar: "from-[#d97706] via-[#f59e0b] to-[#ffc329]",
    cardBg: "from-white via-[#fffdf7] to-[#fef9e7]/90",
    border: "border-amber-200/80 hover:border-amber-500/60",
    headerBand: "from-[#ffc329]/25 via-amber-50/50 to-transparent",
    iconOrb: "bg-gradient-to-br from-[#d97706] to-[#ffc329] text-[#1e1b19] shadow-amber-900/15",
    badge: "bg-[#ffc329]/25 text-[#795900] border-amber-300/70",
    hoverTitle: "group-hover:text-[#854d0e]",
    statusDot: "bg-[#d97706]",
  },
  terracotta: {
    topBar: "from-[#853108] via-[#c2410c] to-[#ea580c]",
    cardBg: "from-white via-[#fffaf7] to-[#fff3eb]/90",
    border: "border-orange-200/80 hover:border-orange-600/50",
    headerBand: "from-orange-100/70 via-orange-50/40 to-transparent",
    iconOrb: "bg-gradient-to-br from-[#853108] to-[#c2410c] text-white shadow-orange-900/20",
    badge: "bg-orange-100/80 text-[#853108] border-orange-200",
    hoverTitle: "group-hover:text-[#9a3412]",
    statusDot: "bg-[#c2410c]",
  },
  blue: {
    topBar: "from-[#1d4ed8] via-[#2563eb] to-[#3b82f6]",
    cardBg: "from-white via-[#f8fbff] to-[#eff6ff]/90",
    border: "border-blue-200/80 hover:border-blue-600/50",
    headerBand: "from-blue-100/70 via-blue-50/40 to-transparent",
    iconOrb: "bg-gradient-to-br from-[#1d4ed8] to-[#2563eb] text-white shadow-blue-900/20",
    badge: "bg-blue-100/80 text-blue-900 border-blue-200",
    hoverTitle: "group-hover:text-blue-800",
    statusDot: "bg-blue-600",
  },
  violet: {
    topBar: "from-[#6d28d9] via-[#7c3aed] to-[#9333ea]",
    cardBg: "from-white via-[#fcfaff] to-[#f5f3ff]/90",
    border: "border-violet-200/80 hover:border-violet-600/50",
    headerBand: "from-violet-100/70 via-violet-50/40 to-transparent",
    iconOrb: "bg-gradient-to-br from-[#6d28d9] to-[#7c3aed] text-white shadow-violet-900/20",
    badge: "bg-violet-100/80 text-violet-900 border-violet-200",
    hoverTitle: "group-hover:text-violet-800",
    statusDot: "bg-violet-600",
  },
};

export default function InitiativesSection({
  initialData,
}: {
  initialData: InitiativesCmsBundle;
}) {
  const { language } = useLanguage();
  const { settings, items } = initialData;
  const [activeTab, setActiveTab] = useState<string>("all");
  const [selectedItem, setSelectedItem] = useState<InitiativeItemCms | null>(null);

  const filterTabs = [
    { id: "all", labelKn: "ಎಲ್ಲಾ ಯೋಜನೆಗಳು", labelEn: "All Initiatives" },
    { id: "economy", labelKn: "ಆರ್ಥಿಕತೆ & ರೈತರು", labelEn: "Economy & Farmers" },
    { id: "infrastructure", labelKn: "ಮೂಲಸೌಕರ್ಯ & ನೀರು", labelEn: "Infrastructure" },
    { id: "education", labelKn: "ಶಿಕ್ಷಣ & ಯುವಜನತೆ", labelEn: "Education & Youth" },
    { id: "health", labelKn: "ಆರೋಗ್ಯ & ಸಮಾಜ", labelEn: "Healthcare" },
    { id: "governance", labelKn: "ಪಾರದರ್ಶಕ ಆಡಳಿತ", labelEn: "Governance" },
  ];

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: items.length };
    for (const item of items) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, [items]);

  const filteredInitiatives =
    activeTab === "all"
      ? items
      : items.filter((item) => item.category === activeTab);

  return (
    <main className="min-h-screen bg-[#fff8f5] text-[#1e1b19] relative overflow-x-hidden">
      <Navbar />

      {/* =====================================================================
          1. ADMIN-MANAGED INITIATIVES HERO BANNER
          ===================================================================== */}
      <section
        className="relative pt-28 sm:pt-32 lg:pt-34 pb-10 sm:pb-12 text-white overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, rgba(20,5,5,0.98) 0%, rgba(65,15,10,0.96) 30%, rgba(125,14,26,0.92) 65%, rgba(18,5,7,0.99) 100%)",
        }}
        aria-label="Initiatives Hero Banner"
      >
        <div
          className="absolute top-0 left-1/4 w-[600px] h-[350px] pointer-events-none select-none"
          style={{
            background:
              "radial-gradient(ellipse at 50% 20%, rgba(255, 195, 41, 0.22) 0%, transparent 70%)",
          }}
        />

        <div className="w-[95%] max-w-[1440px] mx-auto relative z-10">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-xs sm:text-sm font-medium text-white/70">
              <li>
                <Link
                  href="/"
                  className="hover:text-[#ffc329] inline-flex items-center gap-1.5 transition-colors"
                >
                  <Home className="w-3.5 h-3.5 text-[#ffc329]" />
                  <span>{language === "kn" ? "ಮುಖಪುಟ" : "Home"}</span>
                </Link>
              </li>
              <li>
                <ChevronRight className="w-3.5 h-3.5 text-white/40" />
              </li>
              <li className="text-[#ffc329] font-semibold" aria-current="page">
                {language === "kn" ? "ಅಭಿವೃದ್ಧಿ ಯೋಜನೆಗಳು" : "Development Initiatives"}
              </li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-bold text-[#ffe8a3] mb-4">
              <Sparkles className="w-3.5 h-3.5 text-[#ffc329]" />
              <span>{language === "kn" ? settings.hero_badge_kn : settings.hero_badge_en}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.15] mb-4">
              {language === "kn" ? settings.hero_title_kn : settings.hero_title_en}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ffc329] via-[#ffe699] to-[#ff758f]">
                {language === "kn" ? settings.hero_highlight_kn : settings.hero_highlight_en}
              </span>
            </h1>

            <p className="text-white/85 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl">
              {language === "kn" ? settings.hero_subtitle_kn : settings.hero_subtitle_en}
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. REDESIGNED INITIATIVES SHOWCASE & FILTERABLE PROGRAM CARDS
          ===================================================================== */}
      <section
        id="initiatives"
        className="relative z-10 bg-gradient-to-b from-[#fff8f5] via-[#faf0ea] to-[#fff8f5] py-14 sm:py-20 lg:py-24 overflow-hidden"
        aria-label="Development Initiatives Section"
      >
        <div
          className="absolute inset-0 opacity-[0.035] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#9c0019 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="absolute -top-20 right-0 w-80 h-80 rounded-full bg-[#ffc329]/15 blur-3xl pointer-events-none" />

        <div className="w-[95%] max-w-[1440px] mx-auto relative z-10">
          {/* Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10 sm:mb-12">
            <div className="lg:col-span-7 space-y-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#9c0019]/10 border border-[#9c0019]/20 text-[11px] font-bold tracking-widest text-[#9c0019] uppercase">
                <Sparkles className="w-3 h-3 text-[#c51628]" />
                <span>
                  {language === "kn" ? settings.section_eyebrow_kn : settings.section_eyebrow_en}
                </span>
              </span>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#1e1b19] tracking-tight leading-[1.15]">
                {language === "kn" ? settings.section_title_kn : settings.section_title_en}{" "}
                <span className="block mt-1 text-[#9c0019]">
                  {language === "kn"
                    ? settings.section_highlight_kn
                    : settings.section_highlight_en}
                </span>
              </h2>
              <div className="h-1 w-20 rounded-full bg-gradient-to-r from-[#9c0019] via-[#c51628] to-[#ffc329]" />
            </div>

            <p className="lg:col-span-5 text-[#5c403e] text-sm sm:text-base leading-relaxed">
              {language === "kn" ? settings.section_subtitle_kn : settings.section_subtitle_en}
            </p>
          </div>

          {/* Interactive Category Filter Pills with Live Counts */}
          <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-3 mb-10">
            {filterTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              const count = categoryCounts[tab.id] || 0;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all shrink-0 cursor-pointer flex items-center gap-2 border ${
                    isActive
                      ? "bg-[#9c0019] text-white border-[#9c0019] shadow-md shadow-red-900/20"
                      : "bg-white hover:bg-[#fff1f2] text-[#1e1b19] border-[#e5bdba]"
                  }`}
                >
                  <span>{language === "kn" ? tab.labelKn : tab.labelEn}</span>
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
                      isActive ? "bg-[#ffc329] text-[#1e1b19]" : "bg-[#faf2ee] text-[#9c0019]"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Redesigned Program Showcase Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 mb-16 sm:mb-20">
            {filteredInitiatives.map((item, idx) => {
              const theme = THEME_CONFIG[item.accent_theme] || THEME_CONFIG.crimson;
              const Icon = ICON_MAP[item.icon_name] || Landmark;

              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedItem(item)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedItem(item);
                    }
                  }}
                  className={`group relative overflow-hidden rounded-3xl bg-gradient-to-br ${theme.cardBg} border ${theme.border} shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between cursor-pointer`}
                >
                  {/* Top Vibrant Gradient Strip */}
                  <div className={`absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r ${theme.topBar} z-20`} />

                  <div>
                    {/* Either Visual Banner Image OR Colored Editorial Split Band */}
                    {item.image_url ? (
                      <div className="relative h-44 w-full overflow-hidden">
                        <img
                          src={item.image_url}
                          alt={language === "kn" ? item.title_kn : item.title_en}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1a0509]/85 via-[#1a0509]/25 to-transparent" />

                        <div className="absolute bottom-3.5 inset-x-5 flex items-end justify-between gap-2">
                          <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shadow-lg ${theme.iconOrb}`}>
                            <Icon className="w-5 h-5" />
                          </div>
                          <span className="px-3 py-1 rounded-full bg-white/95 text-[#1e1b19] text-[10px] font-extrabold uppercase tracking-wider shadow-xs">
                            {language === "kn" ? item.badge_kn : item.badge_en}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className={`relative px-6 pt-7 pb-5 bg-gradient-to-r ${theme.headerBand} border-b border-[#e9e1dd]/60 flex items-center justify-between gap-3`}>
                        <div className="flex items-center gap-3">
                          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-md ${theme.iconOrb}`}>
                            <Icon className="w-5 h-5" />
                          </div>
                          <span className={`px-3 py-1 rounded-full border text-[10px] font-extrabold uppercase tracking-wider ${theme.badge}`}>
                            {language === "kn" ? item.badge_kn : item.badge_en}
                          </span>
                        </div>
                        <span className="text-3xl font-black text-[#1e1b19]/10 font-mono select-none">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                      </div>
                    )}

                    {/* Body Content */}
                    <div className="p-6 space-y-2.5">
                      <h3
                        className={`text-lg sm:text-xl font-extrabold text-[#1e1b19] tracking-tight leading-snug transition-colors ${theme.hoverTitle}`}
                      >
                        {language === "kn" ? item.title_kn : item.title_en}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#5c403e] leading-relaxed">
                        {language === "kn" ? item.description_kn : item.description_en}
                      </p>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="px-6 py-4 border-t border-[#e9e1dd]/80 bg-white/60 flex items-center justify-between text-xs font-bold">
                    <span className="inline-flex items-center gap-2 text-[#1e1b19]">
                      <span className={`w-2 h-2 rounded-full ${theme.statusDot}`} />
                      <span>
                        {language === "kn" ? item.status_label_kn : item.status_label_en}
                      </span>
                    </span>

                    <span className="inline-flex items-center gap-1 text-[#9c0019] group-hover:translate-x-1 transition-transform">
                      <span>{language === "kn" ? "ವಿವರ" : "Details"}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* =====================================================================
              3. HIGH-IMPACT CITIZEN CTA BANNER (ADMIN CONTROLLED)
              ===================================================================== */}
          <div className="relative rounded-3xl p-8 sm:p-12 lg:p-14 bg-gradient-to-br from-[#28070d] via-[#5c0815] to-[#1e1b19] text-white border border-[#ffc329]/30 shadow-2xl overflow-hidden text-center">
            <div className="absolute -top-24 left-1/4 w-96 h-96 bg-[#ffc329]/15 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-2xl mx-auto space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#ffc329]/20 border border-[#ffc329]/35 text-[#ffc329] text-xs font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{language === "kn" ? "ಆಳಂದ 2030 ಸಂಕಲ್ಪ" : "Citizen First • Aland 2030"}</span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
                {language === "kn" ? settings.cta_title_kn : settings.cta_title_en}{" "}
                <span className="text-[#ffc329]">
                  {language === "kn" ? settings.cta_highlight_kn : settings.cta_highlight_en}
                </span>
              </h3>

              <p className="text-xs sm:text-base text-[#fff8f5]/80 leading-relaxed max-w-xl mx-auto">
                {language === "kn" ? settings.cta_subtitle_kn : settings.cta_subtitle_en}
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href={settings.cta_button_href || "/contact"}
                  className="px-7 py-3.5 rounded-full bg-gradient-to-r from-[#ffc329] to-[#f59e0b] hover:from-[#fde68a] hover:to-[#ffc329] text-[#1e1b19] font-extrabold text-xs sm:text-sm shadow-lg inline-flex items-center gap-2 transition-all"
                >
                  <Calendar className="w-4 h-4" />
                  <span>{language === "kn" ? settings.cta_button_kn : settings.cta_button_en}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href={`tel:${settings.cta_helpline.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#ffe8a3] hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#ffc329]" />
                  <span>Office Helpline: {settings.cta_helpline}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Initiative Program Details Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative w-full max-w-xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-[#e5bdba]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-black/65 text-white hover:bg-[#9c0019] flex items-center justify-center cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>

            {selectedItem.image_url && (
              <img
                src={selectedItem.image_url}
                alt={language === "kn" ? selectedItem.title_kn : selectedItem.title_en}
                className="w-full h-56 object-cover"
              />
            )}

            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#ffdad7]/70 text-[#9c0019] border border-[#e5bdba] text-xs font-bold">
                  {language === "kn" ? selectedItem.badge_kn : selectedItem.badge_en}
                </span>
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold">
                  {language === "kn"
                    ? selectedItem.status_label_kn
                    : selectedItem.status_label_en}
                </span>
              </div>

              <h3 className="text-2xl font-black text-[#1e1b19] leading-tight">
                {language === "kn" ? selectedItem.title_kn : selectedItem.title_en}
              </h3>

              <p className="text-sm text-[#5c403e] leading-relaxed">
                {language === "kn"
                  ? selectedItem.description_kn
                  : selectedItem.description_en}
              </p>

              <div className="pt-4 border-t border-[#e9e1dd] flex flex-wrap gap-3">
                <Link
                  href="/portal"
                  className="px-5 py-2.5 rounded-full bg-[#9c0019] hover:bg-[#c51628] text-white text-xs font-bold inline-flex items-center gap-2"
                >
                  <span>{language === "kn" ? "ಸಲಹೆ / ಅರ್ಜಿ ಸಲ್ಲಿಸಿ" : "Submit Input / Petition"}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/contact"
                  className="px-5 py-2.5 rounded-full bg-[#faf2ee] hover:bg-[#e9e1dd] text-[#1e1b19] text-xs font-bold"
                >
                  {language === "kn" ? "ಕಚೇರಿ ಸಂಪರ್ಕಿಸಿ" : "Contact Office"}
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}
