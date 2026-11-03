import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Journey & Political Milestones | ಜೀವನ ಪಯಣ & ಮೈಲಿಗಲ್ಲುಗಳು",
  description: "Chronicle of Shri Harshanand Guttedar's public service: from student leadership and agrarian marches to grassroots representation in Aland.",
  openGraph: {
    title: "Journey & Political Milestones | Harshanand Guttedar",
    description: "Decades of dedicated public service, pulse farmers' mobilization, and constituency vision.",
    images: [{ url: "/images/public-rally.jpg", width: 1200, height: 675, alt: "Harshanand Guttedar Rally" }],
  },
};

export default function JourneyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

