"use client";

import React from "react";
import { Check, Sparkles, Zap, MessageSquareText, Layers } from "lucide-react";

const COMPARISON_ROWS = [
  {
    feature: "Communication",
    typicalExperience: "Multiple contacts or fragmented communication",
    workingWithMe: "Direct communication with the developer",
  },
  {
    feature: "Technology",
    typicalExperience: "Depends on the project or provider",
    workingWithMe: "React, Next.js, Node.js, Express, MongoDB",
  },
  {
    feature: "UI/UX",
    typicalExperience: "Templates or predefined design systems",
    workingWithMe: "Custom, responsive UI tailored to the project",
  },
  {
    feature: "Performance",
    typicalExperience: "Varies by implementation",
    workingWithMe: "Performance-focused development and optimization",
  },
  {
    feature: "SEO Foundation",
    typicalExperience: "Varies by project",
    workingWithMe: "Technical SEO fundamentals included where applicable",
  },
  {
    feature: "Architecture",
    typicalExperience: "Varies by developer or team",
    workingWithMe: "Modular and maintainable project structure",
  },
  {
    feature: "Deployment",
    typicalExperience: "May be handled separately",
    workingWithMe: "Deployment and production handoff assistance",
  },
  {
    feature: "Post-Launch Support",
    typicalExperience: "Depends on the contract",
    workingWithMe: "14 days of technical support included",
  },
  {
    feature: "Project Visibility",
    typicalExperience: "Agency or project-management layers",
    workingWithMe: "Direct updates and clear communication",
  },
];

const VALUE_PILLARS = [
  {
    icon: Zap,
    title: "Performance First",
    description: "I build lean, optimized web experiences with fast loading, efficient rendering, and strong Core Web Vitals in mind.",
  },
  {
    icon: Sparkles,
    title: "Modern UI/UX",
    description: "Clean layouts, thoughtful typography, responsive interactions, and visual systems designed to make your brand look credible and professional.",
  },
  {
    icon: Layers,
    title: "Clean Architecture",
    description: "Modular components, clear API boundaries, and maintainable code structured to make future development and updates easier.",
  },
  {
    icon: MessageSquareText,
    title: "Direct & Transparent Communication",
    description: "You work directly with the developer building your project, with clear timelines, regular progress updates, and straightforward communication.",
  },
];

export default function WhyWorkWithMe() {
  return (
    <section id="why-me" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs uppercase font-mono font-bold text-emerald-700 dark:text-emerald-400 tracking-widest px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
            The Advantage
          </div>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Why Businesses Choose to Work With Me
          </h1>
          <p className="text-slate-800 dark:text-slate-300 text-base sm:text-lg font-medium">
            Professional engineering, thoughtful design, and direct communication — without unnecessary layers between you and the person building your product.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {VALUE_PILLARS.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <div
                key={i}
                className="glass-panel p-6 rounded-3xl border-card-border hover:border-emerald-500/40 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-700 dark:text-emerald-400 mb-4 group-hover:scale-110 transition-all">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm text-slate-800 dark:text-slate-300 font-medium leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Comparison Table */}
        <div className="glass-panel rounded-3xl border-card-border overflow-hidden shadow-2xl">
          <div className="p-6 sm:p-8 bg-slate-100 dark:bg-slate-900/60 border-b border-slate-300 dark:border-slate-700 flex items-center justify-between">
            <div>
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Detailed Service Comparison
              </h3>
              <p className="text-xs text-slate-700 dark:text-slate-400 font-bold mt-1">
                How Mohd Jahid Shaikh compares to generic alternatives
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-800 dark:text-emerald-400 text-xs font-mono font-bold border border-emerald-500/30">
              Verified Standards
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-300 dark:border-slate-700 bg-slate-200/80 dark:bg-slate-800/50 text-xs font-mono font-extrabold uppercase text-slate-800 dark:text-slate-300">
                  <th className="py-4 px-6">Criteria</th>

                  <th className="py-4 px-6 text-slate-700 dark:text-slate-400">
                    Typical Project Experience
                  </th>

                  <th className="py-4 px-6 text-emerald-700 dark:text-emerald-400 bg-emerald-500/10">
                    Working With Me
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-300 dark:divide-card-border text-sm">
                {COMPARISON_ROWS.map((row, idx) => (
                  <tr
                    key={idx}
                    className="hover:bg-slate-200/40 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <td className="py-4 px-6 font-extrabold text-slate-900 dark:text-white">
                      {row.feature}
                    </td>

                    <td className="py-4 px-6 text-slate-800 dark:text-slate-400 font-medium">
                      {row.typicalExperience}
                    </td>

                    <td className="py-4 px-6 font-extrabold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10">
                      <div className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-emerald-700 dark:text-emerald-400 stroke-[3] flex-shrink-0" />

                        <span>{row.workingWithMe}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </section>
  );
}
