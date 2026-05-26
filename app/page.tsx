"use client";

import { Hero } from "@/components/Hero";
import { BrainScrollScene } from "@/components/BrainScrollScene";
import { RecallSection } from "@/components/RecallSection";
import { Constellation } from "@/components/Constellation";
import { Manifesto } from "@/components/Manifesto";
import { ExtensionSection } from "@/components/ExtensionSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <nav className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 md:px-10 py-5 backdrop-blur-md bg-background/40 border-b border-border/40">
        <div className="font-display text-xl tracking-tighter">brainery<span className="text-electric">.</span></div>
        <div className="hidden md:flex items-center gap-7 font-mono text-[11px] tracking-[0.2em] uppercase text-muted-foreground">
          <a href="#try" className="hover:text-foreground transition">Recall</a>
          <a href="#extension" className="hover:text-foreground transition">Extension</a>
        </div>
        <a href="#extension" className="text-xs font-mono uppercase tracking-widest px-3 py-1.5 rounded-full border border-electric/50 text-electric hover:bg-electric/10 transition">Install</a>
      </nav>

      <Hero />
      <BrainScrollScene />
      <RecallSection />
      <Constellation />
      <Manifesto />
      <ExtensionSection />
      <Footer />
    </main>
  );
}
