"use client";
import { motion } from "motion/react";
import { Search, Sparkles } from "lucide-react";

const RESULTS = [
  { tag: "N", title: "Notion AI — The AI workspace", url: "notion.so/product/ai", color: "#ffffff" },
  { tag: "Y", title: "How I Use ChatGPT Daily", url: "youtube.com/watch?v=…", color: "#FF0033" },
  { tag: "in", title: "10 AI Tools That Save Me Hours", url: "linkedin.com/pulse/ai-tools", color: "#0A66C2" },
  { tag: "🜲", title: "Best AI Tools Directory", url: "futurepedia.io", color: "#A259FF" },
];

export function RecallSection() {
  return (
    <section id="try" className="relative py-32 px-6">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="relative max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="font-mono text-xs tracking-[0.3em] uppercase text-electric/80">02 / recall</p>
            <h2 className="mt-4 font-display text-5xl md:text-6xl font-light tracking-tight leading-[1.05]">
              Ask your brain.<br/>
              <span className="italic text-electric text-glow">It answers.</span>
            </h2>
            <p className="mt-6 text-muted-foreground text-lg leading-relaxed">
              Forget folders. Forget tags. Type the half-memory you still have —
              Brainery semantically threads through every link you ever saved and
              returns the one you meant.
            </p>
            <ul className="mt-8 space-y-3 font-mono text-sm text-muted-foreground">
              <li className="flex items-center gap-3"><span className="w-1 h-1 rounded-full bg-electric" /> Vector recall across 50k+ saved links</li>
              <li className="flex items-center gap-3"><span className="w-1 h-1 rounded-full bg-electric" /> Asks back when intent is fuzzy</li>
              <li className="flex items-center gap-3"><span className="w-1 h-1 rounded-full bg-electric" /> Cites the original tab, every time</li>
            </ul>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8 }}
            className="relative rounded-xl border border-border bg-card backdrop-blur-xl p-5 shadow-[var(--shadow-soft)]"
          >
            <div className="absolute -inset-px rounded-xl opacity-40 blur-2xl -z-10"
                 style={{ background: "var(--gradient-aurora)" }} />
            <div className="flex items-center gap-3 rounded-lg border border-border bg-background/60 px-4 py-3">
              <Search className="w-4 h-4 text-electric" />
              <span className="text-sm">best AI tools for productivity</span>
              <Sparkles className="w-3.5 h-3.5 text-electric ml-auto animate-pulse" />
            </div>
            <p className="mt-5 font-mono text-[10px] tracking-[0.3em] uppercase text-muted-foreground">Top Results</p>
            <div className="mt-3 space-y-2">
              {RESULTS.map((r, i) => (
                <motion.a key={i} href="#"
                  initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }} transition={{ delay: 0.1 + i * 0.08 }}
                  className="group flex items-center gap-3 rounded-lg border border-transparent hover:border-border hover:bg-background/40 px-3 py-2.5 transition"
                >
                  <span className="w-8 h-8 rounded-md flex items-center justify-center text-xs font-bold border"
                        style={{ color: r.color, borderColor: `${r.color}55`, background: `${r.color}11` }}>
                    {r.tag}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm truncate group-hover:text-electric transition">{r.title}</div>
                    <div className="text-[11px] font-mono text-muted-foreground truncate">{r.url}</div>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
