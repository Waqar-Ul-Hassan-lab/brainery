"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import {
  Twitter, Youtube, Linkedin, Instagram, Github, Globe, Link as LinkIcon,
  BookOpen, Figma, Music, Mail, MessageCircle,
} from "lucide-react";

const ICONS = [
  { Icon: Twitter,       color: "#1DA1F2", angle: -160 },
  { Icon: Youtube,       color: "#FF0033", angle: -120 },
  { Icon: Linkedin,      color: "#0A66C2", angle:  -80 },
  { Icon: Instagram,     color: "#E1306C", angle:  -40 },
  { Icon: Github,        color: "#ffffff", angle:    0 },
  { Icon: Figma,         color: "#A259FF", angle:   40 },
  { Icon: Music,         color: "#1DB954", angle:   80 },
  { Icon: BookOpen,      color: "#F7B500", angle:  120 },
  { Icon: MessageCircle, color: "#25D366", angle:  160 },
  { Icon: Globe,         color: "#60a5fa", angle:  200 },
  { Icon: Mail,          color: "#EA4335", angle: -200 },
  { Icon: LinkIcon,      color: "#22d3ee", angle:  -10 },
];

export function BrainScrollScene() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 30, mass: 0.4 });

  // 0 -> halves apart, 0.5 -> ingesting icons, 1 -> fully merged & glowing
  const leftX  = useTransform(p, [0, 0.55, 1], ["-22vw", "-1vw", "0vw"]);
  const rightX = useTransform(p, [0, 0.55, 1], [ "22vw",  "1vw", "0vw"]);
  const seamGlow = useTransform(p, [0.4, 0.7, 1], [0, 0.7, 1]);
  const seamScale = useTransform(p, [0.4, 0.7, 1], [0.6, 1.2, 1.6]);
  const iconsProgress = useTransform(p, [0.15, 0.65], [0, 1]);
  const sceneScale = useTransform(p, [0, 0.5, 1], [0.95, 1.02, 1]);

  return (
    <section ref={ref} className="relative h-[320vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* atmospheric layers */}
        <div className="absolute inset-0 grid-bg opacity-30" />
        <motion.div
          style={{ opacity: seamGlow }}
          className="absolute inset-0 grain"
        />
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />

        {/* caption */}
        <div className="absolute top-12 left-1/2 -translate-x-1/2 text-center z-20 px-6">
          <p className="font-mono text-xs tracking-[0.3em] text-electric/80 uppercase">Scroll the synapse</p>
          <h2 className="mt-3 font-display text-4xl md:text-6xl font-light tracking-tight">
            Every link you save <span className="text-electric text-glow">becomes a neuron</span>
          </h2>
        </div>

        <motion.div style={{ scale: sceneScale }} className="absolute inset-0 flex items-center justify-center">
          <div className="relative w-[min(92vw,1100px)] aspect-[2/1] flex items-center justify-center">

            {/* seam glow */}
            <motion.div
              style={{ opacity: seamGlow, scale: seamScale }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[220px] h-[220px] rounded-full"
            >
              <div className="absolute inset-0 rounded-full blur-3xl"
                   style={{ background: "radial-gradient(circle, var(--glow), transparent 60%)" }} />
              <div className="absolute inset-10 rounded-full blur-2xl animate-pulse-glow"
                   style={{ background: "radial-gradient(circle, white, transparent 70%)" }} />
            </motion.div>

            {/* left half */}
            <motion.img
              src="/assets/brain-left.png"
              alt=""
              style={{ x: leftX }}
              className="absolute left-1/2 -translate-x-full top-1/2 -translate-y-1/2 h-[78%] w-auto select-none pointer-events-none"
              draggable={false}
            />
            {/* right half */}
            <motion.img
              src="/assets/brain-right.png"
              alt=""
              style={{ x: rightX }}
              className="absolute left-1/2 top-1/2 -translate-y-1/2 h-[78%] w-auto select-none pointer-events-none"
              draggable={false}
            />

            {/* orbiting icons */}
            {ICONS.map(({ Icon, color, angle }, i) => {
              const delay = i / ICONS.length;
              const t = useTransform(iconsProgress, (v) => Math.max(0, Math.min(1, (v - delay * 0.3) / 0.7)));
              const r = useTransform(t, [0, 1], [320, 0]);
              const x = useTransform(t, (v) => Math.cos((angle * Math.PI) / 180) * (320 - v * 320));
              const y = useTransform(t, (v) => Math.sin((angle * Math.PI) / 180) * (320 - v * 320));
              const op = useTransform(t, [0, 0.2, 0.85, 1], [0, 1, 1, 0]);
              const sc = useTransform(t, [0, 1], [1.1, 0.4]);
              return (
                <motion.div
                  key={i}
                  style={{ x, y, opacity: op, scale: sc }}
                  className="absolute left-1/2 top-1/2 -ml-5 -mt-5 w-10 h-10 rounded-xl flex items-center justify-center backdrop-blur-md border"
                  // eslint-disable-next-line react/forbid-dom-props
                >
                  <div className="absolute inset-0 rounded-xl"
                       style={{ background: `${color}22`, borderColor: `${color}55`, boxShadow: `0 0 24px ${color}66` }} />
                  <Icon className="w-5 h-5 relative" style={{ color }} />
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-[0.4em] text-muted-foreground uppercase">
          ↓ keep scrolling
        </div>
      </div>
    </section>
  );
}
