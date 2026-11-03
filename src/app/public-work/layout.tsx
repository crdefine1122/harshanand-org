import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Public Works & Completed Projects Report | ಸಾರ್ವಜನಿಕ ಕಾಮಗಾರಿಗಳು",
  description:
    "Explore transparent records of completed and ongoing public infrastructure projects in Aland and Kalaburagi: RO drinking water plants, roads, libraries, and lake rejuvenation.",
  openGraph: {
    title: "Public Works & Completed Projects Report | Harshanand Guttedar",
    description: "Verified public works delivered across 138 villages of Aland taluk.",
    images: [{ url: "/images/ro-water-plant.jpg", width: 1200, height: 900, alt: "RO Clean Water Infrastructure" }],
  },
};

export default function PublicWorkLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

