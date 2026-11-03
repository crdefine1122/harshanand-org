import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Family Legacy & Heritage | ಕುಟುಂಬದ ಪರಂಪರೆ & ಮೌಲ್ಯಗಳು",
  description: "Rooted in the soil of Aland: the Guttedar family's generational commitment to public welfare, social harmony, and constituency progress.",
  openGraph: {
    title: "Family Legacy & Heritage | Harshanand Guttedar",
    description: "Generations of community service, agrarian roots, and public trust in Aland.",
    images: [{ url: "/images/portrait-harshanand.jpg", width: 1000, height: 1250, alt: "Harshanand Guttedar Portrait" }],
  },
};

export default function FamilyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

