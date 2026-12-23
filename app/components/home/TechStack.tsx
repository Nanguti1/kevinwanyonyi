"use client";

import { motion } from "framer-motion";
import { StaggerContainer, StaggerItem } from "../animations/PageTransition";

type TechItem = {
  name: string;
  description: string;
  icon: string;
  category: "language" | "framework" | "tool" | "practice";
};

const categoryLabels: Record<TechItem["category"], string> = {
  language: "Language",
  framework: "Framework",
  tool: "Tool",
  practice: "Practice",
};

const categoryStyles: Record<TechItem["category"], string> = {
  language: "bg-[rgba(30,58,138,0.5)] text-[rgba(147,197,253,1)]",
  framework: "bg-[rgba(88,28,135,0.5)] text-[rgba(216,180,254,1)]",
  tool: "bg-[rgba(6,78,59,0.5)] text-[rgba(110,231,183,1)]",
  practice: "bg-[rgba(120,53,15,0.5)] text-[rgba(253,186,116,1)]",
};

const technologies: TechItem[] = [
  {
    name: "PHP",
    description:
      "Building dynamic websites and web applications with PHP, mainly through Laravel.",
    icon: "<?php ?>",
    category: "language",
  },
  {
    name: "JavaScript",
    description:
      "Building interactive and responsive user interfaces for modern web applications.",
    icon: "{ }",
    category: "language",
  },
  {
    name: "TypeScript",
    description:
      "Using TypeScript to add static typing and improve reliability in complex codebases.",
    icon: "TS",
    category: "language",
  },
  {
    name: "SQL & Databases",
    description:
      "Designing and optimising relational databases with MySQL and PostgreSQL for performance and scalability.",
    icon: "💾",
    category: "language",
  },
  {
    name: "Laravel",
    description:
      "Developing robust and scalable web applications with Laravel, leveraging its powerful MVC architecture.",
    icon: "🔷",
    category: "framework",
  },
  {
    name: "React",
    description:
      "Designing dynamic, component-based user interfaces with React, focused on performance and reusability.",
    icon: "⚛️",
    category: "framework",
  },
  {
    name: "Next.js",
    description:
      "Developing optimised web applications with Next.js, including server-side rendering.",
    icon: "▲",
    category: "framework",
  },
  {
    name: "Tailwind CSS",
    description:
      "Using Tailwind CSS for rapid styling, custom themes, and highly responsive layouts.",
    icon: "🎨",
    category: "framework",
  },
  {
    name: "Inertia.js",
    description:
      "Building single-page interfaces backed by Laravel using Inertia.js.",
    icon: "🧭",
    category: "framework",
  },
  {
    name: "REST APIs & Laravel Sanctum",
    description:
      "Designing and building RESTful APIs and token-based authentication with Laravel Sanctum.",
    icon: "🔌",
    category: "tool",
  },
  {
    name: "M-PESA (Daraja)",
    description:
      "Integrating M-PESA payments through the Safaricom Daraja API, including STK push and callbacks.",
    icon: "📱",
    category: "tool",
  },
  {
    name: "Queues & Jobs",
    description:
      "Offloading slow work such as emails, reports and integrations to Laravel queues and jobs.",
    icon: "📨",
    category: "tool",
  },
  {
    name: "PHPUnit & Pest",
    description:
      "Writing automated tests for Laravel applications with PHPUnit and Pest.",
    icon: "🧪",
    category: "tool",
  },
  {
    name: "Docker",
    description:
      "Containerising applications and services with Docker for consistent deployments.",
    icon: "🐳",
    category: "tool",
  },
  {
    name: "GitHub Actions CI",
    description:
      "Automating builds, tests and deployments with GitHub Actions continuous integration.",
    icon: "⚙️",
    category: "tool",
  },
  {
    name: "Technical SEO",
    description:
      "Improving crawlability, site speed, structured data and on-page optimisation for e-commerce and content sites.",
    icon: "🔍",
    category: "practice",
  },
];

const workingKnowledge: TechItem[] = [
  {
    name: "Python",
    description:
      "Working knowledge of Python for scripting and small backend utilities.",
    icon: "🐍",
    category: "language",
  },
  {
    name: "Django",
    description:
      "Working knowledge of Django for Python web applications.",
    icon: "🎯",
    category: "framework",
  },
  {
    name: "Express.js",
    description:
      "Working knowledge of Express.js for Node.js server-side applications.",
    icon: "⚡",
    category: "framework",
  },
  {
    name: "Vue.js",
    description:
      "Working knowledge of Vue.js for building user interfaces.",
    icon: "🟢",
    category: "framework",
  },
];

function TechCard({ tech }: { tech: TechItem }) {
  return (
    <motion.div
      whileHover={{
        y: -5,
        boxShadow: "0 10px 30px -15px rgba(59, 130, 246, 0.5)",
      }}
      className="bg-[rgba(31,41,55,0.8)] rounded-xl p-6 h-full border border-[rgba(55,65,81,0.5)] card-hover"
    >
      <div className="flex items-center mb-4">
        <div className="text-3xl mr-3 text-[var(--color-primary)]">
          {tech.icon}
        </div>
        <h3 className="text-xl font-semibold">{tech.name}</h3>
      </div>
      <p className="text-[rgba(var(--foreground),0.8)]">{tech.description}</p>
      <div className="mt-4">
        <span
          className={`inline-block px-3 py-1 text-xs rounded-full ${categoryStyles[tech.category]}`}
        >
          {categoryLabels[tech.category]}
        </span>
      </div>
    </motion.div>
  );
}

export default function TechStack() {
  return (
    <section className="section-padding bg-[rgba(17,24,39,0.5)]">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Work with the <span className="text-gradient">Best Toolkit</span>
          </h2>
          <p className="text-xl text-[rgba(var(--foreground),0.8)] max-w-2xl mx-auto">
            These are a few of my favorite technologies that I use to build
            modern, scalable, and maintainable applications.
          </p>
        </div>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {technologies.map((tech) => (
            <StaggerItem key={tech.name} className="h-full">
              <TechCard tech={tech} />
            </StaggerItem>
          ))}
        </StaggerContainer>

        <div className="mt-16">
          <h3 className="text-2xl font-bold mb-2 text-center">
            <span className="text-gradient">Working Knowledge</span>
          </h3>
          <p className="text-center text-gray-400 mb-8 max-w-2xl mx-auto">
            Technologies I have used on smaller projects but do not claim deep
            expertise in.
          </p>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {workingKnowledge.map((tech) => (
              <StaggerItem key={tech.name} className="h-full">
                <div className="bg-[rgba(31,41,55,0.5)] rounded-xl p-4 h-full border border-[rgba(55,65,81,0.5)]">
                  <div className="flex items-center mb-3">
                    <div className="text-2xl mr-2 text-[var(--color-primary)]">
                      {tech.icon}
                    </div>
                    <h4 className="text-lg font-semibold">{tech.name}</h4>
                  </div>
                  <p className="text-sm text-[rgba(var(--foreground),0.7)]">
                    {tech.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
