import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Public Events, Townhalls & Rallies | ಸಾರ್ವಜನಿಕ ಕಾರ್ಯಕ್ರಮಗಳು",
  description:
    "Live event calendar for Shri Harshanand Guttedar. Public grievance hearing darshans (Janaspandana), farmer export conclaves, youth career fairs, and constituency rallies.",
  openGraph: {
    title: "Public Events, Townhalls & Rallies | Harshanand Guttedar",
    description: "Participate in local town halls, public hearings, and developmental conventions across Aland & Kalaburagi.",
    images: [{ url: "/images/public-rally.jpg", width: 1200, height: 675, alt: "Harshanand Guttedar Public Rally" }],
  },
};

export default function EventsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

