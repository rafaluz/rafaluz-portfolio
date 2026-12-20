"use client";

import { useRef, type ReactNode } from "react";

/**
 * Fundo pontilhado que acende ao redor do mouse.
 * Todo elemento filho com a classe "glow-card" também acende sua borda e o interior.
 */
export default function Spotlight({ children, className = "", id }: { children: ReactNode; className?: string; id?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  function onMove(e: React.PointerEvent) {
    const el = ref.current;
    if (!el || e.pointerType === "touch") return;
    const { clientX, clientY } = e;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const box = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${clientX - box.left}px`);
      el.style.setProperty("--my", `${clientY - box.top}px`);
      el.querySelectorAll<HTMLElement>(".glow-card").forEach((card) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--cx", `${clientX - r.left}px`);
        card.style.setProperty("--cy", `${clientY - r.top}px`);
      });
    });
  }

  function onLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--mx", "-1000px");
    el.style.setProperty("--my", "-1000px");
    el.querySelectorAll<HTMLElement>(".glow-card").forEach((card) => {
      card.style.setProperty("--cx", "-500px");
      card.style.setProperty("--cy", "-500px");
    });
  }

  return (
    <section id={id} ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} className={`spotlight ${className}`}>
      <div className="dots" aria-hidden />
      <div className="dots-lit" aria-hidden />
      <div className="glow" aria-hidden />
      <div className="relative">{children}</div>
    </section>
  );
}

export function hexToRgb(hex: string) {
  const n = parseInt(hex.replace("#", ""), 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
}
