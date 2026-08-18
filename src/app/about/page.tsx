import About from "@/components/About";
import PageShell from "@/components/PageShell";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("A Web Developer Who Thinks Like A Business Partner", "Mohd Jahid Shaikh is a Full Stack Web Developer with 2.5+ years of web development experience.", "/about");
export default function AboutPage() { return <PageShell><About /></PageShell>; }
