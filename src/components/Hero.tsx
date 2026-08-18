"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Star, ShieldCheck, Zap, PhoneCall } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/10 dark:bg-emerald-500/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-cyan-500/10 dark:bg-cyan-500/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Column - Copy & CTAs */}
          <div className="lg:col-span-7 space-y-8 text-left">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-panel border-emerald-500/30 text-xs sm:text-sm font-bold text-emerald-700 dark:text-emerald-400 shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span>Available for New Projects & Web Redesigns</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-4">
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.1] text-slate-900 dark:text-white">
                Building <span className="accent-gradient">High-Performance</span> Web Solutions That Convert Visitors Into Clients.
              </h1>
              <p className="text-lg sm:text-xl text-slate-800 dark:text-slate-300 max-w-2xl font-medium leading-relaxed">
                Full-stack web solutions engineered for growing businesses, clinics, real estate companies, and startups — combining premium UI, reliable architecture, performance, and technical SEO.
              </p>
            </div>

            {/* Value Highlights */}
            <div className="grid sm:grid-cols-3 gap-3 pt-2">
              <div className="flex items-center gap-2 text-sm text-slate-900 dark:text-slate-200 font-bold">
                <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                <span>Production-Ready Code</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-900 dark:text-slate-200 font-bold">
                <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                <span>Performance Optimization & Lighthouse Tuning</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-900 dark:text-slate-200 font-bold">
                <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                <span>14-Day Post Launch Support</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-base shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:-translate-y-0.5 transition-all duration-200"
              >
                <PhoneCall className="w-5 h-5 stroke-[2.5]" />
                <span>Schedule a Free Strategy Call</span>
              </Link>

              <Link
                href="/work"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 dark:bg-slate-800/80 dark:hover:bg-slate-700/80 dark:text-white font-bold text-base border border-slate-300 dark:border-slate-700 shadow-sm transition-all duration-200"
              >
                <span>Explore Featured Work</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Social Trust Bar */}
            <div className="pt-6 border-t border-slate-300 dark:border-slate-700/60 flex items-center gap-6">
              <div className="flex items-center gap-1 text-amber-500 dark:text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-500 dark:fill-amber-400" />
                ))}
              </div>
              <p className="text-xs text-slate-800 dark:text-slate-300 font-bold">
                <strong className="text-slate-900 dark:text-white font-extrabold">2.5+ Years</strong> of Full Stack Web Engineering & Modern UI Strategy
              </p>
            </div>
          </div>

          {/* Right Column - Developer Portrait Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">

              {/* Outer Decorative Gradient Border */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-emerald-500/30 to-cyan-500/30 blur-xl opacity-75 animate-pulse-slow" />

              <div className="relative rounded-3xl glass-panel p-4 sm:p-5 border-emerald-500/30 overflow-hidden shadow-2xl">

                {/* Developer Image */}
                <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-slate-900">
                  <Image
                    src="/images/developer_portrait.png"
                    alt="Mohd Jahid Shaikh - Full Stack Web Developer & UI Strategist"
                    fill
                    priority
                    className="object-cover object-top hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" />

                  {/* Floating Metric Badge 1 */}
                  <div className="absolute top-4 left-4 bg-slate-950/85 backdrop-blur-md px-3.5 py-2 rounded-xl border border-emerald-500/30 flex items-center gap-2.5 shadow-lg">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                      <Zap className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs text-emerald-400 font-mono font-extrabold">Technology must serve business growth</div>
                    </div>
                  </div>

                  {/* Floating Metric Badge 2 */}
                  <div className="absolute bottom-4 right-4 bg-slate-950/85 backdrop-blur-md px-4 py-2.5 rounded-xl border border-emerald-500/30 flex items-center gap-3 shadow-xl">
                    <div className="w-9 h-9 rounded-xl bg-cyan-500/20 flex items-center justify-center text-cyan-400 font-bold">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">Mohd Jahid Shaikh</div>
                      
                    </div>
                  </div>
                </div>

                {/* Bottom Card Identity Footer */}
                <div className="mt-4 px-2 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-extrabold text-slate-900 dark:text-white">Web Solutions Partner</div>
                    <div className="text-xs text-slate-700 dark:text-slate-400 font-bold">Next.js • React • Node • Express</div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-500/15 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-xs font-bold border border-emerald-500/30">
                    Production Ready
                  </span>
                </div>

              </div>
            </div>
          </div>

        </div>

        {/* Stats Grid */}

      </div>
    </section>
  );
}
