import FAQ from "@/components/FAQ";
import PageShell from "@/components/PageShell";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Frequently Asked Questions", "Questions about project timelines, redesigns, collaboration, maintenance, hosting, and domains.", "/faq");
export default function FaqPage() { return <PageShell><FAQ /></PageShell>; }
