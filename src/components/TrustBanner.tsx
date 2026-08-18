"use client";

import React from "react";
import { ShieldCheck, Search, Gauge, Smartphone, Cloud, Lock } from "lucide-react";

const TRUST_ITEMS = [
  {
    icon: ShieldCheck,
    title: "Production Ready",
    description: "Clean, maintainable architecture designed around reliability and real-world business requirements.",
  },
  {
    icon: Search,
    title: "Technical SEO",
    description: "Structured Schema, meta tags, and indexing setup so local clients find you easily.",
  },
  {
    icon: Gauge,
    title: "Performance Optimization",
    description: "Performance-focused development aimed at fast loading, efficient rendering, and strong Core Web Vitals.",
  },
  {
    icon: Smartphone,
    title: "Responsive Ergonomics",
    description: "Flawless user experience crafted specifically for mobile, tablet, and desktop screens.",
  },
  {
    icon: Cloud,
    title: "Deployment & Hosting",
    description: "Hassle-free setup on Vercel, Hostinger, Render, or Railway with custom domains.",
  },
  {
    icon: Lock,
    title: "SSL & Security Standards",
    description: "HTTPS encryption, CORS protection, and data security best practices included.",
  },
];

export default function TrustBanner() {
  return (
    <section className="py-16 bg-white/40 dark:bg-slate-900/40 border-y border-slate-200 dark:border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-xs uppercase tracking-widest font-mono font-bold text-emerald-700 dark:text-emerald-400 mb-2">
            Engineering Excellence
          </h2>
          <p className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Built to standard. Engineered for client conversion.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TRUST_ITEMS.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="glass-panel p-6 rounded-2xl border-card-border hover:border-emerald-500/30 transition-all duration-300 group hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-700 dark:text-emerald-400 mb-4 group-hover:scale-110 group-hover:bg-emerald-500/25 transition-all">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-800 dark:text-slate-300 leading-relaxed font-medium">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
