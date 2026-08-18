"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, Code2, ShieldCheck } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-100 dark:bg-slate-950 border-t border-slate-300 dark:border-card-border py-12 relative text-slate-700 dark:text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pb-8 border-b border-slate-300 dark:border-slate-700/60">
          
          {/* Studio Brand */}
          <div className="md:col-span-5 space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center text-slate-950 font-bold">
                <Code2 className="w-4 h-4 stroke-[2.5]" />
              </div>
              <span className="font-display font-extrabold text-lg text-slate-900 dark:text-white">
                Webytic
              </span>
            </div>
            <p className="text-xs text-slate-700 dark:text-slate-400 max-w-sm font-semibold">
              Full Stack Web Developer crafting high-performance, business-focused digital web solutions for growing companies worldwide.
            </p>
          </div>

          {/* Quick Nav Links */}
          <div className="md:col-span-5 flex flex-wrap gap-6 text-xs font-extrabold text-slate-800 dark:text-slate-200">
            <Link href="/work" className="hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors">Featured Work</Link>
            <Link href="/services" className="hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors">Services</Link>
            <Link href="/why-me" className="hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors">Why Work With Me</Link>
            <Link href="/process" className="hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors">7-Step Process</Link>
            <Link href="/about" className="hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors">About Developer</Link>
            <Link href="/faq" className="hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors">FAQ</Link>
            <Link href="/contact" className="hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors">Contact</Link>
          </div>

          {/* Back to Top */}
          <div className="md:col-span-2 flex justify-start md:justify-end">
            <button
              onClick={scrollToTop}
              className="p-3 rounded-xl glass-panel text-slate-800 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white hover:border-emerald-500/40 transition-all flex items-center gap-2 text-xs font-extrabold"
              title="Back to top"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
            </button>
          </div>

        </div>

        {/* Bottom Credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-700 dark:text-slate-400 font-bold gap-4">
          <div>
            © {new Date().getFullYear()} Webytic. All rights reserved. Production-grade agency portfolio.
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
            <span>Built with Next.js 14, Tailwind CSS & Framer Motion</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
