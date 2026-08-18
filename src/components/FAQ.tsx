"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

const FAQS = [
  {
    question: "How long does it typically take to build a complete business website?",
    answer:
      "Most business websites take around 1 to 2 weeks from planning to deployment. The timeline can vary depending on the project's size, number of pages, features, integrations, and content requirements."
  },
  {
    question: "What is included in the 14-Day Post-Launch Technical Support?",
    answer:
      "Every project includes 14 calendar days of post-launch technical support. This covers project-related bug fixes, browser compatibility adjustments, deployment or domain/DNS issues related to the project, and guidance for basic content updates. It does not include new features or changes outside the original project scope."
  },
  {
    question: "Can you help me with hosting setup and custom domain configuration?",
    answer: "Yes, absolutely! I guide you step-by-step through domain purchasing (or connecting an existing domain), setting up Vercel, Hostinger, Render, or Railway, and ensuring SSL security certificates are configured properly."
  },
  {
    question: "Can we collaborate through Fiverr or direct invoicing?",
    answer: "Yes, I accommodate whatever workflow makes you feel most secure. We can collaborate directly through structured milestone invoicing or via Fiverr if you prefer platform escrow protection."
  },
  {
    question: "Do you redesign existing, slow websites or migrate off WordPress?",
    answer: "Yes! Modernizing outdated or slow WordPress/builder websites into lightning-fast Next.js applications is one of my core specializations. I implement 301 redirects to ensure you retain your search engine rankings."
  },
  {
    question: "What do I need to prepare before starting a project?",
    answer: "All you need to start is an outline of your business services, any existing branding/logos (if available), and your primary goals for the site. If you don't have copy ready, I assist in structuring high-converting headlines and content sections."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs uppercase font-mono font-bold text-emerald-700 dark:text-emerald-400 tracking-widest px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Clear Answers</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-slate-800 dark:text-slate-300 text-base font-medium">
            Everything you need to know about starting a project, timelines, hosting, and post-launch guarantees.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="glass-panel rounded-2xl border-card-border overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 font-display font-extrabold text-lg text-slate-900 dark:text-white hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
                >
                  <span>{faq.question}</span>
                  <div className={`p-2 rounded-xl glass-panel text-slate-700 dark:text-slate-400 transition-transform duration-200 ${isOpen ? "rotate-180 text-emerald-700 dark:text-emerald-400" : ""}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 text-slate-800 dark:text-slate-300 text-sm leading-relaxed border-t border-slate-300 dark:border-slate-700/40 pt-4 animate-in fade-in duration-200 font-medium">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
