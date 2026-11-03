import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Development Initiatives & Vision | ಅಭಿವೃದ್ಧಿ ಯೋಜನೆಗಳು",
  description:
    "Explore strategic developmental programs by Shri Harshanand Guttedar across agro-economy, health, education, solar energy, and civic governance.",
  openGraph: {
    title: "Development Initiatives & Vision | Harshanand Guttedar",
    description: "Holistic development initiatives for the youth, farmers, and families of Aland & Kalaburagi.",
    images: [{ url: "/images/youth-skill-drive.jpg", width: 1200, height: 675, alt: "Youth Skill Drive Aland" }],
  },
};

export default function InitiativesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

