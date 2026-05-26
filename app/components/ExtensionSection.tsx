"use client";
import { motion } from "motion/react";
import { Download, Chrome, Check } from "lucide-react";
import { toast } from "sonner";

export function ExtensionSection() {
  const download = () => {
    fetch("/brainery-extension.zip")
      .then((res) => {
        if (!res.ok) throw new Error("Build the extension first: see /extension folder");
        return res.blob();
      })
      .then((blob) => {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "brainery-extension.zip";
        a.click();
        URL.revokeObjectURL(a.href);
      })
      .catch((err) => toast.error(err.message));
  };

  return (
    <section id="extension" className="relative py-32 px-6">
      <div className="max-w-5xl mx-auto rounded-3xl border border-border bg-card backdrop-blur-xl overflow-hidden relative">
        <div className="absolute -inset-px opacity-30 blur-3xl -z-10" style={{ background: "var(--gradient-aurora)" }} />

        <div className="grid md:grid-cols-[1.2fr_1fr] gap-12 p-10 md:p-14 items-center">
          <div>
            <p className="font-mono text-xs tracking-[0.3em] uppercase text-electric/80">05 / appendage</p>
            <h2 className="mt-4 font-display text-5xl md:text-6xl font-light tracking-tight leading-[1.05]">
              One click. <span className="italic text-electric text-glow">It's saved.</span>
            </h2>
            <p className="mt-6 text-muted-foreground text-lg leading-relaxed">
              The Brainery browser extension lives in your toolbar. Hit it, the page
              dissolves into your second brain. Search later with ⌘K from anywhere.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={download}
                className="group px-6 py-3 rounded-full bg-electric text-primary-foreground font-medium flex items-center gap-2 hover:shadow-[var(--shadow-glow)] transition">
                <Download className="w-4 h-4" /> Download .zip
              </button>
              <a href="https://chromewebstore.google.com" target="_blank" rel="noreferrer"
                className="px-6 py-3 rounded-full border border-border bg-background/40 backdrop-blur-md hover:border-electric/60 transition flex items-center gap-2">
                <Chrome className="w-4 h-4" /> Chrome Web Store
              </a>
            </div>

            <ol className="mt-8 space-y-2 font-mono text-xs text-muted-foreground">
              {["Unzip the download", "Open chrome://extensions", "Enable Developer mode", "Load unpacked → pick the folder"].map((s, i) => (
                <li key={i} className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded border border-electric/40 text-electric inline-flex items-center justify-center text-[10px]">{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -3 }} whileInView={{ opacity: 1, scale: 1, rotate: -3 }}
            viewport={{ once: true }} transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="rounded-2xl border border-border bg-background/70 backdrop-blur-xl p-5 shadow-[var(--shadow-soft)]">
              <div className="flex items-center gap-2 pb-3 border-b border-border">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-auto font-mono text-[10px] text-muted-foreground">brainery.popup</span>
              </div>
              <div className="pt-4">
                <div className="font-mono text-[10px] tracking-widest uppercase text-electric mb-2">current tab</div>
                <div className="text-sm truncate">21st.dev — components for designers</div>
                <div className="text-[11px] font-mono text-muted-foreground truncate">https://21st.dev</div>
                <button className="mt-4 w-full py-2.5 rounded-lg bg-electric text-primary-foreground text-sm font-medium flex items-center justify-center gap-2">
                  <Check className="w-4 h-4" /> Save to Brainery
                </button>
                <div className="mt-3 grid grid-cols-3 gap-2 font-mono text-[10px] text-muted-foreground">
                  <div className="rounded border border-border p-2 text-center">⌘K open</div>
                  <div className="rounded border border-border p-2 text-center">⌘S save</div>
                  <div className="rounded border border-border p-2 text-center">⌘/ recall</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
