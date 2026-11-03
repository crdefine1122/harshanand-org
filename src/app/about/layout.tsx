import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Shri Harshanand Guttedar | ಸಾರ್ವಜನಿಕ ನಾಯಕತ್ವ & ಜೀವನ ಪಯಣ",
  description:
    "Learn about Shri Harshanand Guttedar (ಶ್ರೀ ಹರ್ಷಾನಂದ ಗುತ್ತೇದಾರ), young dynamic leader dedicated to public service, farmer empowerment, and holistic development in Aland and Kalaburagi.",
  openGraph: {
    title: "About Shri Harshanand Guttedar | ಸಾರ್ವಜನಿಕ ನಾಯಕತ್ವ & ಜೀವನ ಪಯಣ",
    description: "Life journey, ancestral roots, educational background, and public commitment of Harshanand Guttedar.",
    images: [{ url: "/images/portrait-harshanand.jpg", width: 1000, height: 1250, alt: "Shri Harshanand Guttedar Portrait" }],
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

