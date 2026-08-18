"use client";

import React, { useState } from "react";
import Image from "next/image";
import { PROJECTS_DATA, Project } from "@/lib/projectsData";
import { ExternalLink, ArrowRight, CheckCircle2, TrendingUp, X, Sparkles, AlertCircle } from "lucide-react";

export default function FeaturedWork() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const categories = ["All", "Healthcare", "Real Estate", "Restaurant", "Gym", "Consulting"];

  const filteredProjects = selectedCategory === "All"
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter((p) => p.category === selectedCategory);

  return (
    <section id="work" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs uppercase font-mono font-bold text-emerald-700 dark:text-emerald-400 tracking-widest mb-3">
              <Sparkles className="w-4 h-4" />
              <span>Production Showcase</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Featured Case Studies & Solution Outcomes
            </h1>
            <p className="text-slate-800 dark:text-slate-300 text-base sm:text-lg mt-3 max-w-2xl font-medium">
              Every project is custom-engineered to solve actual business bottlenecks and drive verifiable revenue growth.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 bg-slate-200/80 dark:bg-slate-900/60 p-1.5 rounded-2xl border border-slate-300 dark:border-slate-700/50 backdrop-blur-md">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all duration-200 ${selectedCategory === cat
                    ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 shadow-md"
                    : "text-slate-800 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white hover:bg-slate-300/60 dark:hover:bg-slate-800/60"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="glass-panel rounded-3xl overflow-hidden border-card-border hover:border-emerald-500/40 transition-all duration-300 flex flex-col group hover:shadow-2xl"
            >
              {/* Image Header */}
              <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-slate-950">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />

                {/* Category Badge */}
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="px-3 py-1 rounded-full bg-slate-950/85 backdrop-blur-md border border-slate-700 text-emerald-400 text-xs font-mono font-bold">
                    {project.clientType}
                  </span>
                </div>

           
              </div>

              {/* Content Body */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-800 dark:text-slate-300 text-sm font-medium leading-relaxed">
                    {project.tagline}
                  </p>
                </div>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-2">
                  {project.technologies.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-slate-200 text-xs font-bold border border-slate-300 dark:border-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Card CTAs */}
                <div className="pt-4 border-t border-slate-300 dark:border-slate-700/60 flex items-center justify-between gap-4">
                

                  <div className="flex items-center gap-3">
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl glass-panel text-emerald-700 dark:text-emerald-400 hover:border-emerald-500/40 transition-colors"
                      title="Live Demo"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
