import FeaturedWork from "@/components/FeaturedWork";
import PageShell from "@/components/PageShell";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Featured Case Studies & Solution Outcomes", "Featured case studies and solution outcomes.", "/work");
export default function WorkPage() { return <PageShell><FeaturedWork /></PageShell>; }
