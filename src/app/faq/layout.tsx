import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Frequently Asked Questions (FAQ) | ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೋತ್ತರಗಳು",
  description: "Get answers to frequently asked questions about citizen memberships, grievance resolution, farmer advisory, and constituency offices of Shri Harshanand Guttedar.",
};

export default function FaqLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

