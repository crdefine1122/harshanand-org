import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Articles, Speeches & Policy Insights | ಲೇಖನಗಳು & ಮಾಧ್ಯಮ",
  description:
    "Official writings, developmental perspectives, and policy commentary on agriculture, rural governance, and youth empowerment in Kalaburagi by Shri Harshanand Guttedar.",
  openGraph: {
    title: "Articles & Policy Insights | Harshanand Guttedar",
    description: "Curated perspectives on Kalaburagi's agricultural revolution, governance reforms, and public service.",
    images: [{ url: "/images/gi-dal-export.jpg", width: 1200, height: 675, alt: "Kalaburagi GI Tur Dal Export Article" }],
  },
};

export default function ArticlesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

