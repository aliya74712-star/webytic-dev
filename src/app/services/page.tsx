import Services from "@/components/Services";
import PageShell from "@/components/PageShell";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Web Development Services", "Business websites, high-converting landing pages, custom web applications, and website redesigns.", "/services");
export default function ServicesPage() { return <PageShell><Services /></PageShell>; }
