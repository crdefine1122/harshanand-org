import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Public Life & Community Leadership | ಸಾರ್ವಜನಿಕ ಜೀವನ",
  description: "Account of Shri Harshanand Guttedar's public engagement, grassroots conventions, and citizen service across Kalaburagi district.",
  openGraph: {
    title: "Public Life & Community Leadership | Harshanand Guttedar",
    images: [{ url: "/images/public-rally.jpg", width: 1200, height: 675, alt: "Harshanand Guttedar in Public Life" }],
  },
};

export default function PublicLifeLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

