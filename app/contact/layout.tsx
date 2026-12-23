import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | Kevin Wafula Wanyonyi",
  description: "Get in touch with Kevin Wafula Wanyonyi, Full Stack Software Developer. Available for Laravel, React, and business systems development projects.",
  keywords: [
    "Contact Kevin Wanyonyi",
    "Hire Laravel Developer Kenya",
    "Hire Next.js Developer",
    "Software Developer Kenya",
    "Web Development",
    "Full Stack Developer Contact",
    "Software Development Kenya",
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Kevin Wafula Wanyonyi",
    description: "Get in touch with Kevin Wafula Wanyonyi, Full Stack Software Developer. Available for Laravel, React, and business systems development projects.",
    url: "https://www.wanyonyi.co.ke/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
