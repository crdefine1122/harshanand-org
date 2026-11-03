import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Official Citizen Membership Registration | ಸದಸ್ಯತ್ವ ನೋಂದಣಿ",
  description:
    "Register for the official digital Citizen Membership Card of Shri Harshanand Guttedar platform. Get direct grievance tracking, welfare alerts, and constituency support.",
  openGraph: {
    title: "Official Citizen Membership Registration | Harshanand Guttedar",
    description: "Join thousands of citizens across Aland & Kalaburagi in building an accountable community.",
    images: [{ url: "/images/membership-card-bg.jpg", width: 1000, height: 630, alt: "Citizen Membership Card" }],
  },
};

export default function MembershipLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

