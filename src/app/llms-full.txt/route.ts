import { PROJECTS_DATA } from "@/lib/projectsData";
import { SERVICES_DATA } from "@/lib/servicesData";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const projects = PROJECTS_DATA.map((project) => [
    `## ${project.title}`, project.clientType, project.tagline,
   
    `Technologies: ${project.technologies.join(", ")}`,
  ].join("\n")).join("\n\n");
  const services = SERVICES_DATA.map((service) => [
    `## ${service.title}`, service.headline, service.description,
    `Ideal For: ${service.idealFor.join(", ")}`, `Deliverables: ${service.deliverables.join("; ")}`,
  ].join("\n")).join("\n\n");
  const body = `# Mohd Jahid Shaikh Studio\n\nWebsite: ${siteUrl}\n\n# Services\n\n${services}\n\n# Featured Case Studies & Solution Outcomes\n\n${projects}\n\n# Public pages\n${siteUrl}/about\n${siteUrl}/why-me\n${siteUrl}/process\n${siteUrl}/tech-stack\n${siteUrl}/faq\n${siteUrl}/contact\n`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
