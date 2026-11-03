import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Aland Farmers & Kalaburagi GI Tur Dal | ರೈತ ಸಬಲೀಕರಣ & ಜಾಗತಿಕ ರಫ್ತು",
  description:
    "Empowering pulse growers across Aland and Kalaburagi with direct APEDA export licensing, modern FPO storage, guaranteed MSP, and free agricultural advisory.",
  openGraph: {
    title: "Aland Farmers & Kalaburagi GI Tur Dal | ರೈತ ಸಬಲೀಕರಣ & ಜಾಗತಿಕ ರಫ್ತು",
    description: "Transforming the red gram pulse economy in Aland & Kalaburagi. Direct export, fair prices, and expert field guidance.",
    images: [{ url: "/images/tur-dal-farms.jpg", width: 1200, height: 900, alt: "Kalaburagi GI Tur Dal Farms Aland" }],
  },
};

export default function FarmersLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

