import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";

export const metadata: Metadata = {
  metadataBase: new URL("https://harshanand.org"),
  title: {
    default: "Harshanand Guttedar | ಹರ್ಷಾನಂದ ಗುತ್ತೇದಾರ - Official Platform | Aland & Kalaburagi",
    template: "%s | Harshanand Guttedar | ಹರ್ಷಾನಂದ ಗುತ್ತೇದಾರ",
  },
  description:
    "Official platform of Shri Harshanand Guttedar (ಶ್ರೀ ಹರ್ಷಾನಂದ ಗುತ್ತೇದಾರ) - Public Leader, Aland Constituency, Kalaburagi. Dedicated to 24/7 citizen grievance darshan, Aland GI Tur Dal farmer empowerment, youth career opportunities, and rural infrastructure development.",
  keywords: [
    "Harshanand Guttedar",
    "ಹರ್ಷಾನಂದ ಗುತ್ತೇದಾರ",
    "Harshanand Guttedar Aland",
    "Aland",
    "ಆಳಂದ",
    "Aland Constituency",
    "ಆಳಂದ ಮತಕ್ಷೇತ್ರ",
    "Kalaburagi",
    "ಕಲಬುರಗಿ",
    "Gulbarga",
    "Aland MLA",
    "Subhash Guttedar",
    "Guttedar family Aland",
    "Kalaburagi Red Gram",
    "Tur Dal Export",
    "Aland GI Tur Dal",
    "ಕಲಬುರಗಿ ತೊಗರಿ",
    "ರೈತ ಮಿತ್ರ ಆಳಂದ",
    "Farmer Guidance Kalaburagi",
    "Janaspandana Aland",
    "ಜನಸ್ಪಂದನ ಆಳಂದ",
    "Karnataka Leadership",
    "Citizen Grievance Aland",
    "Kalyana Karnataka Development",
    "harshanand.org",
  ],
  authors: [{ name: "Harshanand Guttedar", url: "https://harshanand.org" }],
  creator: "Shri Harshanand Guttedar Public Secretariat",
  publisher: "Harshanand Guttedar",
  alternates: {
    canonical: "https://harshanand.org",
    languages: {
      "kn-IN": "https://harshanand.org",
      "en-IN": "https://harshanand.org",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "kn_IN",
    alternateLocale: ["en_US"],
    url: "https://harshanand.org",
    siteName: "Harshanand Guttedar | ಹರ್ಷಾನಂದ ಗುತ್ತೇದಾರ",
    title: "Harshanand Guttedar | ಹರ್ಷಾನಂದ ಗುತ್ತೇದಾರ - Leadership That Delivers Results",
    description:
      "Official citizen and constituency platform for Shri Harshanand Guttedar. 24/7 grievance redressal, farmer export linkages for Kalaburagi GI Tur Dal, and sustainable rural progress.",
    images: [
      {
        url: "/images/og-preview.jpg",
        width: 1200,
        height: 630,
        alt: "Shri Harshanand Guttedar - Official Platform | Aland & Kalaburagi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Harshanand Guttedar | ಹರ್ಷಾನಂದ ಗುತ್ತೇದಾರ",
    description:
      "Leadership that delivers results. Dedicated to citizens of Aland & Kalaburagi, and agricultural export growth for farmers.",
    images: ["/images/og-preview.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://harshanand.org/#person",
        name: "Harshanand Guttedar",
        alternateName: [
          "ಹರ್ಷಾನಂದ ಗುತ್ತೇದಾರ",
          "Harshanand Subhash Guttedar",
          "Shri Harshanand Guttedar"
        ],
        url: "https://harshanand.org",
        image: "https://harshanand.org/images/portrait-harshanand.jpg",
        jobTitle: "Public Leader & Agricultural Reformer",
        description: "Public Leader serving Aland Constituency and Kalaburagi district with focus on agricultural reform, youth career coaching, and citizen grievance resolution.",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Aland",
          addressRegion: "Kalaburagi, Karnataka",
          postalCode: "585302",
          addressCountry: "IN",
        },
        sameAs: [
          "https://facebook.com/HarshanandGuttedar",
          "https://twitter.com/HarshanandG",
          "https://instagram.com/HarshanandGuttedar",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://harshanand.org/#website",
        url: "https://harshanand.org",
        name: "Harshanand Guttedar Official Platform",
        alternateName: "ಹರ್ಷಾನಂದ ಗುತ್ತೇದಾರ ಅಧಿಕೃತ ಪೋರ್ಟಲ್",
        description: "Official public leadership platform for Shri Harshanand Guttedar, Aland & Kalaburagi.",
        publisher: {
          "@id": "https://harshanand.org/#person",
        },
        inLanguage: ["kn", "en"],
        potentialAction: {
          "@type": "SearchAction",
          target: "https://harshanand.org/articles?search={search_term_string}",
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };

  return (
    <html lang="kn" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Anek+Kannada:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased selection:bg-amber-500 selection:text-slate-950 font-sans">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
