export interface Service {
  id: string;
  iconName: string;
  title: string;
  headline: string;
  description: string;
  idealFor: string[];
  deliverables: string[];
  timeline: string;
}

export const SERVICES_DATA: Service[] = [
  {
    id: "business-websites",
    iconName: "Briefcase",
    title: "Business & Corporate Websites",
    headline:
      "Modern, conversion-focused websites built to establish credibility and generate business.",
    description:
      "I build custom business websites that combine polished UI, responsive experiences, performance, and the functionality your business needs to turn visitors into enquiries and customers.",
    idealFor: [
      "Local Businesses",
      "Real Estate Agencies",
      "Medical Clinics",
      "Consultants & Coaches"
    ],
    deliverables: [
      "Custom React / Next.js Development",
      "Fully Responsive Design",
      "Technical & On-Page SEO",
      "Google Analytics & Search Console Setup",
      "Domain & Production Deployment",
      "SSL & Security Best Practices",
      "XML Sitemap & Robots.txt",
      "14 Days Post-Launch Technical Support"
    ],
    timeline: "2 to 3 Weeks"
  },
  {
    id: "landing-pages",
    iconName: "Zap",
    title: "High-Converting Landing Pages",
    headline:
      "Focused landing pages designed to turn campaigns and traffic into measurable leads.",
    description:
      "I create fast, focused landing pages for campaigns, products, and services with clear messaging, strong calls-to-action, responsive UX, and conversion-focused layouts.",
    idealFor: [
      "Startups",
      "Ad Campaigns",
      "Product Launches",
      "Lead Generation"
    ],
    deliverables: [
      "Conversion-Focused UI & Layout",
      "Performance Optimization",
      "Interactive Lead Forms & Validation",
      " Email Integration",
      "Basic Google Tag Manager & Event Tracking",
      "Google Analytics & Search Console Setup",
      "Mobile-First Optimization",
      "14 Days Post-Launch Support"
    ],
    timeline: "1 to 2 Weeks"
  },
  {
    id: "custom-web-apps",
    iconName: "Code2",
    title: "Custom Full-Stack Web Applications",
    headline:
      "Custom web applications built around your business workflows and requirements.",
    description:
      "I build full-stack applications ranging from SaaS platforms and booking systems to client portals and internal business tools, using modern frontend, backend, and database architecture.",
    idealFor: [
      "SaaS Startups",
      "Booking Platforms",
      "Client Portals",
      "Internal Business Tools"
    ],
    deliverables: [
      "React / Next.js Frontend",
      "Node.js / Express REST APIs",
      "MongoDB Database Architecture",
      "Authentication & Authorization",
      "Third-Party API Integrations",
      "Cloud Deployment",
      "Clean & Maintainable Architecture",
      "Google Analytics & Search Console Setup",
      "API Documentation",
      "14 Days Post-Launch Technical Support"
    ],
    timeline: "3 to 5 Weeks"
  },
  {
    id: "website-redesign",
    iconName: "RefreshCw",
    title: "Website Redesign & Modernization",
    headline:
      "Turn outdated websites into modern, fast, and conversion-focused digital experiences.",
    description:
      "I redesign outdated websites with modern UI, responsive UX, cleaner architecture, and performance improvements while preserving important SEO assets and existing business content.",
    idealFor: [
      "Outdated Websites",
      "Slow-Loading Platforms",
      "Rebranding Companies"
    ],
    deliverables: [
      "Complete UI / UX Redesign",
      "SEO-Preserving 301 Redirect Strategy",
      "Performance Optimization",
      "Mobile UX Improvement",
      "Modern Component Architecture",
      "Existing Content & URL Preservation",
      "Production Deployment",
      "14 Days Post-Launch Support"
    ],
    timeline: "2 to 3 Weeks"
  }
];

export const INCLUDED_SERVICES_LIST = [
  { name: "Responsive Design for Mobile, Tablet & Desktop", category: "UX/UI" },

  { name: "Technical & On-Page SEO Setup", category: "SEO" },

  { name: "Performance Optimization & Lighthouse Tuning", category: "Speed" },

  { name: "Google Analytics 4 Setup", category: "Analytics" },

  { name: "Google Search Console Setup", category: "SEO" },

  { name: "Production Hosting & Deployment Assistance", category: "Deployment" },

  { name: "Domain & DNS Configuration Guidance", category: "Deployment" },

  { name: "SSL & HTTPS Configuration", category: "Security" },

  { name: "XML Sitemap & Robots.txt Setup", category: "SEO" },

  { name: "Security Best Practices", category: "Security" },

  { name: "14 Days Post-Launch Technical Support", category: "Support" },

  { name: "Post-Launch Bug Fixes for Project-Related Issues", category: "Support" },

  { name: "Production Handoff & Deployment Documentation", category: "Deployment" },

  { name: "Basic Content Management Guidance", category: "Support" }
];
