import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | Kevin Wafula Wanyonyi",
  description: "Learn about Kevin Wafula Wanyonyi, a Full Stack Software Developer from Kenya with 8+ years of experience in Laravel, React, and TypeScript.",
  keywords: [
    "About Kevin Wanyonyi",
    "Full Stack Software Developer Kenya",
    "Laravel Developer Profile",
    "Next.js Developer Portfolio",
    "Web Developer Kenya",
    "Software Developer Biography",
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Kevin Wafula Wanyonyi",
    description: "Learn about Kevin Wafula Wanyonyi, a Full Stack Software Developer from Kenya with 8+ years of experience.",
    url: "https://www.wanyonyi.co.ke/about",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
