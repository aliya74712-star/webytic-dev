import Contact from "@/components/Contact";
import PageShell from "@/components/PageShell";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Ready To Transform Your Digital Presence?", "Discuss your project goals for a new business website, a high-converting landing page, or a complete redesign.", "/contact");
export default function ContactPage() { return <PageShell><Contact /></PageShell>; }
