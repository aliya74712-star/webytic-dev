"use client";

import React, { useState } from "react";
import Link from "next/link";
import { SERVICES_DATA, INCLUDED_SERVICES_LIST, Service } from "@/lib/servicesData";
import { Briefcase, Zap, Code2, RefreshCw, TrendingUp, CheckCircle2, Clock, ShieldCheck, ArrowRight, X, Info } from "lucide-react";

export default function Services() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [showInclusionsModal, setShowInclusionsModal] = useState<boolean>(false);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Briefcase": return Briefcase;
      case "Zap": return Zap;
      case "Code2": return Code2;
      case "RefreshCw": return RefreshCw;
      case "TrendingUp": return TrendingUp;
      default: return Briefcase;
    }
  };

  return (
    <section id="services" className="py-24 bg-white/30 dark:bg-slate-900/30 border-y border-slate-200 dark:border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs uppercase font-mono font-bold text-emerald-700 dark:text-emerald-400 tracking-widest px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
            High-Impact Offerings
          </div>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Tailored Web Solutions For Growing Businesses
          </h1>
          <p className="text-slate-800 dark:text-slate-300 text-base sm:text-lg font-medium">
            No cookie-cutter templates. Every project is built from scratch with Next.js and Tailwind CSS for speed, elegance, and maximum client acquisition.
          </p>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service) => {
            const Icon = getIcon(service.iconName);
            return (
              <div
                key={service.id}
                className="glass-panel p-8 rounded-3xl border-card-border hover:border-emerald-500/40 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="space-y-6">
                  {/* Service Icon & Timeline Badge */}
                  <div className="flex items-center justify-between">
                    <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-700 dark:text-emerald-400 group-hover:bg-emerald-500 group-hover:text-slate-950 transition-all duration-300">
                      <Icon className="w-7 h-7" />
                    </div>
                    {/* <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-slate-200 text-xs font-mono font-extrabold border border-slate-300 dark:border-slate-700">
                      <Clock className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>{service.timeline}</span>
                    </div> */}
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2">
                    <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm font-extrabold text-emerald-700 dark:text-emerald-400">
                      {service.headline}
                    </p>
                    <p className="text-sm text-slate-800 dark:text-slate-300 font-medium leading-relaxed pt-1">
                      {service.description}
                    </p>
                  </div>

                  {/* Deliverables Preview */}
                  <div className="space-y-2 pt-2">
                    <div className="text-xs font-mono font-bold uppercase text-slate-700 dark:text-slate-400 tracking-wider">
                      Key Deliverables:
                    </div>
                    <div className="space-y-1.5">
                      {service.deliverables.slice(0, 4).map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-200">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Action */}
                <div className="pt-6 mt-6 border-t border-slate-300 dark:border-slate-700/60">
                  <button
                    onClick={() => setSelectedService(service)}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 dark:bg-slate-800 dark:hover:bg-emerald-500/20 dark:text-white hover:text-emerald-700 dark:hover:text-emerald-400 font-bold text-sm border border-slate-300 dark:border-slate-700 hover:border-emerald-500/40 transition-all duration-200"
                  >
                    <span>View Service Scope</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>

        {/* What Is Included Banner */}
        <div className="mt-16 glass-panel p-8 rounded-3xl border-emerald-500/30 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-sm">
              <ShieldCheck className="w-5 h-5" />
              <span>Full Standard Package Inclusion</span>
            </div>
            <h3 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">
              What Is Included In Every Single Web Solution?
            </h3>
            <p className="text-sm text-slate-800 dark:text-slate-300 font-medium max-w-xl">
             The technical foundation, deployment support, and post-launch assistance you need to launch with confidence.
            </p>
          </div>

          <button
            onClick={() => setShowInclusionsModal(true)}
            className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-sm shadow-lg hover:from-emerald-400 hover:to-teal-400 transition-all flex-shrink-0 flex items-center gap-2"
          >
            <Info className="w-4 h-4 stroke-[2.5]" />
            <span>Explore 14 Included Standards</span>
          </button>
        </div>

      </div>

      {/* Service Scope Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl glass-modal rounded-3xl border-emerald-500/30 p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto">

            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400 uppercase">
                  Service Scope 
                </span>
                <h3 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
                  {selectedService.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedService(null)}
                className="p-2 rounded-xl glass-panel text-slate-700 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <p className="text-sm text-slate-800 dark:text-slate-300 font-medium leading-relaxed">
              {selectedService.description}
            </p>

            <div className="space-y-3">
              <h4 className="font-display font-bold text-base text-slate-900 dark:text-white">
                Ideal Client Profiles
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedService.idealFor.map((item, idx) => (
                  <span key={idx} className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-800 dark:text-emerald-400 text-xs font-bold border border-emerald-500/30">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-display font-bold text-base text-slate-900 dark:text-white">
                All Included Scope & Deliverables
              </h4>
              <div className="space-y-2">
                {selectedService.deliverables.map((del, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm text-slate-800 dark:text-slate-200 font-bold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                    <span>{del}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-300 dark:border-card-border flex items-center justify-between">
              <Link
                href="/contact"
                onClick={() => setSelectedService(null)}
                className="px-6 py-3 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm hover:bg-emerald-400 transition-all"
              >
                Request Proposal For This Service
              </Link>
              <button
                onClick={() => setSelectedService(null)}
                className="text-xs text-slate-700 dark:text-slate-400 font-bold hover:text-slate-950 dark:hover:text-white"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

      {/* 14 Inclusions Modal */}
      {showInclusionsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-3xl glass-modal rounded-3xl border-emerald-500/30 p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto">

            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400 uppercase">
                  Built Into Every Project
                </span>
                <h3 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
               14 technical essentials built into your project from development to deployment.
                </h3>
              </div>
              <button
                onClick={() => setShowInclusionsModal(false)}
                className="p-2 rounded-xl glass-panel text-slate-700 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {INCLUDED_SERVICES_LIST.map((item, index) => (
                <div key={index} className="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 flex items-center gap-3">
                  <div className="w-7 h-7 rounded-lg bg-emerald-500/15 flex items-center justify-center text-emerald-700 dark:text-emerald-400 text-xs font-mono font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <div className="text-xs text-slate-900 dark:text-slate-200 font-extrabold">{item.name}</div>
                    <div className="text-[10px] text-emerald-700 dark:text-emerald-400 font-mono font-bold">{item.category}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-300 dark:border-card-border text-center">
              <button
                onClick={() => setShowInclusionsModal(false)}
                className="px-6 py-2.5 rounded-xl glass-panel text-slate-800 dark:text-slate-200 text-sm font-bold hover:text-slate-950 dark:hover:text-white"
              >
                Got It
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
