"use client";
import { motion } from "motion/react";
import { ArrowRight, Download } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 0.45, scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] max-w-[90vw] aspect-square"
      >
        <img src="/assets/brain-full.png" alt="" className="w-full h-full object-contain animate-float" />
      </motion.div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-electric/30 bg-electric/5 backdrop-blur-sm mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-electric animate-pulse" />
          <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-electric/90">v1 · early access</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.9 }}
          className="font-display font-light text-6xl md:text-8xl tracking-tighter leading-[0.95]"
        >
          The web,<br />
          <span className="text-electric text-glow italic">remembered</span>.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }}
          className="mt-8 text-lg md:text-xl text-muted-foreground max-w-xl mx-auto leading-relaxed"
        >
          Brainery is a second brain that swallows your links, threads, papers and
          videos — then hands them back the moment you ask.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75 }}
          className="mt-10 flex flex-wrap gap-3 justify-center"
        >
          <a href="#try" className="group relative px-6 py-3 rounded-full bg-electric text-primary-foreground font-medium overflow-hidden">
            <span className="relative z-10 flex items-center gap-2">Open your brain <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" /></span>
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition" style={{ boxShadow: "var(--shadow-glow)" }} />
          </a>
          <a href="#extension" className="px-6 py-3 rounded-full border border-border bg-card/40 backdrop-blur-md hover:border-electric/60 transition flex items-center gap-2">
            <Download className="w-4 h-4" /> Get the extension
          </a>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-0 right-0 flex justify-between px-8 font-mono text-[10px] tracking-[0.3em] uppercase text-muted-foreground">
        <span>01 / synapse</span><span>est. 2026</span>
      </div>
    </section>
  );
}
