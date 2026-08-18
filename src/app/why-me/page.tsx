import WhyWorkWithMe from "@/components/WhyWorkWithMe";
import PageShell from "@/components/PageShell";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Why Businesses Choose to Work With Me", "Professional engineering, thoughtful design, and direct communication.", "/why-me");
export default function WhyMePage() { return <PageShell><WhyWorkWithMe /></PageShell>; }
