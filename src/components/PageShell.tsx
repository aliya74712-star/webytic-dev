import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen flex flex-col selection:bg-emerald-500 selection:text-slate-950">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Navbar />
      <main id="main-content" className="flex-grow pt-20">{children}</main>
      <Footer />
    </div>
  );
}
