import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Citizen Login & OTP Verification | ನಾಗರಿಕ ಲಾಗಿನ್",
  description: "Secure OTP-based login for citizens of Aland & Kalaburagi to access the Shri Harshanand Guttedar Citizen Portal.",
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

