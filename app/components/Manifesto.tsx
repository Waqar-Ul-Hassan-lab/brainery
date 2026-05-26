"use client";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

const LINES = [
  "We open 47 tabs.",
  "We close 46.",
  "We bookmark the 47th",
  "and never see it again.",
  "Brainery is the place",
  "those tabs go to live.",
];

export function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.2"] });

  return (
    <section ref={ref} className="relative py-40 px-6">
      <p className="font-mono text-xs tracking-[0.3em] uppercase text-electric/80 text-center mb-12">04 / manifesto</p>
      <div className="max-w-3xl mx-auto space-y-3 md:space-y-5">
        {LINES.map((line, i) => {
          const start = i / LINES.length;
          const end = (i + 1) / LINES.length;
          // eslint-disable-next-line react-hooks/rules-of-hooks
          const opacity = useTransform(scrollYProgress, [start, (start + end) / 2, end], [0.15, 1, 0.4]);
          // eslint-disable-next-line react-hooks/rules-of-hooks
          const y = useTransform(scrollYProgress, [start, end], [20, -10]);
          return (
            <motion.p
              key={i}
              style={{ opacity, y }}
              className={`font-display font-light tracking-tight leading-[1.1] text-4xl md:text-6xl ${i === 4 ? "italic text-electric text-glow" : ""}`}
            >
              {line}
            </motion.p>
          );
        })}
      </div>
    </section>
  );
}
