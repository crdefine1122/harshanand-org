"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/context/LanguageContext";
import type { AlandCmsBundle } from "@/lib/aland-cms-defaults";
import {
  Landmark,
  MapPin,
  Users,
  Sprout,
  Droplets,
  Hospital,
  GraduationCap,
  Building2,
  PhoneCall,
  ArrowRight,
  ShieldCheck,
  Award,
  HeartHandshake,
  Flame,
  ChevronRight,
  ChevronLeft,
  Clock,
  CheckCircle2,
  Sparkles,
  Camera,
  X,
} from "lucide-react";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Sprout,
  GraduationCap,
  Hospital,
  Droplets,
  Building2,
  Users,
  ShieldCheck,
  Landmark,
  Award,
  HeartHandshake,
  Flame,
  MapPin,
};

const THEME_STYLES: Record<
  string,
  {
    topBar: string;
    tint: string;
    border: string;
    iconBox: string;
    badge: string;
    hoverTitle: string;
  }
> = {
  crimson: {
    topBar: "from-[#9c0019] via-[#c51628] to-[#e11d48]",
    tint: "from-white via-[#fffafa] to-[#fff1f2]/85",
    border: "border-[#e5bdba]/75 hover:border-[#9c0019]/50",
    iconBox:
      "bg-[#ffdad7]/65 text-[#9c0019] border-[#e5bdba] group-hover:bg-[#9c0019] group-hover:text-white",
    badge: "bg-[#ffdad7]/60 text-[#9c0019] border-[#e5bdba]",
    hoverTitle: "group-hover:text-[#9c0019]",
  },
  emerald: {
    topBar: "from-[#15803d] via-[#16a34a] to-[#22c55e]",
    tint: "from-white via-[#f9fefb] to-[#ecfdf5]/85",
    border: "border-emerald-200/80 hover:border-emerald-600/50",
    iconBox:
      "bg-emerald-100/80 text-emerald-800 border-emerald-200 group-hover:bg-emerald-700 group-hover:text-white",
    badge: "bg-emerald-100/80 text-emerald-800 border-emerald-200",
    hoverTitle: "group-hover:text-emerald-800",
  },
  saffron: {
    topBar: "from-[#d97706] via-[#f59e0b] to-[#ffc329]",
    tint: "from-white via-[#fffdf7] to-[#fef9e7]/90",
    border: "border-amber-200/80 hover:border-amber-500/60",
    iconBox:
      "bg-[#ffc329]/25 text-[#795900] border-amber-300/70 group-hover:bg-[#ffc329] group-hover:text-[#1e1b19]",
    badge: "bg-[#ffc329]/25 text-[#795900] border-amber-300/70",
    hoverTitle: "group-hover:text-[#854d0e]",
  },
  terracotta: {
    topBar: "from-[#853108] via-[#c2410c] to-[#ea580c]",
    tint: "from-white via-[#fffaf7] to-[#fff3eb]/90",
    border: "border-orange-200/80 hover:border-orange-600/50",
    iconBox:
      "bg-orange-100/80 text-[#853108] border-orange-200 group-hover:bg-[#9a3412] group-hover:text-white",
    badge: "bg-orange-100/80 text-[#853108] border-orange-200",
    hoverTitle: "group-hover:text-[#9a3412]",
  },
  blue: {
    topBar: "from-[#1d4ed8] via-[#2563eb] to-[#3b82f6]",
    tint: "from-white via-[#f8fbff] to-[#eff6ff]/90",
    border: "border-blue-200/80 hover:border-blue-600/50",
    iconBox:
      "bg-blue-100/80 text-blue-800 border-blue-200 group-hover:bg-blue-700 group-hover:text-white",
    badge: "bg-blue-100/80 text-blue-800 border-blue-200",
    hoverTitle: "group-hover:text-blue-800",
  },
  violet: {
    topBar: "from-[#6d28d9] via-[#7c3aed] to-[#9333ea]",
    tint: "from-white via-[#fcfaff] to-[#f5f3ff]/90",
    border: "border-violet-200/80 hover:border-violet-600/50",
    iconBox:
      "bg-violet-100/80 text-violet-800 border-violet-200 group-hover:bg-violet-700 group-hover:text-white",
    badge: "bg-violet-100/80 text-violet-800 border-violet-200",
    hoverTitle: "group-hover:text-violet-800",
  },
};

const KPI_ACCENTS = [
  "from-[#9c0019] to-[#e11d48]",
  "from-[#d97706] to-[#ffc329]",
  "from-[#15803d] to-[#22c55e]",
  "from-[#853108] to-[#ea580c]",
];

export default function AlandPageClient({
  initialData,
}: {
  initialData: AlandCmsBundle;
}) {
  const { language } = useLanguage();
  const { settings, hoblis, roadmap, gallery } = initialData;

  const [selectedHobliIdx, setSelectedHobliIdx] = useState(0);
  const [galleryCategory, setGalleryCategory] = useState<string>("all");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const safeHobliIdx =
    hoblis.length > 0 ? Math.min(selectedHobliIdx, hoblis.length - 1) : 0;
  const activeHobli = hoblis[safeHobliIdx];

  const filteredGallery = useMemo(() => {
    if (galleryCategory === "all") return gallery;
    return gallery.filter((g) => g.category === galleryCategory);
  }, [gallery, galleryCategory]);

  const galleryCategories = [
    { id: "all", kn: "ಎಲ್ಲಾ ಚಿತ್ರಗಳು", en: "All Photos" },
    { id: "landmarks", kn: "ಹೆಗ್ಗುರುತುಗಳು", en: "Landmarks" },
    { id: "agriculture", kn: "ಕೃಷಿ & ತೊಗರಿ", en: "Agriculture" },
    { id: "infrastructure", kn: "ಮೂಲಸೌಕರ್ಯ", en: "Infrastructure" },
    { id: "outreach", kn: "ಜನಸಂಪರ್ಕ", en: "Outreach" },
  ];

  return (
    <main className="min-h-screen bg-[#fff8f5] text-[#1e1b19] relative overflow-x-hidden">
      <Navbar />

      {/* =====================================================================
          1. BESPOKE ALAND CONSTITUENCY SPLIT HERO
          ===================================================================== */}
      <section
        className="relative pt-28 sm:pt-34 pb-14 sm:pb-22 overflow-hidden bg-gradient-to-br from-[#fff8f5] via-[#faf0ea] to-[#fff5e8] border-b border-[#e5bdba]/60"
        aria-label="Dream Aland Hero"
      >
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#9c0019 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#ffc329]/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 right-0 w-96 h-96 rounded-full bg-[#9c0019]/10 blur-3xl pointer-events-none" />

        <div className="w-[95%] max-w-[1440px] mx-auto relative z-10">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#5c403e]">
              <li>
                <Link
                  href="/"
                  className="hover:text-[#9c0019] inline-flex items-center gap-1.5 transition-colors"
                >
                  <Landmark className="w-3.5 h-3.5 text-[#9c0019]" />
                  <span>{language === "kn" ? "ಮುಖಪುಟ" : "Home"}</span>
                </Link>
              </li>
              <li>
                <ChevronRight className="w-3.5 h-3.5 text-[#5c403e]/40" />
              </li>
              <li className="text-[#9c0019] font-bold" aria-current="page">
                {language === "kn" ? "ಕನಸಿನ ಆಳಂದ" : "Dream Aland"}
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* LEFT HERO COPY */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#9c0019]/10 border border-[#9c0019]/20">
                <Sparkles className="w-3.5 h-3.5 text-[#9c0019]" />
                <span className="text-[11px] sm:text-xs font-bold tracking-widest uppercase text-[#9c0019]">
                  {language === "kn" ? settings.hero_badge_kn : settings.hero_badge_en}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl xl:text-6xl font-black tracking-tight leading-[1.12] text-[#1e1b19]">
                {language === "kn" ? settings.hero_title_kn : settings.hero_title_en}{" "}
                <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-[#9c0019] via-[#c51628] to-[#d97706]">
                  {language === "kn"
                    ? settings.hero_highlight_kn
                    : settings.hero_highlight_en}
                </span>
              </h1>

              <p className="text-sm sm:text-base lg:text-[17px] text-[#5c403e] leading-relaxed max-w-2xl">
                {language === "kn" ? settings.hero_subtitle_kn : settings.hero_subtitle_en}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href={settings.hero_cta_primary_href || "/contact"}
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#9c0019] hover:bg-[#c51628] text-white font-bold text-xs sm:text-sm shadow-lg shadow-red-900/20 transition-all"
                >
                  <span>
                    {language === "kn"
                      ? settings.hero_cta_primary_kn
                      : settings.hero_cta_primary_en}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#ffc329]" />
                </Link>

                <a
                  href={settings.hero_cta_secondary_href || "#hoblis"}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-[#faf2ee] border border-[#e5bdba] text-[#1e1b19] font-bold text-xs sm:text-sm shadow-2xs transition-all"
                >
                  <MapPin className="w-4 h-4 text-[#9c0019]" />
                  <span>
                    {language === "kn"
                      ? settings.hero_cta_secondary_kn
                      : settings.hero_cta_secondary_en}
                  </span>
                </a>
              </div>
            </div>

            {/* RIGHT HERO VISUAL STAGE */}
            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden border border-[#e5bdba] bg-white shadow-[0_24px_60px_-15px_rgba(156,0,25,0.2)] group">
                <div className="h-1.5 w-full bg-gradient-to-r from-[#9c0019] via-[#c51628] to-[#ffc329]" />
                <img
                  src={settings.hero_image_url || "/images/townhall-aland.jpg"}
                  alt={language === "kn" ? settings.hero_badge_kn : settings.hero_badge_en}
                  className="w-full h-[300px] sm:h-[420px] object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1a0509]/95 via-[#1a0509]/70 to-transparent p-6 sm:p-8 text-white">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#ffc329] block">
                    {language === "kn"
                      ? settings.overview_caption_tag_kn
                      : settings.overview_caption_tag_en}
                  </span>
                  <p className="text-sm sm:text-base font-extrabold mt-1">
                    {language === "kn"
                      ? settings.overview_caption_text_kn
                      : settings.overview_caption_text_en}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. SPIRIT OF ALAND OVERVIEW + ADMIN-MANAGED 4 KPI METRICS
          ===================================================================== */}
      <section
        className="py-14 sm:py-20 bg-white border-b border-[#e5bdba]/60"
        aria-label="Aland Overview & Metrics"
      >
        <div className="w-[95%] max-w-[1440px] mx-auto space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Overview Photo */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden border border-[#e5bdba]/80 shadow-xl bg-[#fff8f5] group">
                <img
                  src={settings.overview_image_url || "/images/tur-dal-farms.jpg"}
                  alt={
                    language === "kn"
                      ? settings.overview_title_kn
                      : settings.overview_title_en
                  }
                  className="w-full h-[320px] sm:h-[380px] object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

            {/* Overview Narrative */}
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest text-[#9c0019] uppercase">
                <span className="w-2 h-2 rounded-full bg-[#9c0019]" />
                {language === "kn"
                  ? settings.overview_eyebrow_kn
                  : settings.overview_eyebrow_en}
              </span>

              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1e1b19] tracking-tight leading-tight">
                {language === "kn" ? settings.overview_title_kn : settings.overview_title_en}{" "}
                <span className="text-[#9c0019]">
                  {language === "kn"
                    ? settings.overview_highlight_kn
                    : settings.overview_highlight_en}
                </span>
              </h2>

              <p className="text-[#5c403e] text-sm sm:text-base leading-relaxed">
                {language === "kn" ? settings.overview_body_kn : settings.overview_body_en}
              </p>

              {/* Dynamic 4-KPI Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-2">
                {settings.metrics.map((metric, idx) => (
                  <div
                    key={idx}
                    className="relative overflow-hidden rounded-2xl bg-[#fff8f5] border border-[#e5bdba]/70 p-4 shadow-2xs"
                  >
                    <div
                      className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${
                        KPI_ACCENTS[idx % KPI_ACCENTS.length]
                      }`}
                    />
                    <div className="text-xl sm:text-2xl font-black text-[#1e1b19] tracking-tight">
                      {metric.value}
                    </div>
                    <div className="text-xs font-bold text-[#9c0019] mt-0.5">
                      {language === "kn" ? metric.label_kn : metric.label_en}
                    </div>
                    {(metric.sublabel_kn || metric.sublabel_en) && (
                      <div className="text-[10px] text-[#5c403e] mt-0.5">
                        {language === "kn" ? metric.sublabel_kn : metric.sublabel_en}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. INTERACTIVE HOBLIS EXPLORER SHOWCASE (FROM DB)
          ===================================================================== */}
      {hoblis.length > 0 && activeHobli && (
        <section
          id="hoblis"
          className="relative py-16 sm:py-22 bg-gradient-to-b from-[#fff8f5] via-[#f9efe8] to-[#faf2ee] border-b border-[#e5bdba]/60 overflow-hidden"
          aria-label="Hoblis Directory"
        >
          <div className="w-[95%] max-w-[1440px] mx-auto relative z-10 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#9c0019]/10 border border-[#9c0019]/20 text-[11px] font-bold tracking-widest text-[#9c0019] uppercase mb-2.5">
                  <MapPin className="w-3 h-3 text-[#c51628]" />
                  <span>
                    {language === "kn"
                      ? settings.hoblis_eyebrow_kn
                      : settings.hoblis_eyebrow_en}
                  </span>
                </span>
                <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#1e1b19] tracking-tight">
                  {language === "kn" ? settings.hoblis_title_kn : settings.hoblis_title_en}
                </h2>
                <div className="h-1 w-20 rounded-full bg-gradient-to-r from-[#9c0019] via-[#c51628] to-[#ffc329] mt-2.5" />
              </div>

              <p className="text-xs sm:text-sm text-[#5c403e] max-w-md font-medium">
                {language === "kn"
                  ? settings.hoblis_subtitle_kn
                  : settings.hoblis_subtitle_en}
              </p>
            </div>

            {/* Selector Pills */}
            <div className="flex flex-wrap gap-2.5">
              {hoblis.map((hobli, idx) => {
                const isActive = idx === safeHobliIdx;
                return (
                  <button
                    key={hobli.id}
                    type="button"
                    onClick={() => setSelectedHobliIdx(idx)}
                    className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 border ${
                      isActive
                        ? "bg-[#9c0019] text-white border-[#9c0019] shadow-md shadow-red-900/20"
                        : "bg-white hover:bg-[#fff1f2] text-[#1e1b19] border-[#e5bdba]"
                    }`}
                  >
                    <span
                      className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
                        isActive ? "bg-[#ffc329] text-[#1e1b19]" : "bg-[#faf2ee] text-[#9c0019]"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span>{language === "kn" ? hobli.name_kn : hobli.name_en}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Hobli Spotlight Card */}
            <div className="rounded-3xl overflow-hidden bg-white border border-[#e5bdba] shadow-xl grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 relative min-h-[260px] sm:min-h-[340px]">
                <img
                  src={activeHobli.image_url || "/images/townhall-aland.jpg"}
                  alt={language === "kn" ? activeHobli.name_kn : activeHobli.name_en}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1e060a]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 text-white">
                  <span className="px-3.5 py-1.5 rounded-full bg-[#ffc329] text-[#1e1b19] font-black text-xs shadow-md">
                    {activeHobli.villages_count}{" "}
                    {language === "kn" ? "ಗ್ರಾಮಗಳು" : "Villages Covered"}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-extrabold uppercase tracking-widest text-[#9c0019]">
                      {language === "kn" ? activeHobli.tagline_kn : activeHobli.tagline_en}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedHobliIdx((prev) =>
                            prev === 0 ? hoblis.length - 1 : prev - 1
                          )
                        }
                        aria-label="Previous Hobli"
                        className="w-8 h-8 rounded-full bg-[#faf2ee] hover:bg-[#9c0019] border border-[#e5bdba] text-[#1e1b19] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedHobliIdx((prev) => (prev + 1) % hoblis.length)
                        }
                        aria-label="Next Hobli"
                        className="w-8 h-8 rounded-full bg-[#faf2ee] hover:bg-[#9c0019] border border-[#e5bdba] text-[#1e1b19] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-black text-[#1e1b19] tracking-tight">
                    {language === "kn" ? activeHobli.name_kn : activeHobli.name_en}
                  </h3>

                  <p className="text-sm sm:text-base text-[#5c403e] leading-relaxed">
                    {language === "kn"
                      ? activeHobli.description_kn
                      : activeHobli.description_en}
                  </p>
                </div>

                {(activeHobli.key_highlights_kn || activeHobli.key_highlights_en) && (
                  <div className="pt-4 border-t border-[#e9e1dd] flex flex-wrap gap-2">
                    {(language === "kn"
                      ? activeHobli.key_highlights_kn
                      : activeHobli.key_highlights_en
                    )
                      .split(/•|,|\n/)
                      .map((chip) => chip.trim())
                      .filter(Boolean)
                      .map((chip, cIdx) => (
                        <span
                          key={cIdx}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#fff8f5] border border-[#e5bdba] text-xs font-bold text-[#1e1b19]"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#15803d] shrink-0" />
                          <span>{chip}</span>
                        </span>
                      ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* =====================================================================
          4. DEVELOPMENT ROADMAP PILLARS (THEMED SECTOR BLUEPRINT FROM DB)
          ===================================================================== */}
      {roadmap.length > 0 && (
        <section className="py-16 sm:py-22 bg-white border-b border-[#e5bdba]/60" aria-label="Aland Development Roadmap">
          <div className="w-[95%] max-w-[1440px] mx-auto space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#9c0019]/10 border border-[#9c0019]/20 text-[11px] font-bold tracking-widest text-[#9c0019] uppercase mb-2.5">
                  <Sparkles className="w-3 h-3 text-[#c51628]" />
                  <span>
                    {language === "kn"
                      ? settings.roadmap_eyebrow_kn
                      : settings.roadmap_eyebrow_en}
                  </span>
                </span>
                <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#1e1b19] tracking-tight">
                  {language === "kn" ? settings.roadmap_title_kn : settings.roadmap_title_en}
                </h2>
                <div className="h-1 w-20 rounded-full bg-gradient-to-r from-[#9c0019] via-[#c51628] to-[#ffc329] mt-2.5" />
              </div>

              <p className="text-xs sm:text-sm text-[#5c403e] max-w-md font-medium">
                {language === "kn"
                  ? settings.roadmap_subtitle_kn
                  : settings.roadmap_subtitle_en}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {roadmap.map((item, idx) => {
                const theme = THEME_STYLES[item.accent_theme] || THEME_STYLES.crimson;
                const Icon = ICON_MAP[item.icon_name] || Landmark;
                const highlights =
                  language === "kn" ? item.highlights_kn : item.highlights_en;

                return (
                  <div
                    key={item.id}
                    className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${theme.tint} border ${theme.border} shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between`}
                  >
                    <div
                      className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${theme.topBar} z-10`}
                    />

                    {/* Optional Visual Banner Thumbnail */}
                    {item.image_url && (
                      <div className="relative h-36 w-full overflow-hidden">
                        <img
                          src={item.image_url}
                          alt={language === "kn" ? item.title_kn : item.title_en}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
                        <span className="absolute bottom-2.5 left-3 px-2.5 py-0.5 rounded-full bg-white/95 text-[10px] font-extrabold text-[#1e1b19] shadow-xs">
                          {language === "kn" ? item.badge_kn : item.badge_en}
                        </span>
                      </div>
                    )}

                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <div
                            className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-colors shadow-2xs ${theme.iconBox}`}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                          <span className="text-xs font-black tracking-widest text-[#5c403e]/35">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                        </div>

                        {!item.image_url && (item.badge_kn || item.badge_en) && (
                          <span
                            className={`inline-block px-2.5 py-0.5 rounded-full border text-[10px] font-bold uppercase mb-2 ${theme.badge}`}
                          >
                            {language === "kn" ? item.badge_kn : item.badge_en}
                          </span>
                        )}

                        <h3
                          className={`text-base sm:text-lg font-extrabold text-[#1e1b19] leading-snug mb-2 transition-colors ${theme.hoverTitle}`}
                        >
                          {language === "kn" ? item.title_kn : item.title_en}
                        </h3>

                        <p className="text-xs text-[#5c403e] leading-relaxed">
                          {language === "kn" ? item.description_kn : item.description_en}
                        </p>
                      </div>

                      {Array.isArray(highlights) && highlights.length > 0 && (
                        <div className="pt-3 border-t border-[#e9e1dd]/80 space-y-1.5">
                          {highlights.slice(0, 3).map((hl, hIdx) => (
                            <div
                              key={hIdx}
                              className="flex items-center gap-1.5 text-[11px] font-semibold text-[#1e1b19]"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#15803d] shrink-0" />
                              <span className="truncate">{hl}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* =====================================================================
          5. ALAND PHOTO & GROUND WORK GALLERY (WITH CATEGORY FILTER + LIGHTBOX)
          ===================================================================== */}
      {gallery.length > 0 && (
        <section
          className="py-16 sm:py-22 bg-gradient-to-b from-[#fff8f5] to-[#faf0ea]"
          aria-label="Aland Constituency Gallery"
        >
          <div className="w-[95%] max-w-[1440px] mx-auto space-y-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#9c0019]/10 border border-[#9c0019]/20 text-[11px] font-bold tracking-widest text-[#9c0019] uppercase mb-2.5">
                  <Camera className="w-3 h-3 text-[#c51628]" />
                  <span>
                    {language === "kn"
                      ? settings.gallery_eyebrow_kn
                      : settings.gallery_eyebrow_en}
                  </span>
                </span>
                <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#1e1b19] tracking-tight">
                  {language === "kn" ? settings.gallery_title_kn : settings.gallery_title_en}
                </h2>
                <div className="h-1 w-20 rounded-full bg-gradient-to-r from-[#9c0019] via-[#c51628] to-[#ffc329] mt-2.5" />
              </div>

              {/* Category Filter Chips */}
              <div className="flex flex-wrap gap-2">
                {galleryCategories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setGalleryCategory(cat.id);
                      setLightboxIdx(null);
                    }}
                    className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                      galleryCategory === cat.id
                        ? "bg-[#9c0019] text-white border-[#9c0019]"
                        : "bg-white hover:bg-[#fff1f2] text-[#5c403e] border-[#e5bdba]"
                    }`}
                  >
                    {language === "kn" ? cat.kn : cat.en}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredGallery.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className="group relative rounded-3xl overflow-hidden bg-white border border-[#e5bdba]/80 shadow-sm hover:shadow-xl transition-all duration-300 text-left cursor-pointer"
                >
                  <div className="relative h-60 w-full overflow-hidden">
                    <img
                      src={item.image_url}
                      alt={language === "kn" ? item.title_kn : item.title_en}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1e060a]/85 via-transparent to-transparent" />
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/65 text-[#ffc329] text-[10px] font-bold uppercase tracking-wider backdrop-blur-xs">
                      {item.category}
                    </span>
                  </div>
                  <div className="p-5 space-y-1">
                    <h3 className="text-base sm:text-lg font-extrabold text-[#1e1b19] group-hover:text-[#9c0019] transition-colors">
                      {language === "kn" ? item.title_kn : item.title_en}
                    </h3>
                    {(item.caption_kn || item.caption_en) && (
                      <p className="text-xs text-[#5c403e] line-clamp-2">
                        {language === "kn" ? item.caption_kn : item.caption_en}
                      </p>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =====================================================================
          6. SECRETARIAT OFFICE CTA BANNER (ADMIN MANAGED)
          ===================================================================== */}
      <section className="py-12 sm:py-16 bg-white" aria-label="Aland Constituency Secretariat">
        <div className="w-[95%] max-w-[1440px] mx-auto">
          <div className="rounded-3xl p-8 sm:p-12 bg-gradient-to-r from-[#28070d] via-[#5c0815] to-[#1e1b19] border border-[#ffc329]/30 text-white shadow-2xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#ffc329]/20 border border-[#ffc329]/35 text-[#ffc329] text-xs font-bold">
                <MapPin className="w-3.5 h-3.5" />
                <span>
                  {language === "kn" ? settings.office_badge_kn : settings.office_badge_en}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                {language === "kn" ? settings.office_title_kn : settings.office_title_en}
              </h3>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#fff8f5]/85">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#ffc329]" />
                  {language === "kn"
                    ? settings.office_address_kn
                    : settings.office_address_en}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <PhoneCall className="w-4 h-4 text-[#ffc329]" />
                  {settings.office_helpline}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#ffc329]" />
                  {language === "kn" ? settings.office_hours_kn : settings.office_hours_en}
                </span>
              </div>
            </div>

            <Link
              href={settings.office_cta_href || "/contact"}
              className="px-7 py-3.5 rounded-full bg-gradient-to-r from-[#ffc329] to-[#f59e0b] hover:from-[#fde68a] hover:to-[#ffc329] text-[#1e1b19] font-extrabold text-xs sm:text-sm shadow-lg transition-all shrink-0 inline-flex items-center gap-2"
            >
              <span>
                {language === "kn"
                  ? settings.office_cta_label_kn
                  : settings.office_cta_label_en}
              </span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Gallery */}
      {lightboxIdx !== null && filteredGallery[lightboxIdx] && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/70 text-white hover:bg-[#9c0019] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close image preview"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src={filteredGallery[lightboxIdx].image_url}
              alt={
                language === "kn"
                  ? filteredGallery[lightboxIdx].title_kn
                  : filteredGallery[lightboxIdx].title_en
              }
              className="w-full max-h-[70vh] object-contain bg-black"
            />
            <div className="p-5 sm:p-6 bg-white">
              <h4 className="text-lg font-extrabold text-[#1e1b19]">
                {language === "kn"
                  ? filteredGallery[lightboxIdx].title_kn
                  : filteredGallery[lightboxIdx].title_en}
              </h4>
              <p className="text-xs sm:text-sm text-[#5c403e] mt-1">
                {language === "kn"
                  ? filteredGallery[lightboxIdx].caption_kn
                  : filteredGallery[lightboxIdx].caption_en}
              </p>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}
