"use client";
import { motion } from "motion/react";

const NODES = [
  { id: "Lex Fridman #420", x: 12, y: 22, size: 60 },
  { id: "transformer paper", x: 70, y: 14, size: 80 },
  { id: "ali abdaal · habits", x: 35, y: 40, size: 50 },
  { id: "swr docs", x: 82, y: 48, size: 70 },
  { id: "tiny housing thread", x: 22, y: 70, size: 55 },
  { id: "rauno → kbar", x: 58, y: 64, size: 65 },
  { id: "interaction studies", x: 88, y: 82, size: 75 },
  { id: "linear changelog", x: 44, y: 86, size: 55 },
];

const EDGES: [number, number][] = [
  [0,2],[1,3],[2,5],[3,5],[4,5],[5,6],[5,7],[2,4],[1,5],[0,4]
];

export function Constellation() {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
          <div>
            <p className="font-mono text-xs tracking-[0.3em] uppercase text-electric/80">03 / atlas</p>
            <h2 className="mt-4 font-display text-5xl md:text-6xl font-light tracking-tight leading-[1.05] max-w-xl">
              Your interests, <span className="italic text-electric text-glow">visible.</span>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md">
            Every save becomes a star. Brainery silently wires them together — you can finally <em>see</em> what you've been curious about.
          </p>
        </div>

        <div className="relative aspect-[16/9] rounded-2xl border border-border bg-card/40 backdrop-blur-xl overflow-hidden grain">
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 56" preserveAspectRatio="none">
            {EDGES.map(([a,b],i) => {
              const A = NODES[a], B = NODES[b];
              return (
                <motion.line
                  key={i}
                  x1={A.x} y1={A.y * 0.56} x2={B.x} y2={B.y * 0.56}
                  stroke="oklch(0.78 0.2 125 / 0.5)" strokeWidth="0.08"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: i * 0.08 }}
                />
              );
            })}
          </svg>
          {NODES.map((n, i) => (
            <motion.div
              key={i}
              style={{ left: `${n.x}%`, top: `${n.y}%`, width: n.size, height: n.size }}
              className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + i * 0.07, type: "spring", stiffness: 120 }}
            >
              <div className="absolute inset-0 rounded-full blur-xl opacity-60"
                   style={{ background: "radial-gradient(circle, var(--glow), transparent 70%)" }} />
              <div className="relative w-3 h-3 rounded-full bg-electric shadow-[0_0_20px_var(--glow)]" />
              <span className="absolute top-full mt-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground whitespace-nowrap">{n.id}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
