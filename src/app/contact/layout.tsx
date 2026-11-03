import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Public Office & 24/7 Citizen Helpline | ಸಾರ್ವಜನಿಕ ಸಂಪರ್ಕ",
  description:
    "Connect with Shri Harshanand Guttedar's public office in Aland and Kalaburagi. Submit grievances, request farmer guidance, or schedule appointments directly.",
  openGraph: {
    title: "Contact Public Office & 24/7 Citizen Helpline | Harshanand Guttedar",
    description: "Official contact coordinates, constituency helpline, and direct grievance submission portal.",
    images: [{ url: "/images/farmer-advisory.jpg", width: 1200, height: 900, alt: "Harshanand Guttedar Citizen Helpdesk" }],
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

