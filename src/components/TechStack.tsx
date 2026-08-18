"use client";

import React, { useState } from "react";
import { Code2, Server, Search, Cloud, Wrench } from "lucide-react";

const STACK_CATEGORIES = [
  {
    id: "frontend",
    title: "Frontend Engineering",
    icon: Code2,
    skills: [
      { name: "Next.js (App Router)", level: "Production Standard", desc: "Server Components, Dynamic Routing, SSR/ISR" },
      { name: "React.js", level: "Core Framework", desc: "Custom Hooks, Context, Virtual DOM Optimization" },
      { name: "TypeScript", level: "Type Safety", desc: "Strict type interfaces & compile-time error prevention" },
      { name: "Tailwind CSS", level: "Design System", desc: "Custom utility configuration & luxury animations" },
      { name: "JavaScript (ES6+)", level: "Language", desc: "Async/Await, ES Modules, Functional concepts" },
      { name: "HTML5 / CSS3", level: "Foundational", desc: "Semantic tags, CSS Grid, Flexbox, Keyframe FX" }
    ]
  },
  {
    id: "backend",
    title: "Backend & Database",
    icon: Server,
    skills: [
      { name: "Node.js", level: "Runtime", desc: "High-performance event-driven server execution" },
      { name: "Express.js", level: "Framework", desc: "RESTful API routes, middleware, request handling" },
      { name: "REST API Development", level: "Architecture", desc: "Clean JSON contracts, status codes, error handling" },
      { name: "MongoDB & Mongoose", level: "Database", desc: "Document schemas, indexing, aggregations" },
      { name: "Auth (JWT & Sessions)", level: "Security", desc: "Secure token cookies, hashing, protected routes" },
      { name: "Server Logic", level: "Business Logic", desc: "Validation pipelines, webhook listeners, sanitization" }
    ]
  },
  {
    id: "seo",
    title: "SEO & Optimization",
    icon: Search,
    skills: [
      { name: "Technical SEO", level: "Audit Standard", desc: "Sitemap XML, Robots.txt, 301 redirects, canonicals" },
      { name: "On-Page SEO", level: "Content Structure", desc: "H1-H6 hierarchy, semantic HTML5, image alt tags" },
      { name: "Meta Tags & OpenGraph", level: "Social Cards", desc: "Dynamic title tags, social sharing preview cards" },
      { name: "Google Search Console", level: "Verification", desc: "Sitemap submission & indexing monitoring" },
      { name: "Google Analytics 4", level: "Telemetry", desc: "Event tracking & conversion funnel analytics" }
    ]
  },
  {
    id: "deployment",
    title: "Deployment Infrastructure",
    icon: Cloud,
    skills: [
      { name: "Vercel", level: "Primary Next.js", desc: "Edge functions, global CDN, automated CI/CD" },
      { name: "Render & Railway", level: "Backend Services", desc: "Containerized Node.js service hosting & databases" },
      { name: "Hostinger", level: "Domain & DNS", desc: "Custom domain pointing, SSL configuration, email setup" },
      { name: "SSL & Security", level: "HTTPS Standard", desc: "Encrypted connections & CORS header security" }
    ]
  },
  {
    id: "tools",
    title: "Tools & AI Workflow Stack",
    icon: Wrench,
    skills: [
      { name: "Git & GitHub", level: "Version Control", desc: "Feature branching, commit hygiene, PR reviews" },
      { name: "Postman", level: "API Testing", desc: "Endpoint verification, payload testing, environment vars" },
      { name: "VS Code & Antigravity", level: "IDE Environment", desc: "Advanced agentic coding & precision debugging" },
      { name: "ChatGPT / Gemini / Codex", level: "AI Productivity", desc: "AI-assisted pair programming & code auditing" }
    ]
  }
];

export default function TechStack() {
  const [activeTab, setActiveTab] = useState<string>("frontend");

  const currentCategory = STACK_CATEGORIES.find((c) => c.id === activeTab) || STACK_CATEGORIES[0];

  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs uppercase font-mono font-bold text-emerald-700 dark:text-emerald-400 tracking-widest px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
            Engineered Capability
          </div>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Modern Tech Stack & Technical Ecosystem
          </h1>
          <p className="text-slate-800 dark:text-slate-300 text-base sm:text-lg font-medium">
            Structured tech stack built around proven, production-grade tools for maximum performance and maintainability.
          </p>
        </div>

        {/* Category Selector Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
          {STACK_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-xs sm:text-sm font-extrabold transition-all duration-200 ${
                  isActive
                    ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 shadow-lg"
                    : "glass-panel text-slate-800 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800/60"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentCategory.skills.map((skill, idx) => (
            <div
              key={idx}
              className="glass-panel p-6 rounded-2xl border-card-border hover:border-emerald-500/40 transition-all duration-300 group"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                  {skill.name}
                </h3>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-800 dark:text-emerald-400 text-[11px] font-mono font-extrabold border border-emerald-500/30">
                  {skill.level}
                </span>
              </div>
              <p className="text-xs text-slate-800 dark:text-slate-300 font-semibold leading-relaxed">
                {skill.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
