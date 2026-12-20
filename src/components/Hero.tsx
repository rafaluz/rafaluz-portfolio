"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import { personas as personasPt, profile } from "@/data/profile";
import { useContent } from "@/i18n/content";
import { GithubIcon, LinkedinIcon } from "./ui";
import HeroStage from "./HeroStage";

const STEP = 360 / personasPt.length;
const ease = [0.22, 1, 0.36, 1] as const;
const AUTO_MS = 6000; // troca automática de perfil

export default function Hero() {
  const { t, personas } = useContent();
  const [active, setActive] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);
  const p = personas[active];

  // só gira sozinho com a hero na tela, sem o mouse em cima e sem "reduzir movimento"
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !visible) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => {
      if (document.visibilityState !== "visible") return;
      setRotation((r) => r - STEP);
      setActive((a) => (a + 1) % personasPt.length);
    }, AUTO_MS);
    return () => window.clearTimeout(t);
  }, [active, paused, visible]);

  function select(i: number) {
    if (i === active) return;
    // gira pelo caminho mais curto
    let delta = (i - active) % personas.length;
    if (delta > personas.length / 2) delta -= personas.length;
    if (delta < -personas.length / 2) delta += personas.length;
    setRotation((r) => r - delta * STEP);
    setActive(i);
  }

  return (
    <section ref={sectionRef} id="inicio" className="relative isolate overflow-hidden pt-28 pb-20 sm:pt-32 lg:min-h-[100svh] lg:pb-10">
      {/* brilho de fundo que muda com o perfil */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] -z-10 size-[44rem] rounded-full blur-[140px]"
        animate={{ backgroundColor: p.color, opacity: 0.22 }}
        transition={{ duration: 0.9, ease }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute bottom-[-20rem] left-[-15rem] -z-10 size-[36rem] rounded-full blur-[140px]"
        animate={{ backgroundColor: p.color, opacity: 0.1 }}
        transition={{ duration: 0.9, ease }}
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,transparent,#07090d_92%)]" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-6">
        {/* Texto */}
        <div className="order-2 lg:order-1">
          <p className="text-sm text-white/50">
            {t.hero.hello} <span className="text-white">{profile.name}</span>
          </p>

          <div className="mt-4 min-h-[7.5rem] sm:min-h-[8.5rem]">
            <AnimatePresence mode="wait">
              <motion.h1
                key={p.id}
                className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl"
                initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -16, filter: "blur(8px)" }}
                transition={{ duration: 0.5, ease }}
              >
                {/* "\n" no cargo força a quebra de linha; a última palavra leva a cor do perfil */}
                {p.role.split("\n").map((line, li, lines) => (
                  <span key={li} className="block">
                    {line.split(" ").map((w, i, arr) =>
                      li === lines.length - 1 && i === arr.length - 1 ? (
                        <motion.span key={i} animate={{ color: p.color }} transition={{ duration: 0.6 }}>
                          {w}
                        </motion.span>
                      ) : (
                        <span key={i}>{w} </span>
                      ),
                    )}
                  </span>
                ))}
              </motion.h1>
            </AnimatePresence>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease, delay: 0.05 }}
            >
              <p className="text-lg font-medium text-white/85">{p.headline}</p>
              <p className="mt-3 max-w-xl leading-relaxed text-white/55">{p.description}</p>

              <ul className="mt-6 flex max-w-xl flex-wrap gap-2">
                {p.techs.map((t, i) => (
                  <motion.li
                    key={t}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.12 + i * 0.035 }}
                    className="rounded-full border px-3 py-1 text-xs font-medium text-white/80"
                    style={{ borderColor: `${p.color}55`, background: `${p.color}12` }}
                  >
                    {t}
                  </motion.li>
                ))}
              </ul>

              <dl className="mt-8 grid max-w-md grid-cols-3 gap-4">
                {p.stats.map((s) => (
                  <div key={s.label}>
                    <dt className="sr-only">{s.label}</dt>
                    <dd className="font-display text-2xl font-semibold" style={{ color: p.color }}>
                      {s.value}
                    </dd>
                    <dd className="text-xs text-white/45">{s.label}</dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          </AnimatePresence>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <motion.a
              href="#projetos"
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-black"
              animate={{ backgroundColor: p.color }}
              transition={{ duration: 0.6 }}
            >
              {t.hero.seeProjects} <ArrowDown className="size-4" />
            </motion.a>
            <a
              href={profile.cv}
              target="_blank"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white/85 transition hover:border-white/40"
            >
              <Download className="size-4" /> {t.hero.downloadCv}
            </a>
            <a href={profile.github} target="_blank" aria-label="GitHub" className="rounded-full border border-white/15 p-2.5 text-white/70 transition hover:text-white">
              <GithubIcon />
            </a>
            <a href={profile.linkedin} target="_blank" aria-label="LinkedIn" className="rounded-full border border-white/15 p-2.5 text-white/70 transition hover:text-white">
              <LinkedinIcon />
            </a>
          </div>
        </div>

        {/* Roda de perfis */}
        <div
          className="order-1 flex flex-col items-center lg:order-2"
          onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
          onPointerLeave={(e) => e.pointerType === "mouse" && setPaused(false)}
        >
          <HeroStage active={active} rotation={rotation} onSelect={select} />
          <p className="mt-6 text-xs text-white/35">{t.hero.pickProfile}</p>
        </div>
      </div>
    </section>
  );
}
