"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/context/LanguageContext";
import {
  Compass,
  ArrowRight,
  Quote,
  HeartHandshake,
  Award,
  Sprout,
  GraduationCap,
  Droplets,
  Landmark,
  CheckCircle2,
  Home,
  ChevronRight,
  ChevronLeft,
  MapPin,
  X,
} from "lucide-react";

interface RoadmapMilestone {
  step: string;
  phaseKn: string;
  phaseEn: string;
  titleKn: string;
  titleEn: string;
  descKn: string;
  descEn: string;
  highlightsKn: string[];
  highlightsEn: string[];
  statValue: string;
  statLabelKn: string;
  statLabelEn: string;
  locationKn: string;
  locationEn: string;
  imageUrl: string;
  imageAltKn: string;
  imageAltEn: string;
  icon: React.ComponentType<{ className?: string }>;
  pinBg: string;
  pinRing: string;
  badgeClasses: string;
  accentText: string;
  activeBorder: string;
  /** Pin & card positions inside 1000x1400 desktop roadmap */
  pinX: number;
  pinY: number;
  cardTopPct: number;
  side: "right" | "left";
}

export default function JourneyPage() {
  const { language } = useLanguage();
  const [activeStep, setActiveStep] = useState<string>("01");
  const [modalStep, setModalStep] = useState<string | null>(null);

  const milestones: RoadmapMilestone[] = [
    {
      step: "01",
      phaseKn: "ಅಧ್ಯಾಯ ೦೧ • ಬಾಲ್ಯ & ಪರಂಪರೆ",
      phaseEn: "CHAPTER 01 • ROOTS & LEGACY",
      titleKn: "ಮಾಜಿ ಶಾಸಕ ಸುಭಾಷ್ ಆರ್. ಗುತ್ತೇದಾರ್ ಅವರ ಮಾರ್ಗದರ್ಶನ",
      titleEn: "Roots Under Former MLA Subhash R. Guttedar",
      descKn: "ಕೃಷಿ ಕುಟುಂಬದ ಮಣ್ಣಿನ ನಂಟು ಮತ್ತು ಅತಿಥಿ ಸತ್ಕಾರದ ಮೌಲ್ಯಗಳೊಂದಿಗೆ ಬೆಳೆದು ಚಿಕ್ಕ ವಯಸ್ಸಿನಿಂದಲೇ ಸಾರ್ವಜನಿಕ ಸೇವೆಗೆ ಮುಡಿಪಾದರು.",
      descEn: "Raised in an agricultural household under former MLA Subhash R. Guttedar, absorbing grassroots public duty early in life.",
      highlightsKn: [
        "ರೈತರು ಮತ್ತು ಗ್ರಾಮೀಣ ಕಾರ್ಮಿಕರೊಂದಿಗೆ ನೇರ ಒಡನಾಟ",
        "ಮನೆಗೆ ಬಂದ ಬಡವರಿಗೆ ಬರಿಗೈಯಲ್ಲಿ ಕಳುಹಿಸದ ಕುಟುಂಬ ಸಂಸ್ಕಾರ",
      ],
      highlightsEn: [
        "Early grassroots exposure alongside Aland farmers",
        "Generational commitment to open-door public hospitality",
      ],
      statValue: "Aland",
      statLabelKn: "ಜನಸೇವೆಯ ಮೂಲ ಬೇರು",
      statLabelEn: "Roots of Service",
      locationKn: "ಆಳಂದ • ಕಲಬುರಗಿ",
      locationEn: "Aland • Kalaburagi",
      imageUrl: "/images/tur-dal-farms.jpg",
      imageAltKn: "ಆಳಂದ ಕೃಷಿ ಭೂಮಿ ಮತ್ತು ಕೌಟುಂಬಿಕ ಪರಂಪರೆ",
      imageAltEn: "Aland rural farmlands and agricultural heritage",
      icon: Sprout,
      pinBg: "bg-[#9c0019]",
      pinRing: "ring-[#ffdad7]",
      badgeClasses: "bg-[#9c0019]/10 text-[#9c0019] border-[#e5bdba]",
      accentText: "text-[#9c0019]",
      activeBorder: "border-[#9c0019] ring-4 ring-[#9c0019]/15",
      pinX: 590,
      pinY: 162,
      cardTopPct: 5.5,
      side: "right",
    },
    {
      step: "02",
      phaseKn: "ಅಧ್ಯಾಯ ೦೨ • ಜನಾದೇಶ & ಹ್ಯಾಟ್ರಿಕ್",
      phaseEn: "CHAPTER 02 • 3X MANDATE",
      titleKn: "ಕಲಬುರಗಿ ಜಿಲ್ಲಾ ಪಂಚಾಯತ್ ಸತತ 3 ಬಾರಿ ಹ್ಯಾಟ್ರಿಕ್ ಜಯ",
      titleEn: "Historic Hat-Trick in Kalaburagi Zilla Panchayat",
      descKn: "ಆಳಂದ ಭಾಗದ ಜನರ ವಿಶ್ವಾಸದಿಂದ ಜಿಲ್ಲಾ ಪಂಚಾಯತ್ ಚುನಾವಣೆಯಲ್ಲಿ ಸತತ 3 ಬಾರಿ ಜಯಗಳಿಸಿ ಗ್ರಾಮ ಅಭಿವೃದ್ಧಿಗೆ ವೇಗ ನೀಡಿದರು.",
      descEn: "Won Kalaburagi Zilla Panchayat elections three consecutive times with sweeping citizen support across rural Aland.",
      highlightsKn: [
        "ಸತತ 3 ಬಾರಿ ಜಿಲ್ಲಾ ಪಂಚಾಯತ್ ಚುನಾವಣೆಯಲ್ಲಿ ವಿಜಯ",
        "ಮಟಕಿ ತಾಂಡಾ ಸೇರಿದಂತೆ ಹತ್ತಾರು ಗ್ರಾಮಗಳಲ್ಲಿ ಗ್ರಾಮ ವಾಸ್ತವ್ಯ",
      ],
      highlightsEn: [
        "Three consecutive Zilla Panchayat election victories",
        "Regular village stays and Tanda outreach meetings",
      ],
      statValue: "3x",
      statLabelKn: "ಸತತ ಹ್ಯಾಟ್ರಿಕ್ ಗೆಲುವು",
      statLabelEn: "ZP Victories",
      locationKn: "ಕಲಬುರಗಿ ಜಿಲ್ಲಾ ಪಂಚಾಯತ್",
      locationEn: "Kalaburagi Zilla Panchayat",
      imageUrl: "/images/townhall-aland.jpg",
      imageAltKn: "ಜಿಲ್ಲಾ ಪಂಚಾಯತ್ ಜನಸಂಪರ್ಕ ಸಭೆ",
      imageAltEn: "Citizen town hall and grassroots mandate",
      icon: Landmark,
      pinBg: "bg-[#d97706]",
      pinRing: "ring-amber-100",
      badgeClasses: "bg-[#ffc329]/25 text-[#795900] border-amber-300",
      accentText: "text-[#9a3412]",
      activeBorder: "border-[#d97706] ring-4 ring-amber-400/20",
      pinX: 410,
      pinY: 382,
      cardTopPct: 21.2,
      side: "left",
    },
    {
      step: "03",
      phaseKn: "ಅಧ್ಯಾಯ ೩ • ಎಸ್.ಆರ್.ಜಿ & ಎಚ್.ಎಸ್.ಜಿ ಫೌಂಡೇಶನ್",
      phaseEn: "CHAPTER 03 • SRG & HSG FOUNDATIONS",
      titleKn: "ಆರೋಗ್ಯ ಸೇವೆ & 'ಸರ್ಕಾರಿ ಸೇವೆ ಮನೆ ಬಾಗಿಲಿಗೆ'",
      titleEn: "Healthcare Aid & Doorstep Public Welfare",
      descKn: "ಎಸ್.ಆರ್.ಜಿ ಹಾಗೂ ಎಚ್.ಎಸ್.ಜಿ ಫೌಂಡೇಶನ್ ಮೂಲಕ ಬಡ ಹೆಣ್ಣುಮಗಳ ಹೃದಯ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಗೆ ₹2.5 ಲಕ್ಷ ನೆರವು ಹಾಗೂ 120+ ಆರೋಗ್ಯ ಶಿಬಿರ.",
      descEn: "Led outreach via SRG & HSG Foundations—funding ₹2.5L for a girl's open-heart surgery and running 120+ village medical camps.",
      highlightsKn: [
        "120+ ಉಚಿತ ಆರೋಗ್ಯ ಶಿಬಿರಗಳಲ್ಲಿ 28,000+ ಜನರಿಗೆ ಚಿಕಿತ್ಸೆ",
        "ಬಡ ಹೆಣ್ಣುಮಗಳ ಹೃದಯ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಗೆ ₹2,50,000 ಪೂರ್ಣ ನೆರವು",
      ],
      highlightsEn: [
        "28,000+ citizens treated across 120+ mobile health camps",
        "₹2.5 lakh complete aid for child open-heart surgery",
      ],
      statValue: "120+",
      statLabelKn: "ಉಚಿತ ಆರೋಗ್ಯ ಶಿಬಿರಗಳು",
      statLabelEn: "Health Camps",
      locationKn: "ಗ್ರಾಮೀಣ ಆಳಂದ & ಕಲಬುರಗಿ",
      locationEn: "Rural Aland & Kalaburagi",
      imageUrl: "/images/health-camp.jpg",
      imageAltKn: "ಸಂಚಾರಿ ಆರೋಗ್ಯ ಶಿಬಿರ ಮತ್ತು ವೈದ್ಯಕೀಯ ನೆರವು",
      imageAltEn: "Community health camp and medical aid",
      icon: HeartHandshake,
      pinBg: "bg-[#15803d]",
      pinRing: "ring-emerald-100",
      badgeClasses: "bg-emerald-100/80 text-emerald-800 border-emerald-200",
      accentText: "text-emerald-800",
      activeBorder: "border-[#15803d] ring-4 ring-emerald-500/20",
      pinX: 590,
      pinY: 602,
      cardTopPct: 37.0,
      side: "right",
    },
    {
      step: "04",
      phaseKn: "ಅಧ್ಯಾಯ ೪ • ಯುವ ಶಿಕ್ಷಣ & ಕೌಶಲ್ಯ",
      phaseEn: "CHAPTER 04 • BHARAT VIKAS ACADEMY",
      titleKn: "ಭಾರತ್ ವಿಕಾಸ್ ಅಕಾಡೆಮಿ & 8 ಡಿಜಿಟಲ್ ಗ್ರಂಥಾಲಯ",
      titleEn: "Bharat Vikas Academy & Smart Study Libraries",
      descKn: "ಗ್ರಾಮೀಣ ಯುವಕರಿಗೆ ಸ್ಪರ್ಧಾತ್ಮಕ ಪರೀಕ್ಷೆಗಳ ತರಬೇತಿ ಮತ್ತು ಹೋಬಳಿ ಕೇಂದ್ರಗಳಲ್ಲಿ 8 ಡಿಜಿಟಲ್ ಗ್ರಂಥಾಲಯಗಳ ಸ್ಥಾಪನೆ.",
      descEn: "Established Bharat Vikas Academy and 8 high-tech digital study libraries mentoring 4,200+ rural youth for competitive exams.",
      highlightsKn: [
        "4,200+ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಕೆಪಿಎಸ್‌ಸಿ, ಯುಪಿಎಸ್‌ಸಿ ಪರೀಕ್ಷಾ ಮಾರ್ಗದರ್ಶನ",
        "ಉಚಿತ ಅಂತರ್ಜಾಲ ಹಾಗೂ ಪುಸ್ತಕ ಸೌಲಭ್ಯದ 8 ಅಧ್ಯಯನ ಕೇಂದ್ರಗಳು",
      ],
      highlightsEn: [
        "4,200+ aspirants guided in KPSC, UPSC & banking prep",
        "8 digital study libraries with internet & mentorship",
      ],
      statValue: "4,200+",
      statLabelKn: "ತರಬೇತಿ ಪಡೆದ ಯುವಜನತೆ",
      statLabelEn: "Youth Mentored",
      locationKn: "ಆಳಂದ ಪಟ್ಟಣ & ಹೋಬಳಿಗಳು",
      locationEn: "Aland Town & Hobli Centers",
      imageUrl: "/images/youth-skill-drive.jpg",
      imageAltKn: "ಯುವ ಕೌಶಲ್ಯ ತರಬೇತಿ ಮತ್ತು ಶಿಕ್ಷಣ",
      imageAltEn: "Youth skill training and library empowerment",
      icon: GraduationCap,
      pinBg: "bg-[#1d4ed8]",
      pinRing: "ring-blue-100",
      badgeClasses: "bg-blue-50 text-blue-800 border-blue-200",
      accentText: "text-blue-800",
      activeBorder: "border-[#1d4ed8] ring-4 ring-blue-500/20",
      pinX: 410,
      pinY: 822,
      cardTopPct: 52.8,
      side: "left",
    },
    {
      step: "05",
      phaseKn: "ಅಧ್ಯಾಯ ೫ • ಮೂಲಸೌಕರ್ಯ & ನೀರಾವರಿ",
      phaseEn: "CHAPTER 05 • WATER, ROADS & FARMERS",
      titleKn: "ಅಮರ್ಜಾ ರೈತ ಹೋರಾಟ, 120 ಕಿ.ಮೀ ರಸ್ತೆ & 52 ಆರ್‌ಒ ಘಟಕ",
      titleEn: "Amarja Struggles, 120 km Roads & Clean Water",
      descKn: "ಅಮರ್ಜಾ ಕಬ್ಬು ಬೆಳೆಗಾರರ ಬಾಕಿ ಹಣ, ಕಳಪೆ ರಸ್ತೆ ವಿರುದ್ಧ ಹೋರಾಟ, 52 ಆರ್‌ಒ ನೀರಿನ ಘಟಕ ಹಾಗೂ 42 ಕೆರೆಗಳ ಪುನಶ್ಚೇತನ.",
      descEn: "Fought for Amarja Dam farmers and road quality—driving 120 km roads, 52 RO water plants, and rejuvenation of 42 lakes.",
      highlightsKn: [
        "52 ಆರ್‌ಒ ಘಟಕಗಳಿಂದ 60,000+ ಕುಟುಂಬಗಳಿಗೆ ಶುದ್ಧ ನೀರು",
        "42 ಕೆರೆಗಳ ಪುನಶ್ಚೇತನ ಹಾಗೂ 38 ಹಳ್ಳಿಗಳಿಗೆ ರಸ್ತೆ ಸಂಪರ್ಕ",
      ],
      highlightsEn: [
        "52 RO plants delivering fluoride-free water to 60,000+ families",
        "42 lakes rejuvenated and 38 villages connected by roads",
      ],
      statValue: "52",
      statLabelKn: "ಶುದ್ಧ ನೀರಿನ ಆರ್‌ಒ ಘಟಕ",
      statLabelEn: "RO Water Plants",
      locationKn: "ಅಮರ್ಜಾ ವ್ಯಾಪ್ತಿ & 38 ಗ್ರಾಮಗಳು",
      locationEn: "Amarja Basin & 38 Villages",
      imageUrl: "/images/rural-roads.jpg",
      imageAltKn: "ಗ್ರಾಮೀಣ ರಸ್ತೆ ಸಂಪರ್ಕ ಮತ್ತು ನೀರಾವರಿ ಕಾಮಗಾರಿ",
      imageAltEn: "All-weather rural roads and water infrastructure",
      icon: Droplets,
      pinBg: "bg-[#0f766e]",
      pinRing: "ring-teal-100",
      badgeClasses: "bg-teal-50 text-teal-800 border-teal-200",
      accentText: "text-teal-800",
      activeBorder: "border-[#0f766e] ring-4 ring-teal-500/20",
      pinX: 590,
      pinY: 1042,
      cardTopPct: 68.5,
      side: "right",
    },
    {
      step: "06",
      phaseKn: "ಅಧ್ಯಾಯ ೬ • ರಾಜ್ಯ ಪ್ರಶಸ್ತಿ & ದೂರದೃಷ್ಟಿ 2030",
      phaseEn: "CHAPTER 06 • LEADER AWARD & VISION 2030",
      titleKn: "ಜನಮೆಚ್ಚಿದ ಯುವನಾಯಕ ಪ್ರಶಸ್ತಿ & ತೊಗರಿ ರಫ್ತು ಕ್ರಾಂತಿ",
      titleEn: "Karnataka TV Leader Award & GI Tur Dal Hub",
      descKn: "ಕರ್ನಾಟಕ ಟಿವಿ ಲೀಡರ್ ಅವಾರ್ಡ್ ಗೌರವದೊಂದಿಗೆ, ಕಲಬುರಗಿ ಜಿಐ ತೊಗರಿಗೆ APEDA ನೇರ ರಫ್ತು ಹಾಗೂ Vision 2030 ಕಡೆಗೆ ಮುನ್ನಡೆ.",
      descEn: "Honored with Karnataka TV Leader Award. Advancing Vision 2030 with APEDA direct export access and 10,000 MT warehousing.",
      highlightsKn: [
        "ರಾಜ್ಯ ಮಟ್ಟದ 'ಕರ್ನಾಟಕ ಟಿವಿ ಲೀಡರ್ ಅವಾರ್ಡ್' ಗೌರವ",
        "8,500+ ತೊಗರಿ ಬೆಳೆಗಾರರಿಗೆ ನೇರ ಜಾಗತಿಕ ರಫ್ತು ಸಂಪರ್ಕ",
      ],
      highlightsEn: [
        "Honored with Karnataka TV Leader Award",
        "Connecting 8,500+ pulse growers to global APEDA markets",
      ],
      statValue: "8,500+",
      statLabelKn: "ರಫ್ತು ರೈತ ಫಲಾನುಭವಿಗಳು",
      statLabelEn: "Pulse Growers",
      locationKn: "ಕಲ್ಯಾಣ ಕರ್ನಾಟಕ ಕಾರಿಡಾರ್",
      locationEn: "Kalyana Karnataka Corridor",
      imageUrl: "/images/public-rally.jpg",
      imageAltKn: "ಬೃಹತ್ ಜನಸಂಪರ್ಕ ಸಮಾವೇಶ ಮತ್ತು ಜನಮೆಚ್ಚಿದ ನಾಯಕ ಸನ್ಮಾನ",
      imageAltEn: "Public assembly and Karnataka TV Leader Award",
      icon: Award,
      pinBg: "bg-[#9c0019]",
      pinRing: "ring-[#ffc329]/50",
      badgeClasses: "bg-[#9c0019] text-white border-[#9c0019]",
      accentText: "text-[#9c0019]",
      activeBorder: "border-[#9c0019] ring-4 ring-[#ffc329]/30",
      pinX: 410,
      pinY: 1262,
      cardTopPct: 84.0,
      side: "left",
    },
  ];

  // Unified geometric 90-degree box-curve SVG segments inside 1000x1400 viewBox:
  // Starts vertically at x=435, turns right -> down -> left -> down -> right -> down -> exit at x=410
  const roadSegments = [
    // 01 (0 -> 240): down at 435, right to 590, down to 240
    "M 435 0 L 435 72 A 48 48 0 0 0 483 120 L 542 120 A 48 48 0 0 1 590 168 L 590 240",
    // 02 (240 -> 460): down 590, left to 410, down to 460
    "M 590 240 A 48 48 0 0 1 542 288 L 458 288 A 48 48 0 0 0 410 336 L 410 460",
    // 03 (460 -> 680): down 410, right to 590, down to 680
    "M 410 460 A 48 48 0 0 0 458 508 L 542 508 A 48 48 0 0 1 590 556 L 590 680",
    // 04 (680 -> 900): down 590, left to 410, down to 900
    "M 590 680 A 48 48 0 0 1 542 728 L 458 728 A 48 48 0 0 0 410 776 L 410 900",
    // 05 (900 -> 1120): down 410, right to 590, down to 1120
    "M 410 900 A 48 48 0 0 0 458 948 L 542 948 A 48 48 0 0 1 590 996 L 590 1120",
    // 06 (1120 -> 1400): down 590, left to 410, exit straight down to 1400
    "M 590 1120 A 48 48 0 0 1 542 1168 L 458 1168 A 48 48 0 0 0 410 1216 L 410 1400",
  ];

  const activeIdx = milestones.findIndex((m) => m.step === activeStep);
  const modalMilestone = milestones.find((m) => m.step === modalStep) || null;
  const modalIdx = modalMilestone ? milestones.findIndex((m) => m.step === modalMilestone.step) : -1;

  const impactStats = [
    { value: "3x", labelKn: "ಸತತ ಜಿ.ಪಂ ಗೆಲುವು", labelEn: "ZP Hat-trick Wins" },
    { value: "120+", labelKn: "ಉಚಿತ ಆರೋಗ್ಯ ಶಿಬಿರ", labelEn: "Health Camps" },
    { value: "52", labelKn: "ಶುದ್ಧ ನೀರಿನ ಘಟಕಗಳು", labelEn: "RO Water Plants" },
    { value: "42", labelKn: "ಪುನಶ್ಚೇತನ ಕೆರೆಗಳು", labelEn: "Lakes Rejuvenated" },
  ];

  return (
    <main className="min-h-screen bg-[#fff8f5] text-[#1e1b19] relative overflow-x-hidden pt-20 sm:pt-24">
      <Navbar />

      {/* Warm Light Page Hero Matching Website Identity */}
      <section
        className="relative bg-gradient-to-b from-[#fff8f5] via-[#f9efe8] to-[#fff8f5] py-10 sm:py-14 lg:py-16 border-b border-[#e5bdba]/60 overflow-hidden"
        aria-label="Life Journey Header"
      >
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#ffc329]/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#9c0019]/10 blur-3xl pointer-events-none" />

        <div className="w-[95%] max-w-[1600px] mx-auto relative z-10">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#5c403e]">
              <li>
                <Link href="/" className="hover:text-[#9c0019] flex items-center gap-1.5 transition-colors">
                  <Home className="w-3.5 h-3.5 text-[#9c0019]" />
                  <span>{language === "kn" ? "ಮುಖಪುಟ" : "Home"}</span>
                </Link>
              </li>
              <li>
                <ChevronRight className="w-3.5 h-3.5 text-[#906f6d]" />
              </li>
              <li className="text-[#9c0019] font-bold" aria-current="page">
                {language === "kn" ? "ಜೀವನ ಪಯಣ" : "Life Journey"}
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-3">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#9c0019]/10 border border-[#9c0019]/20 text-[#9c0019] text-xs font-bold tracking-wider uppercase">
                <Compass className="w-3.5 h-3.5" />
                <span>{language === "kn" ? "ಜೀವನ & ಸೇವಾ ಮಾರ್ಗಸೂಚಿ" : "LIFE & LEADERSHIP ROADMAP"}</span>
              </span>

              <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold text-[#1e1b19] tracking-tight leading-[1.12]">
                {language === "kn" ? (
                  <>
                    ಹರ್ಷಾನಂದ ಗುತ್ತೇದಾರ ಅವರ{" "}
                    <span className="text-[#9c0019] underline decoration-[#ffc329] decoration-[3px] underline-offset-[6px]">
                      ಸಾರ್ಥಕ ಜೀವನ ಪಯಣ
                    </span>
                  </>
                ) : (
                  <>
                    The Inspiring Journey of{" "}
                    <span className="text-[#9c0019] underline decoration-[#ffc329] decoration-[3px] underline-offset-[6px]">
                      Harshanand Guttedar
                    </span>
                  </>
                )}
              </h1>

              <p className="text-[#5c403e] text-sm sm:text-lg leading-relaxed max-w-2xl pt-1">
                {language === "kn"
                  ? "ಗ್ರಾಮೀಣ ಕೃಷಿ ಹಿನ್ನೆಲೆಯಿಂದ ಕಲಬುರಗಿಯ ವಿಶ್ವಾಸಾರ್ಹ ಜನನಾಯಕನಾಗಿ ಬೆಳೆದ ಸೇವಾ ಮಾರ್ಗದ ಪ್ರತಿಯೊಂದು ಪ್ರಮುಖ ಮೈಲಿಗಲ್ಲನ್ನು ಆಯ್ಕೆ ಮಾಡಿ ಪರಿಶೀಲಿಸಿ."
                  : "Hover or click any milestone pin or card along the road to explore each chapter from Aland roots to Vision 2030."}
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3">
              {impactStats.map((stat, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl p-4 border border-[#e9e1dd] shadow-sm flex flex-col justify-center"
                >
                  <span className="text-2xl sm:text-3xl font-black text-[#9c0019] leading-none">
                    {stat.value}
                  </span>
                  <span className="text-xs font-semibold text-[#5c403e] mt-1.5">
                    {language === "kn" ? stat.labelKn : stat.labelEn}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quote + Box-Curve Winding Roadmap */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white relative" aria-label="Journey Roadmap">
        <div className="w-[95%] max-w-[1600px] mx-auto space-y-12 sm:space-y-16">

          {/* Opening Personal Reflection Quote */}
          <div className="max-w-4xl mx-auto p-6 sm:p-8 rounded-3xl bg-[#fff8f5] border-l-4 border-l-[#ffc329] border border-[#e9e1dd] shadow-sm relative">
            <Quote className="w-8 h-8 text-[#ffc329]/50 absolute top-5 right-6" />
            <p className="text-sm sm:text-base lg:text-lg font-medium text-[#1e1b19] leading-relaxed italic pr-6">
              {language === "kn"
                ? "“ಜನಸೇವೆ ಎನ್ನುವುದು ಕೇವಲ ರಾಜಕೀಯವಲ್ಲ; ಅದು ನಮ್ಮ ಹಿರಿಯರು ಕಲಿಸಿಕೊಟ್ಟ ಧರ್ಮ, ನಮ್ಮ ಮಣ್ಣಿಗೆ ಸಲ್ಲಿಸಬೇಕಾದ ಕೃತಜ್ಞತೆ. ಪ್ರತಿಯೊಬ್ಬ ಕಷ್ಟದಲ್ಲಿರುವ ರೈತನ ಮುಖದಲ್ಲಿ ನೆಮ್ಮದಿ ಕಾಣುವುದೇ ನನ್ನ ಜೀವನದ ಅತಿ ದೊಡ್ಡ ಸಾರ್ಥಕತೆ.”"
                : "“Public service is not about politics; it is the sacred duty taught by our elders and a debt of gratitude to our soil. Bringing peace and dignity to every struggling farmer is the highest fulfillment of my life.”"}
            </p>
            <div className="mt-3 pt-3 border-t border-[#e9e1dd] flex items-center justify-between flex-wrap gap-2">
              <span className="font-extrabold text-[#9c0019] text-xs sm:text-sm">
                {language === "kn" ? "— ಶ್ರೀ ಹರ್ಷಾನಂದ ಗುತ್ತೇದಾರ" : "— Shri Harshanand Guttedar"}
              </span>
              <span className="text-xs font-semibold text-[#5c403e]">
                {language === "kn" ? "ಆಳಂದ • ಕಲಬುರಗಿ" : "Aland Constituency • Kalaburagi"}
              </span>
            </div>
          </div>

          {/* ==========================================================
              DESKTOP WINDING BOX-CURVE ROADMAP (Exact 1000x1400 Canvas)
              ========================================================== */}
          <div className="hidden lg:block max-w-5xl mx-auto">
            <div className="relative w-full h-[1400px]">

              {/* Top-Left Roadmap Title (Matches Reference Image!) */}
              <div className="absolute top-3 left-0 w-[36%] z-10 space-y-2 pr-4">
                <span className="text-xs font-bold tracking-widest uppercase text-[#853108]">
                  {language === "kn" ? "ಸೇವಾ ಮಾರ್ಗಸೂಚಿ" : "SERVICE ROADMAP"}
                </span>
                <h2 className="text-4xl font-extrabold text-[#1e1b19] tracking-tight leading-tight">
                  {language === "kn" ? (
                    <>
                      ಆಳಂದದ ಪ್ರಗತಿಯ{" "}
                      <span className="block text-[#9c0019]">ಜೀವನ ಪಯಣ</span>
                    </>
                  ) : (
                    <>
                      Leadership{" "}
                      <span className="block text-[#9c0019]">Roadmap</span>
                    </>
                  )}
                </h2>
                <p className="text-sm text-[#5c403e] leading-relaxed">
                  {language === "kn"
                    ? "ಪ್ರತಿಯೊಂದು ಮೈಲಿಗಲ್ಲಿನ ಪೂರ್ಣ ವಿವರಗಳು ಮತ್ತು ಛಾಯಾಚಿತ್ರವನ್ನು ನೋಡಲು ಕಾರ್ಡ್ ಅಥವಾ ಪಿನ್ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿ."
                    : "Click any pin or card along the route to inspect photos, highlights, and impact numbers."}
                </p>
              </div>

              {/* Unified Fixed-Ratio Geometric Box-Curve Road SVG */}
              <svg
                viewBox="0 0 1000 1400"
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden="true"
              >
                {roadSegments.map((d, idx) => {
                  const isPassed = idx <= activeIdx;
                  return (
                    <g key={idx}>
                      {/* Road Asphalt Base */}
                      <path
                        d={d}
                        fill="none"
                        stroke="#27272a"
                        strokeWidth="38"
                        strokeLinecap="butt"
                        strokeLinejoin="round"
                      />
                      {/* Crimson Progress Glow on Active Path */}
                      <path
                        d={d}
                        fill="none"
                        stroke="#9c0019"
                        strokeOpacity={isPassed ? 0.55 : 0}
                        strokeWidth="38"
                        strokeLinecap="butt"
                        strokeLinejoin="round"
                        className="transition-all duration-300"
                      />
                      {/* Dashed Center Highway Markings */}
                      <path
                        d={d}
                        fill="none"
                        stroke={isPassed ? "#ffc329" : "#ffffff"}
                        strokeOpacity="0.92"
                        strokeWidth="2.5"
                        strokeDasharray="11 10"
                        className="transition-colors duration-300"
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Clickable Circular Pins Positioned Directly on Road Segments */}
              {milestones.map((item) => {
                const isActive = item.step === activeStep;
                return (
                  <button
                    key={`pin-${item.step}`}
                    type="button"
                    onMouseEnter={() => setActiveStep(item.step)}
                    onClick={() => {
                      setActiveStep(item.step);
                      setModalStep(item.step);
                    }}
                    style={{
                      left: `${(item.pinX / 1000) * 100}%`,
                      top: `${(item.pinY / 1400) * 100}%`,
                    }}
                    title={language === "kn" ? item.titleKn : item.titleEn}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full ${item.pinBg} text-white font-black text-sm flex items-center justify-center shadow-lg border-[3px] border-white ring-4 ${item.pinRing} transition-all duration-200 cursor-pointer z-20 ${
                      isActive ? "scale-125 shadow-2xl" : "hover:scale-115"
                    }`}
                  >
                    {item.step}
                  </button>
                );
              })}

              {/* Alternating Milestone Cards Hugging Each Pin */}
              {milestones.map((item) => {
                const isActive = item.step === activeStep;
                return (
                  <div
                    key={`card-${item.step}`}
                    onMouseEnter={() => setActiveStep(item.step)}
                    style={{ top: `${item.cardTopPct}%` }}
                    className={`absolute w-[35.5%] z-10 ${
                      item.side === "right" ? "right-0" : "left-0"
                    }`}
                  >
                    <RoadmapCard
                      item={item}
                      language={language}
                      isActive={isActive}
                      onOpenModal={() => {
                        setActiveStep(item.step);
                        setModalStep(item.step);
                      }}
                    />
                  </div>
                );
              })}

            </div>

            {/* Destination Pill at Bottom of Road */}
            <div className="flex justify-center mt-2">
              <Link
                href="/vision"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#ffc329] hover:bg-[#f9bd22] text-[#1e1b19] text-xs font-extrabold shadow-md transition-transform hover:scale-105"
              >
                <span>
                  {language === "kn"
                    ? "ಮುಂದಿನ ಗುರಿ: ಆಳಂದ ದೂರದೃಷ್ಟಿ 2030"
                    : "NEXT DESTINATION: ALAND VISION 2030"}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* ==========================================================
              MOBILE & TABLET VERTICAL ROADMAP (< lg)
              ========================================================== */}
          <div className="lg:hidden space-y-6">
            <div className="space-y-1">
              <span className="text-[11px] font-bold tracking-widest uppercase text-[#853108]">
                {language === "kn" ? "ಸೇವಾ ಮಾರ್ಗಸೂಚಿ" : "SERVICE ROADMAP"}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1e1b19]">
                {language === "kn" ? "ಆಳಂದದ ಪ್ರಗತಿಯ ಪಯಣ" : "Leadership Roadmap"}
              </h2>
            </div>

            <div className="space-y-4">
              {milestones.map((item, idx) => {
                const isActive = item.step === activeStep;
                const isPassed = idx <= activeIdx;
                return (
                  <div key={item.step} className="flex gap-3 sm:gap-4 items-stretch">
                    <div className="flex flex-col items-center shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveStep(item.step);
                          setModalStep(item.step);
                        }}
                        className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full ${item.pinBg} text-white font-black text-xs sm:text-sm flex items-center justify-center shadow-md border-2 border-white ring-4 ${item.pinRing} z-10 cursor-pointer`}
                      >
                        {item.step}
                      </button>
                      {idx < milestones.length - 1 && (
                        <div
                          className={`w-2.5 flex-1 my-1 rounded-full relative flex justify-center min-h-[32px] ${
                            isPassed ? "bg-[#9c0019]" : "bg-[#27272a]"
                          }`}
                        >
                          <div
                            className={`w-[1px] h-full border-l border-dashed ${
                              isPassed ? "border-[#ffc329]" : "border-white/80"
                            }`}
                          />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 pb-2">
                      <RoadmapCard
                        item={item}
                        language={language}
                        isActive={isActive}
                        onOpenModal={() => {
                          setActiveStep(item.step);
                          setModalStep(item.step);
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Call-to-Action Banner */}
          <div className="max-w-5xl mx-auto p-6 sm:p-10 rounded-3xl bg-gradient-to-r from-[#9c0019] via-[#b91c1c] to-[#853108] text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl">
            <div className="space-y-1.5">
              <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                {language === "kn" ? "ಕಲಬುರಗಿ & ಆಳಂದದ ಭವಿಷ್ಯದ ದೂರದೃಷ್ಟಿ 2030" : "Explore Our Vision 2030 Roadmap"}
              </h3>
              <p className="text-xs sm:text-sm text-white/85 max-w-xl">
                {language === "kn"
                  ? "ರೈತರ ತೊಗರಿ ರಫ್ತು ಕೇಂದ್ರಗಳು, ಯುವಕರ ಉದ್ಯೋಗ ಸೃಷ್ಟಿ ಹಾಗೂ ಸಾರ್ವಜನಿಕ ಕಾಮಗಾರಿಗಳ ಸಂಪೂರ್ಣ ಮಾಹಿತಿ ಪಡೆಯಿರಿ."
                  : "Discover ongoing public works, pulse export hubs, and youth empowerment programs across Aland constituency."}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/vision"
                className="px-6 py-3 rounded-full bg-[#ffc329] hover:bg-[#f9bd22] text-[#1e1b19] font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-all shadow-md"
              >
                <span>{language === "kn" ? "ದೂರದೃಷ್ಟಿ 2030" : "Vision 2030"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/public-work"
                className="px-5 py-3 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/25 font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition-all"
              >
                <span>{language === "kn" ? "ಕಾಮಗಾರಿಗಳು" : "Public Works"}</span>
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* Interactive Milestone Detail Modal (Opens on Pin or Card Click) */}
      {modalMilestone && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setModalStep(null)}
          role="dialog"
          aria-modal="true"
          aria-label={language === "kn" ? modalMilestone.titleKn : modalMilestone.titleEn}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-[#e9e1dd] relative animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Photo */}
            <div className="relative h-56 sm:h-64 bg-stone-100">
              <img
                src={modalMilestone.imageUrl}
                alt={language === "kn" ? modalMilestone.imageAltKn : modalMilestone.imageAltEn}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

              <button
                type="button"
                onClick={() => setModalStep(null)}
                aria-label="Close milestone details"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#1e1b19] flex items-center justify-center shadow-lg cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3 text-white">
                <div className="space-y-1">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#ffc329] text-[#1e1b19] text-[11px] font-black">
                    <span>{modalMilestone.step}</span>
                    <span>•</span>
                    <span>{language === "kn" ? modalMilestone.phaseKn : modalMilestone.phaseEn}</span>
                  </span>
                  <div className="flex items-center gap-1.5 text-xs text-white/90 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-[#ffc329]" />
                    <span>{language === "kn" ? modalMilestone.locationKn : modalMilestone.locationEn}</span>
                  </div>
                </div>
                <div className="bg-white/15 backdrop-blur-md border border-white/25 rounded-xl px-3 py-1.5 text-right shrink-0">
                  <span className="block text-lg font-black text-[#ffc329] leading-none">
                    {modalMilestone.statValue}
                  </span>
                  <span className="block text-[10px] text-white/90 mt-0.5">
                    {language === "kn" ? modalMilestone.statLabelKn : modalMilestone.statLabelEn}
                  </span>
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-7 space-y-4">
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#1e1b19] leading-snug">
                {language === "kn" ? modalMilestone.titleKn : modalMilestone.titleEn}
              </h3>
              <p className="text-sm sm:text-base text-[#5c403e] leading-relaxed">
                {language === "kn" ? modalMilestone.descKn : modalMilestone.descEn}
              </p>

              <ul className="space-y-2 pt-2 border-t border-[#f4ece8]">
                {(language === "kn" ? modalMilestone.highlightsKn : modalMilestone.highlightsEn).map(
                  (pt, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-[#1e1b19]">
                      <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${modalMilestone.accentText}`} />
                      <span>{pt}</span>
                    </li>
                  )
                )}
              </ul>

              {/* Prev / Next Navigation Inside Modal */}
              <div className="pt-4 border-t border-[#e9e1dd] flex items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={modalIdx <= 0}
                  onClick={() => {
                    const prev = milestones[modalIdx - 1];
                    if (prev) {
                      setActiveStep(prev.step);
                      setModalStep(prev.step);
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#e9e1dd] text-xs font-bold text-[#1e1b19] hover:bg-[#faf2ee] disabled:opacity-40 disabled:pointer-events-none cursor-pointer transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>{language === "kn" ? "ಹಿಂದಿನ ಘಟ್ಟ" : "Previous"}</span>
                </button>

                <button
                  type="button"
                  disabled={modalIdx >= milestones.length - 1}
                  onClick={() => {
                    const next = milestones[modalIdx + 1];
                    if (next) {
                      setActiveStep(next.step);
                      setModalStep(next.step);
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#9c0019] hover:bg-[#c51628] text-white text-xs font-bold disabled:opacity-40 disabled:pointer-events-none cursor-pointer transition-colors"
                >
                  <span>{language === "kn" ? "ಮುಂದಿನ ಘಟ್ಟ" : "Next Chapter"}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}

interface RoadmapCardProps {
  item: RoadmapMilestone;
  language: "kn" | "en";
  isActive: boolean;
  onOpenModal: () => void;
}

/** Compact interactive roadmap card placed directly beside its road bend. */
function RoadmapCard({ item, language, isActive, onOpenModal }: RoadmapCardProps) {
  const Icon = item.icon;

  return (
    <div
      onClick={onOpenModal}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpenModal();
        }
      }}
      className={`w-full text-left bg-white rounded-2xl p-4 sm:p-5 border transition-all duration-200 cursor-pointer select-none ${
        isActive
          ? `${item.activeBorder} shadow-xl -translate-y-0.5`
          : "border-[#e9e1dd] shadow-[0_8px_24px_-6px_rgba(28,25,23,0.08)] hover:shadow-xl hover:-translate-y-0.5 hover:border-[#e5bdba]"
      }`}
    >
      <div className="flex items-center justify-between gap-2 mb-2">
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${item.badgeClasses}`}>
          <Icon className="w-3 h-3 shrink-0" />
          <span className="truncate">{language === "kn" ? item.phaseKn : item.phaseEn}</span>
        </span>
        <span className="text-[11px] font-black text-[#5c403e] bg-[#faf2ee] px-2 py-0.5 rounded-md shrink-0">
          {item.statValue}
        </span>
      </div>

      <h3 className="text-sm sm:text-base font-extrabold text-[#1e1b19] tracking-tight leading-snug line-clamp-2">
        {language === "kn" ? item.titleKn : item.titleEn}
      </h3>

      <p className="text-[#5c403e] text-xs leading-relaxed mt-1.5 line-clamp-2">
        {language === "kn" ? item.descKn : item.descEn}
      </p>

      <div className="mt-3 pt-2 border-t border-[#f4ece8] flex items-center justify-between text-[11px]">
        <span className="font-semibold text-[#5c403e] inline-flex items-center gap-1 truncate">
          <MapPin className="w-3 h-3 text-[#9c0019] shrink-0" />
          <span className="truncate">{language === "kn" ? item.locationKn : item.locationEn}</span>
        </span>
        <span className={`font-bold shrink-0 ${item.accentText}`}>
          {language === "kn" ? "ವಿವರ ನೋಡಿ →" : "View Details →"}
        </span>
      </div>
    </div>
  );
}
