import TechStack from "@/components/TechStack";
import PageShell from "@/components/PageShell";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Modern Technologies, Built for Scale", "The modern technology stack used for web development projects.", "/tech-stack");
export default function TechStackPage() { return <PageShell><TechStack /></PageShell>; }
