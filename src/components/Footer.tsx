"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { 
  MapPin, 
  Mail, 
  Phone, 
  ArrowRight,
  CheckCircle2,
  HeartHandshake
} from "lucide-react";

export default function Footer() {
  const { language, t } = useLanguage();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      try {
        await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: "Newsletter Subscriber",
            email: email.trim(),
            phone: "0000000000",
            location: "Website Footer",
            message: "Citizen subscribed to constituency newsletter updates.",
            source: "newsletter",
          }),
        });
      } catch (err) {
        console.error("Newsletter submission error:", err);
      }
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 4000);
      setEmail("");
    }
  };

  return (
    <footer 
      className="relative z-10 text-[#1e1b19] overflow-hidden pt-12 sm:pt-16 pb-8 bg-gradient-to-b from-[#faf2ee] via-[#f5ede8] to-[#eee5e0] border-t border-[#e9e1dd]"
      aria-label="Site Footer"
    >
      {/* Decorative aura blobs matching Hero section (no image) */}
      <div className="absolute -left-20 top-0 w-96 h-96 rounded-full bg-amber-200/25 blur-3xl pointer-events-none" />
      <div className="absolute -right-20 bottom-10 w-80 h-80 rounded-full bg-red-100/20 blur-3xl pointer-events-none" />

      <div className="w-[95%] max-w-[1600px] mx-auto relative z-10">
        
        {/* =========================================================
            TOP FLOATING CTA BANNER - CLEAN SURFACE
            ========================================================= */}
        <div className="relative rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 mb-12 sm:mb-14 overflow-hidden border border-[#e9e1dd] shadow-[0_8px_30px_rgba(28,25,23,0.06)] bg-white text-[#1e1b19]">
          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            
            {/* Left Headline */}
            <div className="space-y-1.5 max-w-2xl">
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#1e1b19] tracking-tight leading-snug">
                {language === "kn"
                  ? "ಆಳಂದದ ಅಭಿವೃದ್ಧಿಗಾಗಿ, ಬನ್ನಿ ಒಂದಾಗಿ ಸಾಗೋಣ!"
                  : "For the development of Aland, let us walk together as one!"}
              </h3>
              <p className="text-lg sm:text-xl lg:text-2xl font-bold text-[#9c0019]">
                {language === "kn"
                  ? "ನಮ್ಮ ಆಳಂದ, ನಮ್ಮ ಜವಾಬ್ದಾರಿ, ನಮ್ಮ ಭವಿಷ್ಯ!"
                  : "Our Aland, Our Responsibility, Our Future!"}
              </p>
            </div>

            {/* Right Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 shrink-0">
              {/* Button 1: Support Now -> (Crimson Button) */}
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#9c0019] hover:bg-[#c51628] text-white font-semibold text-xs sm:text-sm transition-all duration-200 shadow-md shadow-red-900/20 cursor-pointer"
              >
                <span>{t("ಬೆಂಬಲಿಸಿ", "Support Now")}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              {/* Button 2: Membership Registration (Saffron Gold) */}
              <Link
                href="/membership"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#ffc329] hover:bg-[#f9bd22] text-[#1e1b19] font-bold text-xs sm:text-sm transition-all duration-200 shadow-sm cursor-pointer"
              >
                <HeartHandshake className="w-4 h-4 text-[#1e1b19]" />
                <span>{t("ಸದಸ್ಯತ್ವ ನೋಂದಣಿ", "Membership Registration")}</span>
              </Link>
            </div>

          </div>
        </div>

        {/* =========================================================
            MAIN 4-COLUMN FOOTER CONTENT
            ========================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 sm:pb-16 border-b border-[#e9e1dd]">
          
          {/* Column 1 (lg:col-span-4): Logo + Description + Social Icons */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
            <div>
              {/* Logo (Karnataka yellow/red icon + Leader Name) */}
              <Link href="/" className="flex items-center gap-3 group mb-4">
                <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-amber-400 via-red-500 to-amber-500 p-[2px] shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform shrink-0">
                  <div className="w-full h-full rounded-full bg-[#1e1b19] flex items-center justify-center">
                    <span className="font-extrabold text-amber-400 text-lg">ಹ</span>
                  </div>
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-[#9c0019] text-lg sm:text-xl tracking-tight leading-tight group-hover:text-[#c51628] transition-colors">
                    {language === "kn" ? "ಹರ್ಷಾನಂದ ಗುತ್ತೇದಾರ" : "Harshanand Guttedar"}
                  </span>
                  <span className="text-[#5c403e] text-xs sm:text-sm font-semibold">
                    {language === "kn" ? "ಜನನಾಯಕ • ಕಲಬುರಗಿ" : "Public Leader • Kalaburagi"}
                  </span>
                </div>
              </Link>

              {/* Description */}
              <p className="text-[#5c403e] text-xs sm:text-sm leading-relaxed max-w-sm">
                {language === "kn"
                  ? "ಆಳಂದ ವಿಧಾನಸಭಾ ಕ್ಷೇತ್ರದ ಜನರ ಆಶಯಗಳು, ಸ್ಥಳೀಯ ಸಮಸ್ಯೆಗಳು ಮತ್ತು ಸಮಗ್ರ ಅಭಿವೃದ್ಧಿಯ ಕನಸುಗಳಿಗೆ ಆದ್ಯತೆ ನೀಡುವ ಜನಪರ ಸಂಕಲ್ಪ."
                  : "Dedicated to prioritizing the aspirations of Aland's people, resolving local issues, and realizing dreams of sustainable progress."}
              </p>
            </div>

            {/* Circular Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              {/* Facebook */}
              <a
                href="https://www.facebook.com/profile.php?id=100063403647001"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-8 h-8 rounded-full bg-white border border-[#e9e1dd] hover:bg-[#ffc329] text-[#1e1b19] flex items-center justify-center font-bold text-xs transition-transform hover:scale-110 shadow-sm"
              >
                f
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/harshaguttedar.bjp?fqnt=MTd0aXYxdWU0YmR4YQ=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-8 h-8 rounded-full bg-white border border-[#e9e1dd] hover:bg-[#ffc329] text-[#1e1b19] flex items-center justify-center transition-transform hover:scale-110 shadow-sm"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>

              {/* X / Twitter */}
              <a
                href="https://x.com/harshaguttedar7?s=11"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
                className="w-8 h-8 rounded-full bg-white border border-[#e9e1dd] hover:bg-[#ffc329] text-[#1e1b19] flex items-center justify-center font-bold text-xs transition-transform hover:scale-110 shadow-sm"
              >
                𝕏
              </a>

              {/* YouTube */}
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-8 h-8 rounded-full bg-white border border-[#e9e1dd] hover:bg-[#ffc329] text-[#1e1b19] flex items-center justify-center transition-transform hover:scale-110 shadow-sm"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
                </svg>
              </a>

              {/* WhatsApp */}
              <a
                href="https://whatsapp.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-8 h-8 rounded-full bg-white border border-[#e9e1dd] hover:bg-[#ffc329] text-[#1e1b19] flex items-center justify-center transition-transform hover:scale-110 shadow-sm"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2 (lg:col-span-2): Leadership & Roots */}
          <div className="lg:col-span-2">
            <h4 className="text-[#1e1b19] font-bold text-base tracking-tight mb-4">
              {language === "kn" ? "ನಾಯಕತ್ವ & ಪರಿಚಯ" : "Leadership"}
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#5c403e]">
              <li>
                <Link href="/" className="hover:text-[#9c0019] transition-colors">
                  {language === "kn" ? "ಮುಖಪುಟ" : "Home"}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#9c0019] transition-colors">
                  {language === "kn" ? "ಪರಿಚಯ" : "About"}
                </Link>
              </li>
              <li>
                <Link href="/journey" className="hover:text-[#9c0019] transition-colors">
                  {language === "kn" ? "ಜೀವನ ಪಯಣ" : "Journey"}
                </Link>
              </li>
              <li>
                <Link href="/public-life" className="hover:text-[#9c0019] transition-colors">
                  {language === "kn" ? "ಸಾರ್ವಜನಿಕ ಜೀವನ" : "Public Life"}
                </Link>
              </li>
              <li>
                <Link href="/family" className="hover:text-[#9c0019] transition-colors">
                  {language === "kn" ? "ಕುಟುಂಬ & ಪರಂಪರೆ" : "Family Heritage"}
                </Link>
              </li>
              <li>
                <Link href="/vision" className="hover:text-[#9c0019] transition-colors">
                  {language === "kn" ? "ದೂರದೃಷ್ಟಿ 2030" : "Vision 2030"}
                </Link>
              </li>
              <li>
                <Link href="/aland" className="hover:text-[#9c0019] transition-colors">
                  {language === "kn" ? "ಆಳಂದ ತಾಲೂಕು" : "Aland Taluk"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 (lg:col-span-3): Initiatives & Public Engagement */}
          <div className="lg:col-span-3">
            <h4 className="text-[#1e1b19] font-bold text-base tracking-tight mb-4">
              {language === "kn" ? "ಯೋಜನೆಗಳು & ಜನಸಂಪರ್ಕ" : "Initiatives & Media"}
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#5c403e]">
              <li>
                <Link href="/farmers" className="hover:text-[#9c0019] transition-colors">
                  {language === "kn" ? "ರೈತರ ರಫ್ತು ಕೇಂದ್ರ" : "Farmer Export Hub"}
                </Link>
              </li>
              <li>
                <Link href="/initiatives" className="hover:text-[#9c0019] transition-colors">
                  {language === "kn" ? "ಅಭಿವೃದ್ಧಿ ಯೋಜನೆಗಳು" : "Development Initiatives"}
                </Link>
              </li>
              <li>
                <Link href="/public-work" className="hover:text-[#9c0019] transition-colors">
                  {language === "kn" ? "ಸಾರ್ವಜನಿಕ ಕಾಮಗಾರಿಗಳು" : "Public Works"}
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-[#9c0019] transition-colors">
                  {language === "kn" ? "ಸಮಾವೇಶ & ಸಭೆಗಳು" : "Events & Rallies"}
                </Link>
              </li>
              <li>
                <Link href="/articles" className="hover:text-[#9c0019] transition-colors">
                  {language === "kn" ? "ಲೇಖನಗಳು & ಬ್ಲಾಗ್" : "Articles & Insights"}
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#9c0019] transition-colors">
                  {language === "kn" ? "ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು (FAQ)" : "FAQ's"}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#9c0019] transition-colors">
                  {language === "kn" ? "ಕಚೇರಿ ಸಂಪರ್ಕಿಸಿ" : "Contact Office"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4 (lg:col-span-3): Contact Us & Mini Email Newsletter */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-[#1e1b19] font-bold text-base tracking-tight mb-4">
              {language === "kn" ? "ಕಚೇರಿ ಸಂಪರ್ಕ" : "Contact Us"}
            </h4>

            {/* Address */}
            <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#5c403e]">
              <MapPin className="w-4 h-4 text-[#9c0019] shrink-0 mt-0.5" />
              <span>{language === "kn" ? "ಕಲಬುರಗಿ, ಕರ್ನಾಟಕ, ಭಾರತ" : "Kalaburagi, Karnataka, India"}</span>
            </div>

            {/* Email */}
            <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#5c403e]">
              <Mail className="w-4 h-4 text-[#9c0019] shrink-0" />
              <a href="mailto:contact@harshanand.org" className="hover:text-[#9c0019] transition-colors">
                contact@harshanand.org
              </a>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#5c403e]">
              <Phone className="w-4 h-4 text-[#9c0019] shrink-0" />
              <a href="tel:+918472250148" className="hover:text-[#9c0019] transition-colors font-semibold">
                +91 8472 250148
              </a>
            </div>

            {/* Mini Email Newsletter Input */}
            <div className="pt-2">
              <span className="text-[11px] text-[#5c403e] block mb-1.5 font-medium">
                {language === "kn" ? "ಮಾಹಿತಿ ಪತ್ರಕ್ಕೆ ಚಂದಾದಾರರಾಗಿ" : "Mini Email Newsletter"}
              </span>

              {subscribed ? (
                <div className="flex items-center gap-1.5 text-xs text-emerald-800 bg-emerald-50 p-2.5 rounded-full border border-emerald-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>{t("ಧನ್ಯವಾದಗಳು! ನೋಂದಾಯಿಸಲಾಗಿದೆ.", "Subscribed successfully!")}</span>
                </div>
              ) : (
                <form 
                  onSubmit={handleNewsletterSubmit}
                  className="rounded-full border border-[#e9e1dd] bg-white p-1 flex items-center shadow-sm"
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={language === "kn" ? "ಇಮೇಲ್ ನಮೂದಿಸಿ" : "Enter Email"}
                    required
                    className="bg-transparent text-[#1e1b19] placeholder-[#906f6d] text-xs px-3 focus:outline-none flex-grow min-w-0"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1 bg-[#9c0019] hover:bg-[#c51628] text-white rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors shrink-0 shadow cursor-pointer"
                  >
                    <span>{t("ಸಲ್ಲಿಸಿ", "Submit")}</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>

        {/* =========================================================
            BOTTOM COPYRIGHT BAR
            ========================================================= */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-[#5c403e]">
          <div>
            © 2026 Harshanand Guttedar. All Rights Reserved. | <span className="font-sans">ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.</span>
          </div>

          <div className="flex items-center gap-4 text-[11px] sm:text-xs text-[#5c403e]">
            <Link href="#privacy" className="hover:text-[#9c0019] transition-colors">
              {language === "kn" ? "ಗೌಪ್ಯತಾ ನೀತಿ" : "Privacy Policy"}
            </Link>
            <span>|</span>
            <Link href="#terms" className="hover:text-[#9c0019] transition-colors">
              {language === "kn" ? "ನಿಯಮಗಳು & ಷರತ್ತುಗಳು" : "Terms & Conditions"}
            </Link>
            <span>|</span>
            <Link href="#disclaimer" className="hover:text-[#9c0019] transition-colors">
              {language === "kn" ? "ಹಕ್ಕುತ್ಯಾಗ" : "Disclaimers"}
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
