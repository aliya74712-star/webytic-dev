import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const body = `# Mohd Jahid Shaikh Studio

Freelance Full Stack Web Developer building high-performance, business-focused digital solutions for growing businesses worldwide.

## About

Mohd Jahid Shaikh Studio specializes in custom web development focused on modern user experiences, responsive design, performance, business credibility, lead generation, and practical functionality.

Projects are built from scratch using modern web technologies rather than cookie-cutter templates.

## Core Services

- Business & Corporate Websites
- High-Converting Landing Pages
- Custom Full-Stack Web Applications
- Website Redesign & Modernization

## Technology

- React
- Next.js
- Tailwind CSS
- Node.js
- Express.js
- MongoDB

## Development Focus

- Business-focused web development
- Conversion-focused websites and landing pages
- Responsive user experiences
- Website performance optimization
- Technical and on-page SEO
- Full-stack web application development
- Production deployment
- Maintainable web architecture

## Detailed Information

For complete service descriptions, ideal client profiles, deliverables, project timelines, featured projects, and solution details:

${siteUrl}/llms-full.txt

## Website

- Home: ${siteUrl}/
- Featured Work: ${siteUrl}/work
- Services: ${siteUrl}/services
- Why Work With Me: ${siteUrl}/why-me
- Process: ${siteUrl}/process
- About: ${siteUrl}/about
- Technology Stack: ${siteUrl}/tech-stack
- FAQ: ${siteUrl}/faq
- Contact: ${siteUrl}/contact

## Contact

- Email: webytic@gmail.com
- GitHub: https://github.com/zahid7470
- LinkedIn: https://www.linkedin.com/in/mohd-jahid-shaikh-900351386
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}