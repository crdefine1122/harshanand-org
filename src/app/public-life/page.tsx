"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeroBanner from "@/components/common/PageHeroBanner";
import { useLanguage } from "@/context/LanguageContext";
import {
  Award,
  Users,
  Scale,
  ArrowRight,
  Flame,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

export default function PublicLifePage() {
  const { language } = useLanguage();

  const achievements = [
    {
      num: "01",
      icon: Flame,
      tagKn: "ರೈತ ಹೋರಾಟ",
      tagEn: "Farmer Advocacy",
      accentBar: "from-[#9c0019] to-[#e11d48]",
      iconClass: "bg-gradient-to-br from-[#9c0019] to-[#c51628] text-white shadow-red-900/20",
      tagClass: "bg-[#ffdad7]/70 text-[#9c0019] border-[#e5bdba]",
      titleKn: "ಅಮರ್ಜಾ ನೀರಾವರಿ & ರೈತರ ಪರ ಧ್ವನಿ",
      titleEn: "Voice for Farmers & Amarja Dam Water",
      descKn: "ಅಮರ್ಜಾ ಅಣೆಕಟ್ಟು ವ್ಯಾಪ್ತಿಯಲ್ಲಿ ಕಬ್ಬು ಬೆಳೆಗಾರರ ನೀರಿನ ಸಮಸ್ಯೆ ಮತ್ತು ಬಾಕಿ ಹಣ ಶೀಘ್ರ ಪಾವತಿಗೆ ಆಗ್ರಹಿಸಿ ಜಿಲ್ಲಾಡಳಿತಕ್ಕೆ ಎಚ್ಚರಿಕೆ ನೀಡಿ ರೈತರ ಪರವಾಗಿ ನಿಂತ ಹೋರಾಟ.",
      descEn: "Fought for sugarcane growers in Amarja Dam region regarding water scarcity and demanded prompt clearance of pending dues from administration.",
    },
    {
      num: "02",
      icon: Scale,
      tagKn: "ಗುಣಮಟ್ಟ & ಪಾರದರ್ಶಕತೆ",
      tagEn: "Infrastructure Audit",
      accentBar: "from-[#d97706] to-[#ffc329]",
      iconClass: "bg-gradient-to-br from-[#d97706] to-[#f59e0b] text-white shadow-amber-900/20",
      tagClass: "bg-[#ffc329]/25 text-[#795900] border-amber-300/70",
      titleKn: "ಕಳಪೆ ರಸ್ತೆಗಳ ವಿರುದ್ಧ ಬೃಹತ್ ಪ್ರತಿಭಟನೆ",
      titleEn: "Protests Against Substandard Roads",
      descKn: "ಆಳಂದ ಭಾಗದಲ್ಲಿ KKRDB ಅನುದಾನದಡಿ ನಿರ್ಮಿಸಲಾದ ಕಳಪೆ ರಸ್ತೆ ಕಾಮಗಾರಿಗಳು ಹಾಗೂ ಭ್ರಷ್ಟಾಚಾರದ ವಿರುದ್ಧ ಸಾರ್ವಜನಿಕ ಪ್ರತಿಭಟನೆಗಳ ಮುಂಚೂಣಿ ನೇತೃತ್ವ.",
      descEn: "Led mass public protests opposing poor quality road construction and percentage politics under KKRDB grants across Aland constituency.",
    },
    {
      num: "03",
      icon: Users,
      tagKn: "ಗ್ರಾಮ ವಾಸ್ತವ್ಯ",
      tagEn: "Grassroots Connect",
      accentBar: "from-[#15803d] to-[#22c55e]",
      iconClass: "bg-gradient-to-br from-[#15803d] to-[#16a34a] text-white shadow-emerald-900/20",
      tagClass: "bg-emerald-100/80 text-emerald-800 border-emerald-200",
      titleKn: "ಗ್ರಾಮ ವಾಸ್ತವ್ಯ & ಜನಸಂಪರ್ಕ ಸಭೆಗಳು",
      titleEn: "Village Stays & Tanda Outreach",
      descKn: "ಮಟಕಿ ತಾಂಡಾ ಸೇರಿದಂತೆ ಹತ್ತಾರು ಹಳ್ಳಿಗಳಿಗೆ ನಿರಂತರ ಭೇಟಿ, ಗ್ರಾಮ ವಾಸ್ತವ್ಯ ನಡೆಸಿ ಬಡವರು, ರೈತರು ಹಾಗೂ ವಿಶೇಷ ಚೇತನರ ಅಹವಾಲು ಸ್ವೀಕಾರ.",
      descEn: "Regular village stays and public outreach meetings across dozens of hamlets and tandas like Mataki Tanda to resolve local grievances.",
    },
    {
      num: "04",
      icon: Award,
      tagKn: "ರಾಜ್ಯ ಮಟ್ಟದ ಗೌರವ",
      tagEn: "State Honour",
      accentBar: "from-[#853108] to-[#ea580c]",
      iconClass: "bg-gradient-to-br from-[#853108] to-[#c2410c] text-white shadow-orange-900/20",
      tagClass: "bg-orange-100/80 text-[#853108] border-orange-200",
      titleKn: "ಕರ್ನಾಟಕ ಟಿವಿ ಲೀಡರ್ ಅವಾರ್ಡ್",
      titleEn: "Karnataka TV Leader Award",
      descKn: "ಕಲ್ಯಾಣ ಕರ್ನಾಟಕ ಭಾಗದಿಂದ ಯುವ ನಾಯಕತ್ವ, ಜನಪರ ಹೋರಾಟ ಹಾಗೂ ಸಮಾಜ ಸೇವೆಯನ್ನು ಗುರುತಿಸಿ 'ಜನಮೆಚ್ಚಿದ ಯುವನಾಯಕ' ಪ್ರಶಸ್ತಿ ಗೌರವ.",
      descEn: "Honored with the prestigious State-level Karnataka TV Leader Award (Janamechchida Yuvanaayaka) for exemplary grassroots leadership.",
    },
  ];

  return (
    <main className="min-h-screen bg-white text-slate-900 relative overflow-x-hidden">
      <Navbar />

      <PageHeroBanner
        badgeKn="ಸಾರ್ವಜನಿಕ ಜೀವನ & ನಾಯಕತ್ವ"
        badgeEn="PUBLIC LIFE & STATESMANSHIP"
        titleKn={
          <>
            ಜನರ ಧ್ವನಿಯಾಗಿ{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-red-400">
              ಸಾರ್ವಜನಿಕ ಸೇವೆ
            </span>
          </>
        }
        titleEn={
          <>
            A Dedicated Life in{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-red-400">
              Public Service & Governance
            </span>
          </>
        }
        subtitleKn="ಪ್ರಾಮಾಣಿಕತೆ, ರಾಜಕೀಯ ಇಚ್ಛಾಶಕ್ತಿ ಮತ್ತು ನಾಗರಿಕರ ಕಲ್ಯಾಣಕ್ಕಾಗಿ ಸದಾ ಮುಡಿಪಾದ ಶ್ರೀ ಹರ್ಷಾನಂದ ಗುತ್ತೇದಾರ ಅವರ ಸಾರ್ವಜನಿಕ ಜೀವನದ ಚಿತ್ರಣ."
        subtitleEn="A record of fearless advocacy, integrity in leadership, and dedicated public commitment to the people of Aland."
        breadcrumbLabelKn="ಸಾರ್ವಜನಿಕ ಜೀವನ"
        breadcrumbLabelEn="Public Life"
        icon={Award}
      />

      <section className="py-12 sm:py-16 lg:py-20 bg-white" aria-label="Public Life Highlights">
        <div className="w-full px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-20 max-w-7xl mx-auto space-y-16">

          {/* Main Feature: Leadership in Action */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-bold tracking-widest text-slate-800 uppercase flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#b91c1c]" />
                {language === "kn" ? "ನಾಯಕತ್ವದ ಮೌಲ್ಯಗಳು" : "CORE LEADERSHIP CREED"}
              </span>

              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                {language === "kn" ? (
                  <>
                    ಅಧಿಕಾರಕ್ಕಿಂತ ಜನರ ವಿಶ್ವಾಸವೇ ದೊಡ್ಡದು:{" "}
                    <span className="text-[#b91c1c]">ನೇರ ಸಂವಾದ, ಶೀಘ್ರ ಪರಿಹಾರ</span>
                  </>
                ) : (
                  <>
                    Trust Over Power:{" "}
                    <span className="text-[#b91c1c]">Direct Dialogue, Immediate Action</span>
                  </>
                )}
              </h2>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {language === "kn"
                  ? "ಶ್ರೀ ಹರ್ಷಾನಂದ ಗುತ್ತೇದಾರ ಅವರ ಸಾರ್ವಜನಿಕ ಜೀವನವು ಕಚೇರಿಯ ನಾಲ್ಕು ಗೋಡೆಗಳಿಗೆ ಸೀಮಿತವಾಗಿಲ್ಲ. ಹಳ್ಳಿಗಳ ಗಲ್ಲಿ ಗಲ್ಲಿಗಳಲ್ಲಿ ನಡೆದು, ರೈತರ ಹೊಲಗಳಲ್ಲಿ ಕುಳಿತು ಅವರ ಕಷ್ಟ-ಸುಖ ಆಲಿಸುವುದೇ ಅವರ ಶೈಲಿ. ರಾಜಕೀಯ ಪ್ರಚಾರಕ್ಕಿಂತ ಜನರ ಕಣ್ಣೀರು ಒರೆಸುವ ಕೆಲಸಕ್ಕೆ ಅವರು ಮೊದಲ ಆದ್ಯತೆ ನೀಡುತ್ತಾರೆ."
                  : "Harshanand Guttedar's public service is not confined to air-conditioned offices. He spends his days walking village streets, sitting with farmers under banyan trees, and ensuring government benefits reach the most vulnerable citizens without friction."}
              </p>

              <div className="pt-2 space-y-3">
                {[
                  { kn: "ಪ್ರತಿದಿನ ಸಾರ್ವಜನಿಕ ಅಹವಾಲು ಆಲಿಕೆ", en: "Daily open-door citizen grievance sessions" },
                  { kn: "ರೈತರ ಸಮಸ್ಯೆಗಳಿಗೆ ತಕ್ಷಣದ ಅಧಿಕಾರಿಗಳ ಸ್ಪಂದನೆ", en: "Prompt escalation of farmer concerns with officials" },
                  { kn: "ಯುವಕರ ಶಿಕ್ಷಣ & ಉದ್ಯೋಗಕ್ಕೆ ಸತತ ಮಾರ್ಗದರ್ಶನ", en: "Dedicated mentorship for youth jobs and coaching" },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-sm font-semibold text-slate-800">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span>{language === "kn" ? item.kn : item.en}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden shadow-2xl border border-slate-200 bg-slate-100">
                <img
                  src="/images/public-rally.jpg"
                  alt={
                    language === "kn"
                      ? "ಶ್ರೀ ಹರ್ಷಾನಂದ ಗುತ್ತೇದಾರ ಅವರು ಜನರನ್ನು ಉದ್ದೇಶಿಸಿ ಮಾತನಾಡುತ್ತಿರುವ ಕ್ಷಣ"
                      : "Harshanand Guttedar addressing citizens at a district convention"
                  }
                  className="w-full h-[360px] sm:h-[440px] object-cover"
                />
              </div>
            </div>

          </div>

          {/* 4 Pillars of Public Service — Open Architectural Chronicle Showcase */}
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#fff8f5] via-[#f9efe8] to-[#fff6ea] border border-[#e5bdba]/70 p-6 sm:p-10 lg:p-12 shadow-sm">
            {/* Subtle warm glows & heritage dot matrix */}
            <div
              className="absolute inset-0 opacity-[0.035] pointer-events-none"
              style={{
                backgroundImage: "radial-gradient(#9c0019 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />
            <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#ffc329]/20 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#9c0019]/10 blur-3xl pointer-events-none" />

            <div className="relative z-10">
              {/* Showcase Header */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#e5bdba]/70">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#9c0019]/10 border border-[#9c0019]/20 text-[11px] font-bold tracking-widest text-[#9c0019] uppercase mb-2.5">
                    <Sparkles className="w-3 h-3 text-[#c51628]" />
                    <span>{language === "kn" ? "ಪ್ರಮುಖ ಹೋರಾಟ & ಮನ್ನಣೆ" : "PUBLIC RECORD"}</span>
                  </span>
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1e1b19] tracking-tight">
                    {language === "kn" ? (
                      <>
                        ಸಾರ್ವಜನಿಕ ಜೀವನದ{" "}
                        <span className="text-[#9c0019]">ಪ್ರಮುಖ ಮೈಲಿಗಲ್ಲುಗಳು</span>
                      </>
                    ) : (
                      <>
                        Pillars of{" "}
                        <span className="text-[#9c0019]">Public Service</span>
                      </>
                    )}
                  </h3>
                  <div className="h-1 w-20 rounded-full bg-gradient-to-r from-[#9c0019] via-[#c51628] to-[#ffc329] mt-2.5" />
                </div>

                <p className="text-xs sm:text-sm text-[#5c403e] max-w-sm font-medium">
                  {language === "kn"
                    ? "ರೈತ ಹಿತರಕ್ಷಣೆ, ಗುಣಮಟ್ಟದ ರಸ್ತೆ ಹೋರಾಟ ಹಾಗೂ ಆಳಂದ ತಾಲೂಕಿನ ಗ್ರಾಮ ವಾಸ್ತವ್ಯದ ಹೆಜ್ಜೆಗುರುತುಗಳು."
                    : "Action-driven movements across Amarja irrigation, anti-corruption civic audits, and village stays."}
                </p>
              </div>

              {/* Open Chronicle Ledger Rows (No Plain Card Grid) */}
              <div className="divide-y divide-[#e5bdba]/65">
                {achievements.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.num}
                      className="group relative py-6 sm:py-7 px-3 sm:px-5 -mx-3 sm:-mx-5 rounded-2xl hover:bg-white/80 transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-center"
                    >
                      {/* Left: Ordinal + Floating Gradient Icon + Category Tag */}
                      <div className="lg:col-span-4 flex items-center gap-4">
                        <span className="text-2xl sm:text-3xl font-black text-[#9c0019]/20 group-hover:text-[#9c0019]/45 transition-colors w-10 shrink-0 select-none">
                          {item.num}
                        </span>

                        <div
                          className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-105 shrink-0 ${item.iconClass}`}
                        >
                          <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                        </div>

                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full border text-[11px] font-bold uppercase tracking-wider ${item.tagClass}`}
                        >
                          {language === "kn" ? item.tagKn : item.tagEn}
                        </span>
                      </div>

                      {/* Right: Vertical Gradient Accent + Title & Description */}
                      <div className="lg:col-span-8 flex items-stretch gap-4">
                        <div
                          className={`hidden sm:block w-1 rounded-full bg-gradient-to-b ${item.accentBar} opacity-45 group-hover:opacity-100 transition-opacity shrink-0`}
                        />
                        <div className="space-y-1.5">
                          <h4 className="text-lg sm:text-xl font-extrabold text-[#1e1b19] tracking-tight group-hover:text-[#9c0019] transition-colors">
                            {language === "kn" ? item.titleKn : item.titleEn}
                          </h4>
                          <p className="text-xs sm:text-sm text-[#5c403e] leading-relaxed">
                            {language === "kn" ? item.descKn : item.descEn}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Connect CTA */}
          <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-[#28070d] via-[#4a0913] to-[#1e1b19] border border-[#ffc329]/30 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
            <div className="space-y-1 text-center sm:text-left">
              <h4 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                {language === "kn" ? "ಆಳಂದದ ಪ್ರಗತಿಯಲ್ಲಿ ಕೈಜೋಡಿಸಲು ಬಯಸುವಿರಾ?" : "Want to get involved in Aland's progress?"}
              </h4>
              <p className="text-xs sm:text-sm text-[#f5eae6]/75">
                {language === "kn" ? "ಅಧಿಕೃತ ಸದಸ್ಯತ್ವ ನೋಂದಣಿ ಫಾರ್ಮ್ ಭರ್ತಿ ಮಾಡಿ ನಮ್ಮೊಂದಿಗೆ ಸೇರಿ." : "Register for official citizen membership and join our movement."}
              </p>
            </div>
            <Link
              href="/membership"
              className="px-6 py-3 rounded-full bg-gradient-to-r from-[#ffc329] to-[#f59e0b] hover:from-[#fde68a] hover:to-[#ffc329] text-[#1e1b19] font-extrabold text-xs sm:text-sm shadow-lg transition-all shrink-0 inline-flex items-center gap-2"
            >
              <span>{language === "kn" ? "ಸದಸ್ಯತ್ವ ಪಡೆಯಿರಿ" : "Get Membership"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}

