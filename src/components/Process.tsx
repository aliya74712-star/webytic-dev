"use client";

import React, { useState } from "react";
import { Search, Compass, Palette, Code, CheckCircle, Rocket, HeartHandshake, ArrowRight } from "lucide-react";

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery & Strategy",
    icon: Search,
    headline: "Understanding your business model and target clients.",
    description: "We analyze your audience, competitors, value proposition, and conversion goals to form a clear project blueprint before writing a single line of code.",
    deliverable: "Project Strategy Blueprint & Site Architecture Map"
  },
  {
    step: "02",
    title: "Architecture & Planning",
    icon: Compass,
    headline: "Wireframing user journeys and defining technical stack.",
    description: "Defining page hierarchy, database requirements, component structures, and content strategy to guarantee seamless navigation.",
    deliverable: "UX Wireframes & Component Schema"
  },
  {
    step: "03",
    title: "Modern-Grade UI/UX Design",
    icon: Palette,
    headline: "Crafting modern, luxury visuals and micro-interactions.",
    description: "Designing sleek dark/light aesthetics, high-converting typography, responsive layouts, and interactive prototypes tailored to your brand identity.",
    deliverable: "High-Fidelity Interactive Design"
  },
  {
    step: "04",
    title: "Full Stack Development",
    icon: Code,
    headline: "Engineered with Next.js, TypeScript & Tailwind CSS.",
    description: "Building production-grade, clean code with responsive layouts, API integrations, database schemas, and optimized dynamic components.",
    deliverable: "Production Codebase & Staging Link"
  },
  {
    step: "05",
    title: "Performance & SEO Audit",
    icon: CheckCircle,
    headline: "Testing Lighthouse scores, speed, and mobile responsiveness.",
    description: "Rigorous testing across browsers, screen sizes, page load speeds, meta schemas, and accessibility checks (WCAG 2.1).",
    deliverable: "Optimized Lighthouse Score & Audit Report"
  },
  {
    step: "06",
    title: "Deployment & Launch",
    icon: Rocket,
    headline: "Publishing your site on Vercel or custom servers.",
    description: "Configuring domain DNS, SSL certificates, Google Analytics 4, Search Console.",
    deliverable: "Live Website & Google Search Indexing"
  },
  {
    step: "07",
    title: "14-Day Support & Warranty",
    icon: HeartHandshake,
    headline: "Post-launch peace of mind and technical guarantee.",
    description: "14 days of included technical assistance, bug fixes, content updates guidance, and post-launch monitoring to ensure complete confidence.",
    deliverable: "Handoff Documentation & 14-Day Warranty"
  }
];

export default function Process() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="process" className="py-24 bg-white/30 dark:bg-slate-900/30 border-y border-slate-200 dark:border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs uppercase font-mono font-bold text-emerald-700 dark:text-emerald-400 tracking-widest px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
            Structured Workflow
          </div>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            The 7-Step Production Roadmap
          </h1>
          <p className="text-slate-800 dark:text-slate-300 text-base sm:text-lg font-medium">
            From initial strategy to 14 days of post-launch technical warranty. Transparent, predictable, and stress-free.
          </p>
        </div>

        {/* Interactive Stepper Navigation */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 mb-12">
          {PROCESS_STEPS.map((s, idx) => {
            const Icon = s.icon;
            const isActive = activeStep === idx;
            return (
              <button
                key={idx}
                onClick={() => setActiveStep(idx)}
                className={`p-3 rounded-2xl text-left transition-all duration-200 border flex flex-col justify-between h-28 ${
                  isActive
                    ? "glass-panel border-emerald-500/50 bg-emerald-500/15 shadow-lg"
                    : "glass-panel border-slate-300 dark:border-card-border opacity-90 hover:opacity-100"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-mono font-bold ${isActive ? "text-emerald-700 dark:text-emerald-400" : "text-slate-700 dark:text-slate-400"}`}>
                    {s.step}
                  </span>
                  <Icon className={`w-4 h-4 ${isActive ? "text-emerald-700 dark:text-emerald-400" : "text-slate-700 dark:text-slate-400"}`} />
                </div>
                <div className={`text-xs font-extrabold truncate ${isActive ? "text-slate-900 dark:text-white" : "text-slate-800 dark:text-slate-200"}`}>
                  {s.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Step Detail Panel */}
        <div className="glass-panel p-8 sm:p-10 rounded-3xl border-emerald-500/30 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none font-display font-black text-9xl text-emerald-600 dark:text-emerald-400">
            {PROCESS_STEPS[activeStep].step}
          </div>

          <div className="relative z-10 max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-widest px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
              Phase {PROCESS_STEPS[activeStep].step} of 07
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {PROCESS_STEPS[activeStep].title}
            </h3>

            <p className="text-base sm:text-lg font-extrabold text-emerald-700 dark:text-emerald-400">
              "{PROCESS_STEPS[activeStep].headline}"
            </p>

            <p className="text-sm sm:text-base text-slate-800 dark:text-slate-300 font-medium leading-relaxed">
              {PROCESS_STEPS[activeStep].description}
            </p>

            <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 inline-flex items-center gap-3">
              <span className="text-xs font-mono font-bold text-slate-700 dark:text-slate-400 uppercase">Phase Deliverable:</span>
              <span className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400">{PROCESS_STEPS[activeStep].deliverable}</span>
            </div>

            {/* Step Navigation Controls */}
            <div className="pt-6 border-t border-slate-300 dark:border-slate-700/60 flex items-center justify-between">
              <button
                disabled={activeStep === 0}
                onClick={() => setActiveStep(activeStep - 1)}
                className={`px-4 py-2 rounded-xl text-xs font-bold ${
                  activeStep === 0
                    ? "opacity-30 cursor-not-allowed text-slate-500"
                    : "glass-panel text-slate-800 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white"
                }`}
              >
                ← Previous Phase
              </button>

              <button
                disabled={activeStep === PROCESS_STEPS.length - 1}
                onClick={() => setActiveStep(activeStep + 1)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold ${
                  activeStep === PROCESS_STEPS.length - 1
                    ? "opacity-30 cursor-not-allowed text-slate-500"
                    : "bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-all"
                }`}
              >
                <span>Next Phase</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
