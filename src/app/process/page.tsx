import Process from "@/components/Process";
import PageShell from "@/components/PageShell";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("A Clear Process, Built Around Your Business", "A clear, structured workflow from discovery to deployment and support.", "/process");
export default function ProcessPage() { return <PageShell><Process /></PageShell>; }
