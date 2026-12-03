"use client";

import React from "react";
import { Award, Check, Copy, MapPin, ShieldCheck } from "lucide-react";

interface DigitalMembershipCardProps {
  id?: string;
  fullName?: string;
  mobile?: string;
  membershipId: string;
  location?: string;
  language: "kn" | "en";
  variant?: "compact" | "full";
  onCopyId?: () => void;
  copiedId?: boolean;
}

/**
 * Official Digital Membership Card styled with the Hero warm ivory-saffron palette
 * and Karnataka monuments heritage pattern. Preserves identical styling in print.
 */
export default function DigitalMembershipCard({
  id,
  fullName,
  mobile,
  membershipId,
  location,
  language,
  variant = "full",
  onCopyId,
  copiedId = false,
}: DigitalMembershipCardProps) {
  const isCompact = variant === "compact";

  return (
    <div
      id={id}
      className={`relative overflow-hidden border-2 border-[#d4af7a]/85 text-[#1e1b19] shadow-xl print-exact ${
        isCompact ? "rounded-2xl p-4 sm:p-5 space-y-3" : "rounded-2xl sm:rounded-3xl p-5 sm:p-6 space-y-4"
      }`}
      style={{
        background: "linear-gradient(135deg, #fff8f5 0%, #fdf3e7 55%, #ffefc9 100%)",
        WebkitPrintColorAdjust: "exact",
        printColorAdjust: "exact",
      }}
    >
      {/* Karnataka Monuments & Heritage Arches Background Pattern */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
        <img
          src="/images/hero-monuments-bg.jpg"
          alt=""
          className="w-full h-full object-cover object-right opacity-55"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(95deg, rgba(255,248,245,0.88) 0%, rgba(253,243,231,0.58) 55%, rgba(255,239,201,0.28) 100%)",
          }}
        />
        {/* Karnataka Flag Saffron-Crimson Top Accent Strip */}
        <div
          className={`absolute top-0 left-0 right-0 bg-gradient-to-r from-[#ffc329] via-[#f9bd22] to-[#9c0019] ${
            isCompact ? "h-1" : "h-1.5"
          }`}
        />
      </div>

      {/* Subtle Heritage Watermark */}
      <div
        className={`absolute bottom-1 right-3 font-black text-[#9c0019]/[0.06] pointer-events-none select-none z-0 leading-none ${
          isCompact ? "text-6xl" : "text-7xl"
        }`}
      >
        ಹ
      </div>

      {/* Card Content */}
      <div className={`relative z-10 ${isCompact ? "space-y-3" : "space-y-4"}`}>
        {/* Card Header */}
        <div className="flex items-start justify-between gap-2 border-b border-[#d4af7a]/45 pb-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className={`rounded-xl bg-gradient-to-br from-[#ffc329] via-[#c51628] to-[#9c0019] p-[2px] shadow-xs shrink-0 ${
                isCompact ? "w-8 h-8" : "w-10 h-10"
              }`}
            >
              <div className="w-full h-full rounded-[9px] bg-[#1e1b19] flex items-center justify-center">
                <span className={`font-black text-[#ffc329] ${isCompact ? "text-xs" : "text-base"}`}>
                  ಹ
                </span>
              </div>
            </div>
            <div className="min-w-0">
              <span
                className={`font-extrabold text-[#9c0019] tracking-tight block leading-tight truncate ${
                  isCompact ? "text-[11px]" : "text-xs sm:text-sm"
                }`}
              >
                {language === "kn"
                  ? "ಶ್ರೀ ಹರ್ಷಾನಂದ ಗುತ್ತೇದಾರ ಜನಸಂಪರ್ಕ ವೇದಿಕೆ"
                  : "Shri Harshanand Guttedar Platform"}
              </span>
              <span
                className={`text-[#853108] font-bold uppercase tracking-wider block ${
                  isCompact ? "text-[8px]" : "text-[9px]"
                }`}
              >
                {language === "kn" ? "ಆಳಂದ & ಕಲಬುರಗಿ • ಕರ್ನಾಟಕ" : "Aland & Kalaburagi • Karnataka"}
              </span>
            </div>
          </div>

          <span
            className={`inline-flex items-center gap-1 rounded-full font-black bg-[#ffc329] text-[#1e1b19] border border-[#f59e0b]/40 shadow-2xs uppercase shrink-0 ${
              isCompact ? "px-2 py-0.5 text-[8px]" : "px-2.5 py-0.5 text-[9px]"
            }`}
          >
            <Award className={`text-[#9c0019] ${isCompact ? "w-2.5 h-2.5" : "w-3 h-3"}`} />
            <span>{language === "kn" ? "ಸಕ್ರಿಯ ಸದಸ್ಯ" : "Verified"}</span>
          </span>
        </div>

        {/* Member Details */}
        <div className={isCompact ? "space-y-2.5" : "space-y-3"}>
          {fullName && (
            <div>
              <span
                className={`text-[#853108] font-bold uppercase tracking-wider block ${
                  isCompact ? "text-[8px]" : "text-[9px]"
                }`}
              >
                {language === "kn" ? "ಸದಸ್ಯರ ಹೆಸರು" : "Member Name"}
              </span>
              <p className={`font-black text-[#1e1b19] truncate ${isCompact ? "text-sm" : "text-base sm:text-lg"}`}>
                {fullName}
              </p>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3 text-xs">
            {mobile && (
              <div>
                <span
                  className={`text-[#853108] font-bold uppercase tracking-wider block ${
                    isCompact ? "text-[8px]" : "text-[9px]"
                  }`}
                >
                  {language === "kn" ? "ನೋಂದಾಯಿತ ಮೊಬೈಲ್" : "Registered Mobile"}
                </span>
                <p className={`font-mono font-bold text-[#1e1b19] ${isCompact ? "text-[11px]" : "text-xs sm:text-sm"}`}>
                  +91 {mobile}
                </p>
              </div>
            )}

            <div className={mobile ? "" : "col-span-2"}>
              <span
                className={`text-[#853108] font-bold uppercase tracking-wider block ${
                  isCompact ? "text-[8px]" : "text-[9px]"
                }`}
              >
                {language === "kn" ? "ಸದಸ್ಯತ್ವ ಸಂಖ್ಯೆ" : "Membership ID"}
              </span>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span
                  className={`font-mono font-black text-[#9c0019] ${
                    isCompact ? "text-[11px]" : fullName ? "text-xs sm:text-sm" : "text-lg sm:text-xl"
                  }`}
                >
                  {membershipId}
                </span>
                {onCopyId && (
                  <button
                    type="button"
                    onClick={onCopyId}
                    className="print:hidden p-1 rounded text-[#5c403e] hover:text-[#9c0019] bg-white/80 border border-[#e5bdba] cursor-pointer transition-colors"
                    title="Copy ID"
                  >
                    {copiedId ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                  </button>
                )}
              </div>
            </div>
          </div>

          {location && (
            <div
              className={`text-[#5c403e] flex items-center gap-1.5 font-semibold ${
                isCompact ? "text-[10px]" : "text-[11px]"
              }`}
            >
              <MapPin className={`text-[#9c0019] shrink-0 ${isCompact ? "w-2.5 h-2.5" : "w-3.5 h-3.5"}`} />
              <span className="truncate">{location}</span>
            </div>
          )}
        </div>

        {/* Footer Record Row */}
        <div
          className={`border-t border-[#d4af7a]/45 pt-2 flex items-center justify-between text-[#5c403e] font-semibold ${
            isCompact ? "text-[8px]" : "text-[10px]"
          }`}
        >
          <span className="flex items-center gap-1">
            <ShieldCheck className={`text-emerald-700 ${isCompact ? "w-2.5 h-2.5" : "w-3.5 h-3.5"}`} />
            <span>{language === "kn" ? "ಅಧಿಕೃತ ನಾಗರಿಕ ದಾಖಲೆ" : "Official Citizen Record"}</span>
          </span>
          <span className="font-mono font-bold text-[#853108]">
            {isCompact ? "2026" : "Year: 2026"}
          </span>
        </div>
      </div>
    </div>
  );
}
