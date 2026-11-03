"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeroBanner from "@/components/common/PageHeroBanner";
import { useLanguage } from "@/context/LanguageContext";
import { Compass, Calendar, ArrowRight, Quote, Heart, CheckCircle2 } from "lucide-react";

export default function JourneyPage() {
  const { language } = useLanguage();

  const chapters = [
    {
      periodKn: "ಬಾಲ್ಯ & ರಾಜಕೀಯ ಪರಂಪರೆ",
      periodEn: "Roots & Political Legacy",
      titleKn: "ಮಾಜಿ ಶಾಸಕ ಸುಭಾಷ್ ಆರ್. ಗುತ್ತೇದಾರ್ ಅವರ ಮಾರ್ಗದರ್ಶನ",
      titleEn: "Under the Guidance of Former MLA Subhash R. Guttedar",
      descKn: "ಆಳಂದದ ಹಿರಿಯ ನಾಯಕ ಸುಭಾಷ್ ಆರ್. ಗುತ್ತೇದಾರ್ ಅವರ ಪುತ್ರರಾಗಿ, ತಂದೆಯ ರಾಜಕೀಯ ನೆರಳಿನಲ್ಲಿ ಬೆಳೆದು ಚಿಕ್ಕ ವಯಸ್ಸಿನಿಂದಲೇ ಸಾರ್ವಜನಿಕ ಸೇವೆ ಮತ್ತು ಕೃಷಿಕರ ಏಳಿಗೆಗೆ ಮುಡಿಪಾದರು.",
      descEn: "Raised under the political guidance of senior leader and former MLA Subhash R. Guttedar, absorbing dedicated public service ethics from an early age.",
      imageLabelKn: "ಬಾಲ್ಯ, ಕೌಟುಂಬಿಕ ಪರಂಪರೆ ಮತ್ತು ಆರಂಭಿಕ ಹೆಜ್ಜೆಗಳು",
      imageLabelEn: "Family Heritage & Early Public Exposure",
      imageUrl: "/images/tur-dal-farms.jpg",
    },
    {
      periodKn: "ಜನಾದೇಶ & ಹ್ಯಾಟ್ರಿಕ್ ಜಯ",
      periodEn: "3x Zilla Panchayat Hat-trick",
      titleKn: "ಕಲಬುರಗಿ ಜಿಲ್ಲಾ ಪಂಚಾಯತ್ ಸತತ 3 ಬಾರಿ ಗೆಲುವು",
      titleEn: "Historic Hat-Trick in District Panchayat",
      descKn: "ಕಲಬುರಗಿ ಜಿಲ್ಲಾ ಪಂಚಾಯತ್ ಚುನಾವಣೆಯಲ್ಲಿ ಆಳಂದ ಭಾಗದ ಜನರ ಪ್ರೀತಿ-ವಿಶ್ವಾಸದಿಂದ ಸತತವಾಗಿ 3 ಬಾರಿ ಜಯಗಳಿಸಿ, ಹ್ಯಾಟ್ರಿಕ್ ಗೆಲುವಿನ ಮೂಲಕ ಅಭಿವೃದ್ಧಿ ಕಾಮಗಾರಿಗಳ ಜವಾಬ್ದಾರಿ ಹೊತ್ತರು.",
      descEn: "Secured a historic hat-trick victory by winning Kalaburagi District Panchayat elections three consecutive times with sweeping citizen support.",
      imageLabelKn: "ಜಿಲ್ಲಾ ಪಂಚಾಯತ್ ಚುನಾವಣೆ ಮತ್ತು ಸಾರ್ವಜನಿಕ ಭೇಟಿ",
      imageLabelEn: "District Panchayat Elections & Citizen Mandate",
      imageUrl: "/images/townhall-aland.jpg",
    },
    {
      periodKn: "ಸಾಮಾಜಿಕ ಕ್ರಾಂತಿ",
      periodEn: "SRG Foundation & Social Service",
      titleKn: "ಎಸ್.ಆರ್.ಜಿ ಫೌಂಡೇಶನ್ & ಭಾರತ್ ವಿಕಾಸ್ ಅಕಾಡೆಮಿ",
      titleEn: "SRG Foundation & Bharat Vikas Academy",
      descKn: "ಬಡ ಹೆಣ್ಣುಮಗಳ ಓಪನ್ ಹಾರ್ಟ್ ಸರ್ಜರಿಗೆ ಪೂರ್ಣ ₹2,50,000 ಧನಸಹಾಯ, 'ಸರ್ಕಾರಿ ಸೇವೆ ಮನೆ ಬಾಗಿಲಿಗೆ' ಯೋಜನೆ ಹಾಗೂ ಯುವಜನತೆಗೆ ಉಚಿತ ಕೌಶಲ್ಯ ತರಬೇತಿ ಕೇಂದ್ರಗಳ ಮುನ್ನಡೆಸಿದರು.",
      descEn: "Provided full ₹2.5 lakh aid for girl child open-heart surgery, championed doorstep governance, and mobilized rural youth vocational skills.",
      imageLabelKn: "ವೈದ್ಯಕೀಯ ನೆರವು ಮತ್ತು ಯುವ ಕೌಶಲ್ಯ ಕೇಂದ್ರಗಳು",
      imageLabelEn: "Healthcare Assistance & Youth Training Centers",
      imageUrl: "/images/health-camp.jpg",
    },
    {
      periodKn: "ಜನಪರ ಹೋರಾಟ & ಸನ್ಮಾನ",
      periodEn: "Public Struggles & Leader Award",
      titleKn: "ರೈತರ ಪರ ಹೋರಾಟ & ಕರ್ನಾಟಕ ಟಿವಿ ಲೀಡರ್ ಅವಾರ್ಡ್",
      titleEn: "Farmer Advocacy & Karnataka TV Leader Award",
      descKn: "ಅಮರ್ಜಾ ಅಣೆಕಟ್ಟು ಕಬ್ಬು ಬೆಳೆಗಾರರ ಬಾಕಿ ಹಣ ಪಾವತಿ ಮತ್ತು ಕಳಪೆ ರಸ್ತೆಗಳ ವಿರುದ್ಧ ಹೋರಾಟ. ಯುವ ನಾಯಕತ್ವಕ್ಕೆ 'ಕರ್ನಾಟಕ ಟಿವಿ ಲೀಡರ್ ಅವಾರ್ಡ್ (ಜನಮೆಚ್ಚಿದ ಯುವನಾಯಕ)' ಗೌರವ.",
      descEn: "Led public struggles for Amarja irrigation and road quality. Honored with Karnataka TV Leader Award as People's Appreciated Young Leader.",
      imageLabelKn: "ಸಾರ್ವಜನಿಕ ಸಮಾವೇಶ ಮತ್ತು ಜನಮೆಚ್ಚಿದ ಯುವನಾಯಕ ಸನ್ಮಾನ",
      imageLabelEn: "Public Assemblies & State Youth Leadership Honor",
      imageUrl: "/images/public-rally.jpg",
    },
  ];

  return (
    <main className="min-h-screen bg-white text-slate-900 relative overflow-x-hidden">
      <Navbar />

      <PageHeroBanner
        badgeKn="ಜೀವನ ಪಯಣ"
        badgeEn="LIFE & LEADERSHIP JOURNEY"
        titleKn={
          <>
            ಹರ್ಷಾನಂದ ಗುತ್ತೇದಾರ ಅವರ{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-red-400">
              ಜೀವನ ಪಯಣ
            </span>
          </>
        }
        titleEn={
          <>
            The Inspiring Journey of{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-red-400">
              Harshanand Guttedar
            </span>
          </>
        }
        subtitleKn="ಗ್ರಾಮೀಣ ಕೃಷಿ ಹಿನ್ನೆಲೆಯಿಂದ ಕಲಬುರಗಿಯ ವಿಶ್ವಾಸಾರ್ಹ ಜನನಾಯಕನಾಗಿ ಬೆಳೆದ ಸಾರ್ಥಕ ಸೇವಾ ಪಯಣದ ಮಹತ್ವದ ಘಟ್ಟಗಳು."
        subtitleEn="From humble roots in Aland to becoming a trusted voice for farmers and citizens across Kalyana Karnataka."
        breadcrumbLabelKn="ಜೀವನ ಪಯಣ"
        breadcrumbLabelEn="Journey"
        icon={Compass}
      />

      <section className="py-12 sm:py-16 lg:py-20 bg-white" aria-label="Journey Chapters">
        <div className="w-full px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-20 max-w-5xl mx-auto space-y-16">
          
          {/* Opening Personal Reflection Quote */}
          <div className="p-8 sm:p-10 rounded-3xl bg-amber-50/80 border border-amber-200/90 shadow-sm relative">
            <Quote className="w-10 h-10 text-amber-500/30 absolute top-6 right-6" />
            <p className="text-base sm:text-lg lg:text-xl font-medium text-slate-800 leading-relaxed italic">
              {language === "kn"
                ? "“ಜನಸೇವೆ ಎನ್ನುವುದು ಕೇವಲ ರಾಜಕೀಯವಲ್ಲ; ಅದು ನಮ್ಮ ಹಿರಿಯರು ಕಲಿಸಿಕೊಟ್ಟ ಧರ್ಮ, ನಮ್ಮ ಮಣ್ಣಿಗೆ ಸಲ್ಲಿಸಬೇಕಾದ ಕೃತಜ್ಞತೆ. ಪ್ರತಿಯೊಬ್ಬ ಕಷ್ಟದಲ್ಲಿರುವ ರೈತನ ಮುಖದಲ್ಲಿ ನೆಮ್ಮದಿ ಕಾಣುವುದೇ ನನ್ನ ಜೀವನದ ಅತಿ ದೊಡ್ಡ ಸಾರ್ಥಕತೆ.”"
                : "“Public service is not about politics; it is the sacred duty taught by our elders and a debt of gratitude to our soil. Bringing peace and dignity to every struggling farmer is the highest fulfillment of my life.”"}
            </p>
            <div className="mt-4 pt-4 border-t border-amber-200 flex items-center gap-3">
              <span className="font-extrabold text-slate-900 text-sm">
                {language === "kn" ? "— ಶ್ರೀ ಹರ್ಷಾನಂದ ಗುತ್ತೇದಾರ" : "— Shri Harshanand Guttedar"}
              </span>
            </div>
          </div>

          {/* Chapters List */}
          <div className="space-y-12 sm:space-y-16">
            {chapters.map((ch, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center border-b border-slate-100 pb-12 sm:pb-16 last:border-b-0"
              >
                {/* Photo (md:col-span-5) */}
                <div className={`md:col-span-5 ${idx % 2 === 1 ? "md:order-2" : ""}`}>
                  <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-slate-100 group">
                    <img
                      src={ch.imageUrl}
                      alt={language === "kn" ? ch.imageLabelKn : ch.imageLabelEn}
                      className="w-full h-64 sm:h-72 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>

                {/* Narrative (md:col-span-7) */}
                <div className={`md:col-span-7 space-y-3 ${idx % 2 === 1 ? "md:order-1" : ""}`}>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-xs font-bold text-slate-700">
                    <Calendar className="w-3.5 h-3.5 text-[#b91c1c]" />
                    <span>{language === "kn" ? ch.periodKn : ch.periodEn}</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
                    {language === "kn" ? ch.titleKn : ch.titleEn}
                  </h3>

                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                    {language === "kn" ? ch.descKn : ch.descEn}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Link to Vision Page */}
          <div className="p-8 rounded-3xl bg-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h4 className="text-xl font-bold tracking-tight">
                {language === "kn" ? "ಕಲಬುರಗಿಯ ಭವಿಷ್ಯದ ಕನಸುಗಳನ್ನು ತಿಳಿಯಿರಿ" : "Discover our Vision 2030 for Kalaburagi"}
              </h4>
              <p className="text-xs text-slate-300 mt-1">
                {language === "kn" ? "ನಮ್ಮ ಮುಂದಿನ ದಶಕದ ಪ್ರಮುಖ ಯೋಜನೆಗಳು ಮತ್ತು ದಿಕ್ಸೂಚಿ." : "Read the strategic roadmap for farmer exports and youth jobs."}
              </p>
            </div>
            <Link
              href="/vision"
              className="px-6 py-3 rounded-full bg-[#b91c1c] hover:bg-[#991b1b] text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-all shrink-0"
            >
              <span>{language === "kn" ? "ದೂರದೃಷ್ಟಿ ಪುಟಕ್ಕೆ ಭೇಟಿ ನೀಡಿ" : "View Vision 2030"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}

