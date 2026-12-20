"use client";

import Image from "next/image";
import { useRef, type ReactNode } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion";
import { BarChart3, BookOpen, Database, GraduationCap, LayoutTemplate, ScanEye, Server, Terminal, type LucideIcon } from "lucide-react";
import { personas as personasPt, type Persona } from "@/data/profile";
import { useContent } from "@/i18n/content";
import type { UI } from "@/i18n/ui";
import { PhotoPlaceholder } from "./ui";

const STEP = 360 / personasPt.length;
const ease = [0.22, 1, 0.36, 1] as const;

const icons: Record<string, LucideIcon> = {
  professor: GraduationCap,
  backend: Server,
  frontend: LayoutTemplate,
  dados: BarChart3,
  visao: ScanEye,
};

/* ---------- peças decorativas ---------- */

function Float({ children, className, delay = 0 }: { children: ReactNode; className: string; delay?: number }) {
  return (
    <motion.div
      className={`absolute ${className}`}
      initial={{ opacity: 0, y: 14, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.95, transition: { duration: 0.2 } }}
      transition={{ duration: 0.5, ease, delay: 0.25 + delay }}
    >
      <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 4.5 + delay * 2, repeat: Infinity, ease: "easeInOut" }}>
        {children}
      </motion.div>
    </motion.div>
  );
}

function Chip({ color, icon: Icon, children }: { color: string; icon?: LucideIcon; children: ReactNode }) {
  return (
    <div
      className="flex items-center gap-1.5 whitespace-nowrap rounded-full border bg-[#0b0e14]/80 px-3 py-1.5 text-[11px] font-medium text-white/85 shadow-lg shadow-black/40 backdrop-blur-md"
      style={{ borderColor: `${color}55` }}
    >
      {Icon ? <Icon className="size-3.5" style={{ color }} /> : <span className="size-1.5 rounded-full" style={{ background: color }} />}
      {children}
    </div>
  );
}

function Card({ color, children, className = "" }: { color: string; children: ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-xl border bg-[#0b0e14]/85 p-2.5 shadow-xl shadow-black/50 backdrop-blur-md ${className}`}
      style={{ borderColor: `${color}40` }}
    >
      {children}
    </div>
  );
}

function Decor({ persona, d }: { persona: Persona; d: UI["hero"]["decor"] }) {
  const c = persona.color;
  switch (persona.id) {
    case "professor":
      return (
        <>
          <Float className="left-[0%] top-[30%]">
            <Chip color={c} icon={GraduationCap}>{d.phd}</Chip>
          </Float>
          <Float className="right-[0%] top-[38%]" delay={0.12}>
            <Chip color={c} icon={BookOpen}>{d.pubs}</Chip>
          </Float>
        </>
      );
    case "backend":
      return (
        <>
          <Float className="left-[-2%] top-[29%]">
            <Card color={c} className="w-[150px] font-mono text-[9.5px] leading-relaxed sm:w-[170px]">
              <div className="mb-1 flex items-center gap-1 text-white/40">
                <Terminal className="size-3" /> bash
              </div>
              <p className="text-white/70">
                <span style={{ color: c }}>$</span> docker compose up -d
              </p>
              <p className="text-white/45">✔ api   running :8000</p>
              <p className="text-white/45">
                GET /api/v1/ <span style={{ color: c }}>200</span>
              </p>
            </Card>
          </Float>
          <Float className="right-[1%] top-[37%]" delay={0.12}>
            <Chip color={c} icon={Database}>PostgreSQL</Chip>
          </Float>
        </>
      );
    case "frontend":
      return (
        <>
          <Float className="right-[-2%] top-[31%]">
            <Card color={c} className="w-[130px] sm:w-[150px]">
              <div className="mb-1.5 flex gap-1">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="size-1.5 rounded-full bg-white/20" />
                ))}
              </div>
              <div className="h-2 w-3/5 rounded" style={{ background: `${c}aa` }} />
              <div className="mt-1.5 h-1.5 w-4/5 rounded bg-white/15" />
              <div className="mt-2 grid grid-cols-3 gap-1">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="h-5 rounded bg-white/[0.07]" />
                ))}
              </div>
            </Card>
          </Float>
          <Float className="left-[1%] top-[36%]" delay={0.12}>
            <Chip color={c}>React · Tailwind</Chip>
          </Float>
        </>
      );
    case "dados":
      return (
        <>
          <Float className="right-[-2%] top-[29%]">
            <Card color={c} className="w-[130px] sm:w-[150px]">
              <p className="text-[9.5px] text-white/45">{d.incidents}</p>
              <svg viewBox="0 0 100 44" className="mt-1 w-full">
                {[18, 26, 22, 34, 30, 40].map((h, i) => (
                  <rect key={i} x={4 + i * 16} y={44 - h} width="10" height={h} rx="2" fill={c} opacity={0.35 + i * 0.1} />
                ))}
                <polyline points="9,30 25,22 41,26 57,13 73,17 89,6" fill="none" stroke="white" strokeOpacity="0.7" strokeWidth="1.5" />
              </svg>
            </Card>
          </Float>
          <Float className="left-[0%] top-[38%]" delay={0.12}>
            <Chip color={c}>{d.r2}</Chip>
          </Float>
        </>
      );
    case "visao":
      return (
        <>
          {/* bounding box no rosto */}
          <motion.div
            className="absolute left-[40.5%] top-[8%] h-[23%] w-[19%] rounded-[3px] border-2"
            style={{ borderColor: c }}
            initial={{ opacity: 0, scale: 1.25 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            transition={{ duration: 0.45, ease, delay: 0.35 }}
          >
            <span className="absolute -top-[18px] left-[-2px] rounded-t px-1.5 py-px font-mono text-[9.5px] font-semibold text-black" style={{ background: c }}>
              {d.face} 0.98
            </span>
          </motion.div>
          <Float className="right-[0%] top-[38%]" delay={0.15}>
            <Chip color={c}>YOLO · mAP50</Chip>
          </Float>
        </>
      );
    default:
      return null;
  }
}

/* ---------- palco ---------- */

function useParallax(x: MotionValue<number>, y: MotionValue<number>, depth: number) {
  return {
    x: useTransform(x, (v) => v * depth),
    y: useTransform(y, (v) => v * depth),
  };
}

export default function HeroStage({
  active,
  rotation,
  onSelect,
}: {
  active: number;
  rotation: number;
  onSelect: (i: number) => void;
}) {
  const { t, personas } = useContent();
  const p = personas[active];
  const ref = useRef<HTMLDivElement>(null);
  const mx = useSpring(useMotionValue(0), { stiffness: 80, damping: 18 });
  const my = useSpring(useMotionValue(0), { stiffness: 80, damping: 18 });
  const back = useParallax(mx, my, 6);
  const mid = useParallax(mx, my, 12);
  const front = useParallax(mx, my, -18);

  function onMove(e: React.PointerEvent) {
    if (e.pointerType === "touch" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 2);
    my.set(((e.clientY - r.top) / r.height - 0.5) * 2);
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      className="relative aspect-square w-[min(90vw,540px)]"
    >
      {/* anel tracejado */}
      <motion.div
        aria-hidden
        className="absolute inset-[7%] rounded-full border border-dashed"
        animate={{ borderColor: `${p.color}40`, rotate: 360 }}
        transition={{ rotate: { duration: 90, repeat: Infinity, ease: "linear" }, borderColor: { duration: 0.6 } }}
      />

      {/* disco com brilho na cor do perfil */}
      <motion.div aria-hidden className="absolute inset-[21%]" style={back}>
        <motion.div
          className="absolute -inset-6 rounded-full blur-3xl"
          animate={{ backgroundColor: p.color, opacity: 0.28 }}
          transition={{ duration: 0.7 }}
        />
        <div
          className="absolute inset-0 rounded-full border transition-colors duration-700"
          style={{
            borderColor: `${p.color}66`,
            background: `radial-gradient(circle at 50% 35%, ${p.color}38, ${p.color}10 55%, #07090d 100%)`,
          }}
        />
      </motion.div>

      {/* retrato recortado (sai pelo topo do disco) */}
      <motion.div
        className="pointer-events-none absolute left-[17%] top-[3%] w-[66%]"
        style={{
          ...mid,
          maskImage: "linear-gradient(to bottom, #000 68%, transparent 94%)",
          WebkitMaskImage: "linear-gradient(to bottom, #000 68%, transparent 94%)",
        }}
      >
        <div className="relative aspect-[900/1050]">
          <AnimatePresence initial={false}>
            <motion.div
              key={p.id}
              className="absolute inset-0"
              initial={{ opacity: 0, x: 40, filter: "blur(6px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, x: -40, filter: "blur(6px)" }}
              transition={{ duration: 0.55, ease }}
            >
              {p.photo ? (
                <Image
                  src={p.photo}
                  alt={`${t.hero.photoAlt} ${p.label}`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 360px, 60vw"
                  className="object-contain object-top"
                  style={{ filter: `drop-shadow(0 0 22px ${p.color}33)` }}
                />
              ) : (
                <div className="absolute inset-[10%] overflow-hidden rounded-full">
                  <PhotoPlaceholder color={p.color} />
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>

      {/* elementos temáticos (camada da frente) */}
      <motion.div className="pointer-events-none absolute inset-0" style={front}>
        <AnimatePresence mode="wait">
          <motion.div key={p.id} className="absolute inset-0" exit={{ opacity: 0, transition: { duration: 0.2 } }}>
            <Decor persona={p} d={t.hero.decor} />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* roda de ícones: o perfil ativo fica embaixo */}
      <motion.div className="absolute inset-0" animate={{ rotate: rotation }} transition={{ type: "spring", stiffness: 60, damping: 16 }}>
        {personas.map((persona, i) => {
          const angle = ((90 + i * STEP) * Math.PI) / 180;
          const on = i === active;
          const Icon = icons[persona.id] ?? GraduationCap;
          return (
            <motion.button
              key={persona.id}
              type="button"
              onClick={() => onSelect(i)}
              aria-pressed={on}
              aria-label={`${t.hero.profile} ${persona.role.replace("\n", " ")}`}
              className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none"
              style={{ left: `${50 + 43 * Math.cos(angle)}%`, top: `${50 + 43 * Math.sin(angle)}%` }}
              animate={{ rotate: -rotation }}
              transition={{ type: "spring", stiffness: 60, damping: 16 }}
            >
              <motion.span
                className="grid size-[clamp(42px,11vw,58px)] place-items-center rounded-full border bg-[#0b0e14]/90 backdrop-blur"
                animate={{
                  borderColor: on ? persona.color : "rgba(255,255,255,0.12)",
                  backgroundColor: on ? `${persona.color}26` : "rgba(11,14,20,0.9)",
                  boxShadow: on ? `0 0 26px ${persona.color}80` : "0 0 0 rgba(0,0,0,0)",
                  scale: on ? 1.1 : 1,
                }}
                whileHover={{ scale: on ? 1.1 : 1.08 }}
                transition={{ duration: 0.35 }}
              >
                <Icon
                  className="size-[42%] transition-opacity"
                  style={{ color: persona.color, opacity: on ? 1 : 0.6 }}
                  strokeWidth={1.75}
                />
              </motion.span>
              <span
                className={`absolute left-1/2 top-full mt-1.5 -translate-x-1/2 whitespace-nowrap text-[11px] font-medium tracking-wide transition ${
                  on ? "text-white" : "text-white/40 group-hover:text-white/80"
                }`}
              >
                {persona.label}
              </span>
            </motion.button>
          );
        })}
      </motion.div>
    </div>
  );
}
