// src/components/home/ServiceSection.tsx
"use client";

import { FadeIn } from "../animations/PageTransition";
import { Code, Search, Wrench } from "lucide-react";
import type { ReactNode } from "react";

type ServiceLink = {
  label: string;
  url: string;
};

type Service = {
  title: string;
  description: string;
  icon: ReactNode;
  features: string[];
  results?: string;
  links?: ServiceLink[];
};

const services: Service[] = [
  {
    title: "Custom Software Development & Maintenance",
    description:
      "I design, build and maintain software around real business workflows — from web applications to business systems — and stay involved after launch to keep systems secure, available and straightforward to maintain.",
    icon: <Code size={28} />,
    features: [
      "End-to-end development from requirements and architecture through deployment and support.",
      "Regular updates and maintenance to keep software secure and up-to-date.",
      "Scalable solutions tailored to specific business requirements.",
      "Documentation and handover so systems remain maintainable.",
    ],
  },
  {
    title: "Technical & On-Page SEO for E-commerce",
    description:
      "I handled SEO for 2B Gamers Store, a custom Laravel e-commerce platform.",
    icon: <Search size={28} />,
    features: [
      "Keyword research.",
      "Technical SEO: crawlability, site speed, canonical tags, sitemaps and redirects.",
      "Structured data.",
      "On-page optimisation for product and category pages.",
      "Content strategy.",
      "Performance monitoring and reporting.",
    ],
    results: "Results: [ADD METRIC, e.g. organic traffic growth over X months]",
    links: [
      {
        label: "2B Gamers Store case study",
        url: "https://nanguti1.github.io/projects/2b-gamers-store/",
      },
      {
        label: "2B Gamers Store",
        url: "https://2bgamersstore.co.ke/",
      },
    ],
  },
  {
    title: "Technical Maintenance & Support",
    description:
      "I keep digital systems running smoothly with proactive monitoring and support, aiming for minimal downtime and steady performance.",
    icon: <Wrench size={28} />,
    features: [
      "Proactive system monitoring and issue prevention.",
      "Rapid response to technical issues and emergencies.",
      "Regular security audits and vulnerability patching.",
      "Performance optimisation for speed and reliability.",
    ],
  },
];

export default function ServiceSection() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <FadeIn direction="up">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span className="text-gradient">How I Can Help</span>
            </h2>
            <p className="text-xl text-gray-300">
              What I can do for your project, based on 8+ years of building and
              maintaining business systems.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <FadeIn key={index} delay={index * 0.2} direction="up">
              <div className="bg-gray-800/50 rounded-xl p-8 border border-gray-700/50 h-full card-hover">
                <div className="bg-primary/20 p-3 rounded-lg w-fit mb-6 text-primary">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-300 mb-6">{service.description}</p>

                <ul className="space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                {service.results && (
                  <p className="mt-6 text-sm font-medium text-blue-400">
                    {service.results}
                  </p>
                )}

                {service.links && (
                  <ul className="mt-4 space-y-2">
                    {service.links.map((link) => (
                      <li key={link.url}>
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
                        >
                          {link.label} →
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
