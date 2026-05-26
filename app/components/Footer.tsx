"use client";
export function Footer() {
  return (
    <footer className="relative border-t border-border py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-wrap items-end justify-between gap-6">
        <div>
          <div className="font-display text-4xl tracking-tighter">brainery<span className="text-electric">.</span></div>
          <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-muted-foreground mt-2">your second brain</p>
        </div>
        <div className="font-mono text-[11px] text-muted-foreground">
          © 2026 · made for tab hoarders.
        </div>
      </div>
    </footer>
  );
}
