"use client";

import React, { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import {
  ExternalLink,
  Camera,
  Share2,
  ArrowRight,
  MapPin,
  BadgeCheck,
  Heart,
  Repeat2,
} from "lucide-react";
import type { XProfilePayload } from "@/app/api/social/x-profile/route";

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
        load: (element?: HTMLElement | null) => Promise<HTMLElement[]> | void;
      };
    };
  }
}

export default function SocialMediaSection() {
  const { language } = useLanguage();
  const fbBoxRef = useRef<HTMLDivElement>(null);
  const xBoxRef = useRef<HTMLDivElement>(null);
  const [fbWidth, setFbWidth] = useState<number>(400);
  const [xEmbedReady, setXEmbedReady] = useState<boolean>(false);
  const [xFallbackVisible, setXFallbackVisible] = useState<boolean>(false);
  const [xData, setXData] = useState<XProfilePayload | null>(null);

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

  // Fetch live X profile + any available server-side timeline posts
  useEffect(() => {
    let active = true;
    fetch("/api/social/x-profile")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: XProfilePayload | null) => {
        if (active && data) {
          setXData(data);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  // Load official X (Twitter) widgets.js once and fall back cleanly if X rate-limits or browser shields block it
  useEffect(() => {
    let cancelled = false;
    const container = xBoxRef.current;

    const inspectRenderedWidget = () => {
      if (cancelled || !container) return false;
      const iframe = container.querySelector<HTMLIFrameElement>("iframe");
      if (iframe && iframe.getBoundingClientRect().height > 120) {
        setXEmbedReady(true);
        setXFallbackVisible(false);
        return true;
      }
      return false;
    };

    const runWidgetLoad = () => {
      const loader = window.twttr?.widgets?.load(container);
      if (loader && typeof (loader as Promise<unknown>).then === "function") {
        (loader as Promise<HTMLElement[]>)
          .then(() => {
            window.setTimeout(() => {
              if (!inspectRenderedWidget() && !cancelled) {
                setXFallbackVisible(true);
              }
            }, 1500);
          })
          .catch(() => {
            if (!cancelled) setXFallbackVisible(true);
          });
      }
    };

    const existing = document.querySelector<HTMLScriptElement>(
      'script[src*="platform.twitter.com/widgets.js"], script[src*="platform.x.com/widgets.js"]'
    );

    if (window.twttr?.widgets) {
      runWidgetLoad();
    } else if (existing) {
      const onLoad = () => runWidgetLoad();
      const onError = () => {
        if (!cancelled) setXFallbackVisible(true);
      };
      existing.addEventListener("load", onLoad);
      existing.addEventListener("error", onError);
    } else {
      const script = document.createElement("script");
      script.src = "https://platform.twitter.com/widgets.js";
      script.async = true;
      script.charset = "utf-8";
      script.onload = runWidgetLoad;
      script.onerror = () => {
        if (!cancelled) setXFallbackVisible(true);
      };
      document.body.appendChild(script);
    }

    // Watch for delayed iframe insertion & avoid getting stuck on "Loading live posts..."
    const observer = container
      ? new MutationObserver(() => {
          inspectRenderedWidget();
        })
      : null;
    if (container && observer) {
      observer.observe(container, { childList: true, subtree: true, attributes: true });
    }

    const fallbackTimer = window.setTimeout(() => {
      if (!inspectRenderedWidget() && !cancelled) {
        setXFallbackVisible(true);
      }
    }, 3500);

    return () => {
      cancelled = true;
      window.clearTimeout(fallbackTimer);
      observer?.disconnect();
    };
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
            <div className="relative h-[520px] w-full rounded-xl border border-[#e9e1dd] bg-[#fff8f5] overflow-hidden">
              {/* Official X widgets.js container (kept mounted so logged-in browsers render live embed) */}
              <div
                ref={xBoxRef}
                className={`h-full w-full overflow-y-auto custom-scrollbar ${
                  xFallbackVisible && !xEmbedReady ? "hidden" : "block"
                }`}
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
                </a>
              </div>

              {/* Clean Live-Data Fallback when X syndication returns 429 or browser blocks embed */}
              {xFallbackVisible && !xEmbedReady && (
                <div className="h-full w-full overflow-y-auto custom-scrollbar bg-white flex flex-col">
                  {/* Live Profile Banner */}
                  <div className="relative h-28 w-full bg-gradient-to-r from-[#1e1b19] via-[#5c1218] to-[#9c0019] shrink-0 overflow-hidden">
                    {xData?.profile?.bannerUrl && (
                      <img
                        src={xData.profile.bannerUrl}
                        alt="X Profile Banner"
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>

                  {/* Live Profile Details */}
                  <div className="px-4 pb-4 relative">
                    <div className="flex items-end justify-between -mt-8 mb-3">
                      <div className="w-16 h-16 rounded-full border-4 border-white bg-[#faf2ee] overflow-hidden shadow-md shrink-0 flex items-center justify-center">
                        {xData?.profile?.avatarUrl ? (
                          <img
                            src={xData.profile.avatarUrl}
                            alt={xData.profile.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <span className="text-xl font-black text-[#1e1b19]">𝕏</span>
                        )}
                      </div>

                      <a
                        href={SOCIAL_URLS.x}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-1.5 rounded-full bg-[#1e1b19] hover:bg-[#9c0019] text-white font-bold text-xs transition-colors"
                      >
                        {language === "kn" ? "ಪ್ರೊಫೈಲ್ ತೆರೆಯಿರಿ" : "View Profile"}
                      </a>
                    </div>

                    <div className="flex items-center gap-1.5 flex-wrap">
                      <h3 className="text-sm sm:text-base font-extrabold text-[#1e1b19] leading-tight">
                        {xData?.profile?.name ?? "Harrsha S Guttedar BJP"}
                      </h3>
                      {(xData?.profile?.verified ?? true) && (
                        <BadgeCheck className="w-4 h-4 text-[#1d9bf0] shrink-0" />
                      )}
                    </div>
                    <p className="text-xs text-[#5c403e] font-medium">
                      @{xData?.profile?.screenName ?? "harshaguttedar7"}
                    </p>

                    {xData?.profile?.description && (
                      <p className="mt-2.5 text-xs text-[#1e1b19]/90 leading-relaxed whitespace-pre-line">
                        {xData.profile.description}
                      </p>
                    )}

                    {xData?.profile?.location && (
                      <p className="mt-2 inline-flex items-center gap-1 text-[11px] text-[#5c403e] font-medium">
                        <MapPin className="w-3.5 h-3.5 text-[#9c0019]" />
                        <span>{xData.profile.location}</span>
                      </p>
                    )}

                    {/* Live Counters */}
                    {xData?.profile && (
                      <div className="mt-3 pt-3 border-t border-[#e9e1dd] grid grid-cols-3 gap-2 text-center">
                        <div className="rounded-lg bg-[#fff8f5] py-2 px-1 border border-[#e9e1dd]/70">
                          <span className="block text-sm font-extrabold text-[#1e1b19]">
                            {xData.profile.tweets.toLocaleString()}
                          </span>
                          <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#5c403e]">
                            {language === "kn" ? "ಪೋಸ್ಟ್‌ಗಳು" : "Posts"}
                          </span>
                        </div>
                        <div className="rounded-lg bg-[#fff8f5] py-2 px-1 border border-[#e9e1dd]/70">
                          <span className="block text-sm font-extrabold text-[#1e1b19]">
                            {xData.profile.followers.toLocaleString()}
                          </span>
                          <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#5c403e]">
                            {language === "kn" ? "ಹಿಂಬಾಲಕರು" : "Followers"}
                          </span>
                        </div>
                        <div className="rounded-lg bg-[#fff8f5] py-2 px-1 border border-[#e9e1dd]/70">
                          <span className="block text-sm font-extrabold text-[#1e1b19]">
                            {xData.profile.following.toLocaleString()}
                          </span>
                          <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#5c403e]">
                            {language === "kn" ? "ಅನುಸರಣೆ" : "Following"}
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Live Parsed Posts (if X syndication succeeded) OR Direct Feed Link */}
                    {xData?.tweets && xData.tweets.length > 0 ? (
                      <div className="mt-4 space-y-3">
                        {xData.tweets.map((tweet) => (
                          <a
                            key={tweet.id}
                            href={tweet.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block rounded-xl border border-[#e9e1dd] bg-[#fff8f5] hover:border-[#9c0019]/50 p-3 transition-colors"
                          >
                            <p className="text-xs text-[#1e1b19] leading-relaxed whitespace-pre-line">
                              {tweet.text}
                            </p>
                            <div className="mt-2 flex items-center justify-between text-[11px] text-[#5c403e]">
                              <div className="flex items-center gap-3">
                                {typeof tweet.retweets === "number" && (
                                  <span className="inline-flex items-center gap-1">
                                    <Repeat2 className="w-3 h-3" />
                                    {tweet.retweets}
                                  </span>
                                )}
                                {typeof tweet.likes === "number" && (
                                  <span className="inline-flex items-center gap-1">
                                    <Heart className="w-3 h-3" />
                                    {tweet.likes}
                                  </span>
                                )}
                              </div>
                              <span className="font-semibold text-[#9c0019]">
                                {language === "kn" ? "X ನಲ್ಲಿ ಓದಿ →" : "Read on X →"}
                              </span>
                            </div>
                          </a>
                        ))}
                      </div>
                    ) : (
                      <div className="mt-4 rounded-xl border border-[#e5bdba]/70 bg-[#fff8f5] p-4 text-center space-y-2.5">
                        <p className="text-xs font-bold text-[#1e1b19]">
                          {language === "kn"
                            ? "X (Twitter) ಲಾಗ್-ಔಟ್ ಬ್ರೌಸರ್‌ಗಳಲ್ಲಿ ಎಂಬೆಡ್ ಟೈಮ್‌ಲೈನ್ ಮಿತಿಗೊಳಿಸಿದೆ"
                            : "Live X timeline requires viewing on X"}
                        </p>
                        <p className="text-[11px] text-[#5c403e] leading-relaxed">
                          {language === "kn"
                            ? "X ಸಂಸ್ಥೆಯ ನೀತಿಯ ಕಾರಣ ಲಾಗಿನ್ ಇಲ್ಲದೆ ನೇರ ಪೋಸ್ಟ್ ಪಟ್ಟಿ ಲೋಡ್ ಆಗುವುದಿಲ್ಲ. ಕೆಳಗಿನ ಬಟನ್ ಒತ್ತಿ ಅಧಿಕೃತ @harshaguttedar7 ಪೋಸ್ಟ್‌ಗಳನ್ನು ನೋಡಿ."
                            : "X restricts embedded timeline feeds for logged-out browsers (HTTP 429) and privacy shields. Open the official X feed to read the latest posts."}
                        </p>
                        <a
                          href={SOCIAL_URLS.x}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#9c0019] hover:bg-[#c51628] text-white font-bold text-xs transition-colors shadow-xs"
                        >
                          <span>
                            {language === "kn"
                              ? "@harshaguttedar7 ಪೋಸ್ಟ್‌ಗಳನ್ನು ನೋಡಿ"
                              : "Open Latest Posts on X"}
                          </span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              )}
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
