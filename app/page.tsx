// src/app/page.tsx
import { Metadata } from "next";
import BackgroundScene from "./components/animations/BackgroundScene";
import HeroSection from "./components/home/HeroSection";
import TechStack from "./components/home/TechStack";
import ServiceSection from "./components/home/ServiceSection";
import WorkHistory from "./components/home/WorkHistory";
import CollaboratorsSection from "./components/home/CollaboratorsSection";

export const metadata: Metadata = {
  title: "Kevin Wafula Wanyonyi | Full Stack Software Developer",
  description:
    "Kevin W. Wanyonyi is a Full Stack Software Developer based in Nairobi, Kenya with 8+ years of experience building secure, API-driven business systems in Laravel, React and TypeScript.",
  keywords: [
    "Full Stack Software Developer",
    "Laravel Developer",
    "Next.js Developer",
    "Kenya",
    "Web Development",
    "Software Development",
  ],
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      {/* Animated Background */}
      <BackgroundScene />

      {/* Hero Section */}
      <HeroSection />

      {/* Tech Stack */}
      <TechStack />

      {/* Services */}
      <ServiceSection />

      {/* Work History */}
      <WorkHistory />

      {/* Collaborators */}
      <CollaboratorsSection />

      {/* Newsletter Signup - Removed but could be added here */}
    </>
  );
}
