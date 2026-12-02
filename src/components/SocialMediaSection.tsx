"use client";

import React, { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { ExternalLink, Camera, Share2, ArrowRight } from "lucide-react";

const SOCIAL_URLS = {
  facebook: "https://www.facebook.com/profile.php?id=100063403647001",
  instagram: "https://www.instagram.com/harshaguttedar.bjp?fqnt=MTd0aXYxdWU0YmR4YQ==",
  instagramEmbed: "https://www.instagram.com/harshaguttedar.bjp/embed/",
  x: "https://x.com/harshaguttedar7?s=11",
  xTimelineHref: "https://x.com/harshaguttedar7",
};

declare global {
  interface Window {
    twttr?: {
      widgets?: {
        load: (element?: HTMLElement | null) => void;
      };
    };
  }
}

export default function SocialMediaSection() {
  const { language } = useLanguage();
  const fbBoxRef = useRef<HTMLDivElement>(null);
  const xBoxRef = useRef<HTMLDivElement>(null);
  const [fbWidth, setFbWidth] = useState<number>(400);

  // Match Facebook Page Plugin width parameter cleanly to its responsive column (180..500px)
  useEffect(() => {
    const el = fbBoxRef.current;
    if (!el) return;

    const updateWidth = () => {
      const measured = Math.round(el.clientWidth);
      if (measured > 0) {
        setFbWidth(Math.max(240, Math.min(500, measured)));
      }
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Load official X (Twitter) widgets.js once and re-bind timeline container
  useEffect(() => {
    if (window.twttr?.widgets) {
      window.twttr.widgets.load(xBoxRef.current);
      return;
    }

    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://platform.x.com/widgets.js"]'
    );
    if (existing) {
      const onLoad = () => window.twttr?.widgets?.load(xBoxRef.current);
      existing.addEventListener("load", onLoad);
      return () => existing.removeEventListener("load", onLoad);
    }

    const script = document.createElement("script");
    script.src = "https://platform.x.com/widgets.js";
    script.async = true;
    script.charset = "utf-8";
    script.onload = () => window.twttr?.widgets?.load(xBoxRef.current);
    document.body.appendChild(script);
  }, []);

  const fbEmbedSrc =
    "https://www.facebook.com/plugins/page.php?href=" +
    encodeURIComponent(SOCIAL_URLS.facebook) +
    `&tabs=timeline&width=${fbWidth}&height=520&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true`;

  return (
    <section
      id="social-media"
      className="relative z-10 py-14 sm:py-20 lg:py-24 bg-gradient-to-b from-[#fff8f5] via-[#f9efe8] to-[#faf2ee] text-[#1e1b19] border-t border-[#e5bdba]/60 overflow-hidden"
      aria-label="Follow Us On Social Media"
    >
      {/* Subtle theme glows & dot texture matching Hero & Quick Services */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#9c0019 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
      />
      <div className="absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-[#ffc329]/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 left-1/4 w-96 h-96 rounded-full bg-[#9c0019]/10 blur-3xl pointer-events-none" />

      <div className="w-[95%] max-w-[1600px] mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-12">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#9c0019]/10 border border-[#9c0019]/20 text-[11px] sm:text-xs font-bold tracking-widest text-[#9c0019] uppercase mb-2.5">
              <Share2 className="w-3 h-3 text-[#c51628]" />
              <span>{language === "kn" ? "ಸಾಮಾಜಿಕ ಸಂಪರ್ಕ" : "CONNECT WITH US"}</span>
            </span>

            <h2 className="text-2xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-[#1e1b19] leading-tight">
              {language === "kn" ? (
                <>
                  ಸಾಮಾಜಿಕ ಜಾಲತಾಣಗಳಲ್ಲಿ{" "}
                  <span className="text-[#9c0019]">ನಮ್ಮನ್ನು ಹಿಂಬಾಲಿಸಿ</span>
                </>
              ) : (
                <>
                  Follow Us On{" "}
                  <span className="text-[#9c0019]">Social Media</span>
                </>
              )}
            </h2>
            <div className="h-1 w-20 rounded-full bg-gradient-to-r from-[#9c0019] via-[#c51628] to-[#ffc329] mt-2.5" />
          </div>

          <p className="text-xs sm:text-sm text-[#5c403e] max-w-md font-medium">
            {language === "kn"
              ? "ಶ್ರೀ ಹರ್ಷಾನಂದ ಗುತ್ತೇದಾರ ಅವರ ಅಧಿಕೃತ ಫೇಸ್‌ಬುಕ್, ಎಕ್ಸ್ (X) ಹಾಗೂ ಇನ್‌ಸ್ಟಾಗ್ರಾಮ್ ಖಾತೆಗಳ ನೇರ ನವೀಕರಣಗಳು."
              : "Live official updates straight from Shri Harshanand Guttedar's Facebook, X (Twitter), and Instagram channels."}
          </p>
        </div>

        {/* 3 Equal Columns — Official Live Social Embeds */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 xl:gap-7 items-stretch">

          {/* ==========================================================
              CARD 1: FACEBOOK — Official Scrollable Page Timeline
              ========================================================== */}
          <div className="relative overflow-hidden bg-white rounded-2xl border border-[#e9e1dd] p-4 sm:p-5 shadow-[0_10px_30px_-8px_rgba(28,25,23,0.08)] flex flex-col">
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#9c0019] via-[#c51628] to-[#ffc329]" />

            {/* Card Header */}
            <div className="flex items-center justify-between gap-2 pb-3.5 pt-1">
              <a
                href={SOCIAL_URLS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 group"
              >
                <span className="w-8 h-8 rounded-xl bg-[#ffdad7]/70 border border-[#e5bdba] text-[#9c0019] flex items-center justify-center font-black text-base shadow-2xs group-hover:bg-[#9c0019] group-hover:text-white transition-colors">
                  f
                </span>
                <div>
                  <span className="block text-base sm:text-lg font-extrabold text-[#1e1b19] leading-tight group-hover:text-[#9c0019] transition-colors">
                    Facebook
                  </span>
                  <span className="block text-[11px] text-[#5c403e] font-medium">
                    {language === "kn" ? "ಹರ್ಷಾನಂದ ಗುತ್ತೇದಾರ" : "Harshanand Guttedar"}
                  </span>
                </div>
              </a>

              <a
                href={SOCIAL_URLS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#faf2ee] hover:bg-[#9c0019] text-[#9c0019] hover:text-white border border-[#e5bdba] text-[11px] font-bold transition-colors shrink-0"
              >
                <span>{language === "kn" ? "ತೆರೆಯಿರಿ" : "Open"}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Live Scrollable Facebook Page Plugin Container */}
            <div
              ref={fbBoxRef}
              className="h-[520px] w-full rounded-xl border border-[#e9e1dd] bg-[#fff8f5] overflow-y-auto overflow-x-hidden flex justify-center custom-scrollbar"
            >
              <iframe
                src={fbEmbedSrc}
                title="Harshanand Guttedar Official Facebook Page"
                width={fbWidth}
                height={520}
                className="border-0 block"
                scrolling="yes"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              />
            </div>

            {/* Card Footer CTA */}
            <a
              href={SOCIAL_URLS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3.5 w-full py-2.5 px-4 rounded-full bg-[#faf2ee] hover:bg-[#9c0019] text-[#1e1b19] hover:text-white border border-[#e9e1dd] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <span>{language === "kn" ? "ಫೇಸ್‌ಬುಕ್ ಪುಟದಲ್ಲಿ ಹಿಂಬಾಲಿಸಿ" : "Follow on Facebook"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* ==========================================================
              CARD 2: X (TWITTER) — Official Live X Timeline Embed
              ========================================================== */}
          <div className="relative overflow-hidden bg-white rounded-2xl border border-[#e9e1dd] p-4 sm:p-5 shadow-[0_10px_30px_-8px_rgba(28,25,23,0.08)] flex flex-col">
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#1e1b19] via-[#853108] to-[#ffc329]" />

            {/* Card Header */}
            <div className="flex items-center justify-between gap-2 pb-3.5 pt-1">
              <a
                href={SOCIAL_URLS.x}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 group"
              >
                <span className="w-8 h-8 rounded-xl bg-[#f4ece8] border border-[#e9e1dd] text-[#1e1b19] flex items-center justify-center font-black text-base shadow-2xs group-hover:bg-[#1e1b19] group-hover:text-[#ffc329] transition-colors">
                  𝕏
                </span>
                <div>
                  <span className="block text-base sm:text-lg font-extrabold text-[#1e1b19] leading-tight group-hover:text-[#9c0019] transition-colors">
                    X (Twitter)
                  </span>
                  <span className="block text-[11px] text-[#5c403e] font-medium">
                    @harshaguttedar7
                  </span>
                </div>
              </a>

              <a
                href={SOCIAL_URLS.x}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#faf2ee] hover:bg-[#1e1b19] text-[#1e1b19] hover:text-white border border-[#e9e1dd] text-[11px] font-bold transition-colors shrink-0"
              >
                <span>{language === "kn" ? "ತೆರೆಯಿರಿ" : "Open"}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Live X Timeline Container */}
            <div
              ref={xBoxRef}
              className="h-[520px] w-full rounded-xl border border-[#e9e1dd] bg-[#fff8f5] overflow-y-auto custom-scrollbar"
            >
              <a
                className="twitter-timeline flex flex-col items-center justify-center h-full p-6 text-center space-y-3 text-[#5c403e] hover:text-[#9c0019] transition-colors"
                data-height="518"
                data-theme="light"
                data-chrome="noborders transparent"
                href={SOCIAL_URLS.xTimelineHref}
              >
                <span className="w-14 h-14 rounded-full bg-[#faf2ee] border border-[#e5bdba] flex items-center justify-center text-2xl font-black text-[#1e1b19]">
                  𝕏
                </span>
                <span className="font-bold text-sm text-[#1e1b19]">
                  {language === "kn"
                    ? "@harshaguttedar7 ಅವರ ಎಕ್ಸ್ ಪೋಸ್ಟ್‌ಗಳು ಲೋಡ್ ಆಗುತ್ತಿವೆ..."
                    : "Loading live posts from @harshaguttedar7..."}
                </span>
                <span className="text-xs text-[#5c403e] max-w-xs">
                  {language === "kn"
                    ? "ನೇರ ಟೈಮ್‌ಲೈನ್ ಕಾಣಿಸದಿದ್ದರೆ (ಅಥವಾ ಬ್ರೌಸರ್ ನಿರ್ಬಂಧಿಸಿದ್ದರೆ), ಕೆಳಗಿನ ಬಟನ್ ಮೂಲಕ X ಪ್ರೊಫೈಲ್ ವೀಕ್ಷಿಸಿ."
                    : "If your browser blocks third-party embeds, tap below to open the live X profile directly."}
                </span>
              </a>
            </div>

            {/* Card Footer CTA */}
            <a
              href={SOCIAL_URLS.x}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3.5 w-full py-2.5 px-4 rounded-full bg-[#1e1b19] hover:bg-[#9c0019] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              <span className="font-black">𝕏</span>
              <span>{language === "kn" ? "X ನಲ್ಲಿ ಹಿಂಬಾಲಿಸಿ" : "Follow on X"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* ==========================================================
              CARD 3: INSTAGRAM — Official Live Profile Embed
              ========================================================== */}
          <div className="relative overflow-hidden bg-white rounded-2xl border border-[#e9e1dd] p-4 sm:p-5 shadow-[0_10px_30px_-8px_rgba(28,25,23,0.08)] flex flex-col">
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#d97706] via-[#ffc329] to-[#9c0019]" />

            {/* Card Header */}
            <div className="flex items-center justify-between gap-2 pb-3.5 pt-1">
              <a
                href={SOCIAL_URLS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 group"
              >
                <span className="w-8 h-8 rounded-xl bg-[#ffc329]/25 border border-amber-300/70 text-[#853108] flex items-center justify-center shadow-2xs group-hover:bg-[#ffc329] group-hover:text-[#1e1b19] transition-colors">
                  <Camera className="w-4 h-4" />
                </span>
                <div>
                  <span className="block text-base sm:text-lg font-extrabold text-[#1e1b19] leading-tight group-hover:text-[#9c0019] transition-colors">
                    Instagram
                  </span>
                  <span className="block text-[11px] text-[#5c403e] font-medium">
                    @harshaguttedar.bjp
                  </span>
                </div>
              </a>

              <a
                href={SOCIAL_URLS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#faf2ee] hover:bg-[#ffc329] text-[#795900] hover:text-[#1e1b19] border border-amber-300/60 text-[11px] font-bold transition-colors shrink-0"
              >
                <span>{language === "kn" ? "ತೆರೆಯಿರಿ" : "Open"}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Official Live Scrollable Instagram Profile Embed */}
            <div className="h-[520px] w-full rounded-xl border border-[#e9e1dd] bg-[#fff8f5] overflow-y-auto overflow-x-hidden custom-scrollbar">
              <iframe
                src={SOCIAL_URLS.instagramEmbed}
                title="Harshanand Guttedar Official Instagram Profile"
                className="w-full h-full border-0 block"
                scrolling="yes"
                allow="clipboard-write; encrypted-media; picture-in-picture; web-share"
              />
            </div>

            {/* Card Footer CTA */}
            <a
              href={SOCIAL_URLS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3.5 w-full py-2.5 px-4 rounded-full bg-[#ffc329] hover:bg-[#f9bd22] text-[#1e1b19] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              <Camera className="w-4 h-4" />
              <span>{language === "kn" ? "ಇನ್‌ಸ್ಟಾಗ್ರಾಮ್‌ನಲ್ಲಿ ಹಿಂಬಾಲಿಸಿ" : "Follow on Instagram"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
