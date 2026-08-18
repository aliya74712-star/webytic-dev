"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { GraduationCap, ShieldCheck, HeartHandshake, ExternalLink } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 bg-white/30 dark:bg-slate-900/30 border-y border-slate-200 dark:border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column - Portrait & Credential Badge */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              <div className="relative rounded-3xl glass-panel p-4 border-emerald-500/20 shadow-2xl overflow-hidden">
                <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-slate-900">
                  <Image
                    src="/images/developer_portrait.png"
                    alt="Mohd Jahid Shaikh"
                    fill
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                </div>

                {/* Academic Badge */}
                <div className="mt-4 p-4 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-700 dark:text-emerald-400 flex-shrink-0">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-700 dark:text-slate-400 font-bold">B.Sc. Information Technology</div>
                    <div className="text-xs font-extrabold text-slate-900 dark:text-white">CGPI: 8.72 • Academic Excellence</div>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Right Column - Narrative */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="inline-flex items-center gap-2 text-xs uppercase font-mono font-bold text-emerald-700 dark:text-emerald-400 tracking-widest px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
              Behind The Craft
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
              A Web Developer Who Thinks Like A Business Partner
            </h1>

            <div className="space-y-4 text-slate-800 dark:text-slate-300 text-base leading-relaxed font-medium">
              <p>
                I’m <strong className="text-slate-900 dark:text-white font-bold">Mohd Jahid Shaikh</strong>, a Full Stack Web Developer with <strong className="text-emerald-700 dark:text-emerald-400 font-bold">2.5+ years of web development experience</strong> building production-ready projects, business-focused websites, and modern web applications.
              </p>
              <p>
                Too many business owners end up with websites that look nice on paper but fail in production: slow loading times on mobile devices, broken layout breakpoints, zero search engine visibility, or bloated code that cannot scale.
              </p>
              <p>
                My philosophy is straightforward: <strong className="text-slate-900 dark:text-white font-bold">Technology must serve business growth</strong>. Whether designing a luxury real estate showcase, a clinic booking portal, or a custom SaaS dashboard, every line of code is structured for performance, security, and maximum conversion.
              </p>
            </div>

            {/* Core Pillars */}
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl glass-panel border-card-border space-y-1">
                <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-sm">
                  <ShieldCheck className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                  <span>Production Ready</span>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-400 font-bold">
                  Zero room for fragile code. Strict TypeScript interfaces and audited components.
                </p>
              </div>

              <div className="p-4 rounded-2xl glass-panel border-card-border space-y-1">
                <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-sm">
                  <HeartHandshake className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                  <span>Honest Positioning</span>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-400 font-bold">
                  Direct, transparent communication with daily progress and 14-day post-launch warranty.
                </p>
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-sm shadow-lg hover:from-emerald-400 hover:to-teal-400 transition-all"
              >
                Let's Build Your Website
              </Link>

              <a
                href="https://www.linkedin.com/in/mohd-jahid-shaikh-900351386"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl glass-panel text-slate-800 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white text-sm font-bold hover:border-emerald-500/40 transition-all"
              >
                <span>View LinkedIn Profile</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
