import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Aland Constituency Profile & Vision | ಆಳಂದ ಮತಕ್ಷೇತ್ರ ಪರಿಚಯ",
  description:
    "Comprehensive profile of Aland constituency: 138 villages, 5 hoblis, pulse farming heritage, infrastructure requirements, and Shri Harshanand Guttedar's Vision 2030.",
  openGraph: {
    title: "Aland Constituency Profile & Vision | Harshanand Guttedar",
    description: "Discover Aland taluk's rich agrarian heritage, civic priorities, and roadmap for holistic rural transformation.",
    images: [{ url: "/images/townhall-aland.jpg", width: 1200, height: 675, alt: "Aland Constituency Townhall" }],
  },
};

export default function AlandLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

