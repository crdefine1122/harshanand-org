import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Vision 2030 for Aland & Kalaburagi | ಅಭಿವೃದ್ಧಿಯ ದೂರದೃಷ್ಟಿ",
  description: "A transformative development vision for Aland taluk: farmer prosperity, zero-migration youth employment, pure drinking water for every household, and world-class rural roads.",
  openGraph: {
    title: "Vision 2030 for Aland & Kalaburagi | Harshanand Guttedar",
    images: [{ url: "/images/portrait-harshanand.jpg", width: 1000, height: 1250, alt: "Harshanand Guttedar Vision 2030" }],
  },
};

export default function VisionLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

