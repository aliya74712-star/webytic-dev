import Hero from "@/components/Hero";
import TrustBanner from "@/components/TrustBanner";
import PageShell from "@/components/PageShell";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Mohd Jahid Shaikh | Full Stack Web Developer & Digital Solutions Partner",
  "Full-stack web solutions engineered for growing businesses, clinics, real estate companies, and startups.",
  "/",
);

export default function Home() {
  return (
    <PageShell>
        <Hero />
        <TrustBanner />
    </PageShell>
  );
}
