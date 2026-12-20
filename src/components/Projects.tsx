"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { ArrowLeft, ArrowRight, ExternalLink, FileText, ImageIcon, MousePointer2, Smartphone } from "lucide-react";
import { useContent, type Project } from "@/i18n/content";
import { GithubIcon, SectionHeader } from "./ui";

const ease = [0.22, 1, 0.36, 1] as const;
const VISIBLE = 4; // cartas visíveis na pilha

function initials(title: string) {
  return title
    .split(" ")
    .filter((w) => w.length > 2)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
}

/* ---------- Pilha de cartas flutuantes ---------- */
function Deck({ list, active, onSelect }: { list: Project[]; active: number; onSelect: (i: number) => void }) {
  const { t } = useContent();
  const n = list.length;
  const order = Array.from({ length: Math.min(VISIBLE, n) }, (_, d) => (active + d) % n);

  function onDragEnd(_: unknown, info: PanInfo) {
    if (info.offset.x < -70 || info.velocity.x < -400) onSelect((active + 1) % n);
    else if (info.offset.x > 70 || info.velocity.x > 400) onSelect((active - 1 + n) % n);
  }

  return (
    <div className="relative mx-auto h-[300px] w-full max-w-[400px] sm:h-[350px]">
      <AnimatePresence initial={false}>
        {order
          .map((idx, depth) => ({ p: list[idx], idx, depth }))
          .reverse()
          .map(({ p, idx, depth }) => {
            const top = depth === 0;
            return (
              <motion.div
                key={p.id}
                className="absolute inset-x-0 top-10 mx-auto w-[86%]"
                style={{ zIndex: VISIBLE - depth }}
                initial={{ opacity: 0, x: 60, y: -60, rotate: 10, scale: 0.8 }}
                animate={{
                  opacity: 1 - depth * 0.16,
                  x: depth * 26,
                  y: depth * -20,
                  rotate: depth * 3.5,
                  scale: 1 - depth * 0.06,
                }}
                exit={{ opacity: 0, x: -140, y: 40, rotate: -14, scale: 0.9, transition: { duration: 0.35 } }}
                transition={{ duration: 0.55, ease }}
              >
                {/* flutuação suave */}
                <motion.div
                  animate={{ y: [0, -7, 0], rotate: [0, top ? -0.6 : 0.4, 0] }}
                  transition={{ duration: 5 + depth, repeat: Infinity, ease: "easeInOut", delay: depth * 0.4 }}
                >
                  <motion.button
                    type="button"
                    onClick={() => onSelect(idx)}
                    drag={top ? "x" : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.6}
                    onDragEnd={onDragEnd}
                    whileHover={top ? { scale: 1.02 } : { y: -8 }}
                    className={`block w-full overflow-hidden rounded-2xl border bg-[#0d1118] text-left shadow-2xl shadow-black/60 ${
                      top ? "cursor-grab active:cursor-grabbing" : "cursor-pointer"
                    }`}
                    style={{ borderColor: top ? `${p.color}88` : "rgba(255,255,255,0.08)" }}
                    aria-label={`${t.projects.select} ${p.title}`}
                    tabIndex={top ? -1 : 0}
                  >
                    <div className="relative aspect-[16/9] overflow-hidden">
                      {p.cover ? (
                        <Image src={p.cover} alt="" fill sizes="360px" className="pointer-events-none object-cover object-top" draggable={false} />
                      ) : (
                        <div
                          className="grid size-full place-items-center"
                          style={{ background: `radial-gradient(circle at 30% 20%, ${p.color}55, #0d1118 70%)` }}
                        >
                          <span className="font-display text-5xl font-semibold text-white/80">{initials(p.title)}</span>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0d1118] via-transparent to-transparent" />
                    </div>
                    <div className="flex items-center gap-3 px-5 pb-4 pt-1">
                      <span className="size-2.5 shrink-0 rounded-full" style={{ background: p.color, boxShadow: `0 0 12px ${p.color}` }} />
                      <div className="min-w-0">
                        <p className="truncate font-display font-semibold text-white">{p.title}</p>
                        <p className="truncate text-xs text-white/45">{p.subtitle}</p>
                      </div>
                    </div>
                  </motion.button>
                </motion.div>
              </motion.div>
            );
          })}
      </AnimatePresence>
    </div>
  );
}

/* ---------- Mockup de navegador com o print ---------- */
function Preview({ project }: { project: Project }) {
  const { t } = useContent();
  const [shot, setShot] = useState(0);
  const img = project.images[shot];
  const host = project.liveUrl ? new URL(project.liveUrl).host : `${project.id}.demo`;

  return (
    <div>
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d1118] shadow-2xl shadow-black/50">
        <div className="flex items-center gap-2 border-b border-white/5 px-4 py-2.5">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
          <span className="mx-auto truncate rounded-md bg-white/5 px-3 py-0.5 text-[11px] text-white/45">{host}</span>
        </div>
        <div className="group relative aspect-[16/10] overflow-hidden bg-[#0a0d12]">
          <AnimatePresence mode="wait">
            <motion.div
              key={img?.src ?? "vazio"}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              {img ? (
                img.fit === "phone" ? (
                  <div
                    className="grid size-full place-items-center"
                    style={{ background: `radial-gradient(circle at 50% 40%, ${project.color}26, transparent 70%)` }}
                  >
                    <div className="relative h-[90%] aspect-[9/19] overflow-hidden rounded-[1.6rem] border-[5px] border-[#1f2530] bg-black shadow-2xl shadow-black/60">
                      {img.scroll ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={img.src} alt={`${project.title}: ${img.label}`} className="scroll-shot" />
                      ) : (
                        <Image src={img.src} alt={`${project.title}: ${img.label}`} fill sizes="240px" className="object-cover object-top" />
                      )}
                    </div>
                  </div>
                ) : img.scroll ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={img.src} alt={`${project.title}: ${img.label}`} className="scroll-shot" />
                ) : (
                  <Image
                    src={img.src}
                    alt={`${project.title}: ${img.label}`}
                    fill
                    sizes="(min-width: 1024px) 680px, 100vw"
                    className={
                      img.fit === "contain" ? "object-contain p-6" : img.fit === "wide" ? "bg-white object-contain" : "object-cover object-top"
                    }
                  />
                )
              ) : (
                <div
                  className="flex size-full flex-col items-center justify-center gap-3 text-center"
                  style={{ background: `radial-gradient(circle at 50% 35%, ${project.color}30, transparent 65%)` }}
                >
                  <ImageIcon className="size-8 text-white/30" />
                  <p className="text-sm text-white/45">{t.projects.noImage}</p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
          {img?.scroll && (
            <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 text-[10px] text-white/70 backdrop-blur transition group-hover:opacity-0">
              <MousePointer2 className="size-3" /> {t.projects.hoverScroll}
            </span>
          )}
        </div>
      </div>

      {project.images.length > 1 && (
        <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1">
          {project.images.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => setShot(i)}
              className={`shrink-0 rounded-full border px-3 py-1 text-xs transition ${
                i === shot ? "text-white" : "border-white/10 text-white/50 hover:text-white/80"
              }`}
              style={i === shot ? { borderColor: project.color, background: `${project.color}22` } : undefined}
            >
              {s.label}
            </button>
          ))}
        </div>
      )}
      {project.note && <p className="mt-2 text-[11px] text-white/35">{project.note}</p>}
    </div>
  );
}

/* ---------- Seção ---------- */
export default function Projects() {
  const { t, projects, categories } = useContent();
  const [cat, setCat] = useState("todos");
  const [active, setActive] = useState(0);

  const list = useMemo(() => (cat === "todos" ? projects : projects.filter((p) => p.categories.includes(cat))), [cat, projects]);
  const p = list[active];

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const el = document.getElementById("projetos");
      if (!el || !list.length) return;
      const r = el.getBoundingClientRect();
      if (r.top > window.innerHeight * 0.5 || r.bottom < window.innerHeight * 0.5) return;
      if (e.key === "ArrowRight") setActive((a) => (a + 1) % list.length);
      if (e.key === "ArrowLeft") setActive((a) => (a - 1 + list.length) % list.length);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [list.length]);

  return (
    <section id="projetos" className="relative isolate overflow-hidden py-24 sm:py-32">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[34rem] w-[60rem] -translate-x-1/2 rounded-full blur-[160px]"
        animate={{ backgroundColor: p?.color ?? "#334155", opacity: 0.13 }}
        transition={{ duration: 0.8 }}
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-8">
          <SectionHeader eyebrow={t.projects.eyebrow} title={t.projects.title}>
            {t.projects.intro}
          </SectionHeader>

          <div role="tablist" className="no-scrollbar -mx-5 flex gap-1 overflow-x-auto px-5 sm:mx-0 sm:px-0">
            {categories.map((c) => {
              const count = c.id === "todos" ? projects.length : projects.filter((x) => x.categories.includes(c.id)).length;
              const on = c.id === cat;
              return (
                <button
                  key={c.id}
                  role="tab"
                  aria-selected={on}
                  onClick={() => {
                    setCat(c.id);
                    setActive(0);
                  }}
                  className={`relative shrink-0 rounded-full px-4 py-2 text-sm transition ${on ? "text-black" : "text-white/55 hover:text-white"}`}
                >
                  {on && <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-full bg-white" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                  <span className="relative">
                    {c.label} <span className={on ? "text-black/45" : "text-white/30"}>{count}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {!p ? (
          <div className="mt-16 grid place-items-center rounded-3xl border border-dashed border-white/10 py-24 text-center">
            <Smartphone className="size-9 text-white/30" />
            <p className="mt-4 font-display text-lg text-white/80">{t.projects.emptyTitle}</p>
            <p className="mt-1 text-sm text-white/45">{t.projects.emptyText}</p>
          </div>
        ) : (
          <div className="mt-16 grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
            {/* Esquerda: pilha + navegação */}
            <div className="flex flex-col lg:sticky lg:top-24 lg:self-start">
              <Deck list={list} active={active} onSelect={setActive} />

              <div className="mt-4 flex items-center justify-center gap-4">
                <button
                  type="button"
                  aria-label={t.projects.prev}
                  onClick={() => setActive((a) => (a - 1 + list.length) % list.length)}
                  className="rounded-full border border-white/10 p-2.5 text-white/60 transition hover:border-white/30 hover:text-white"
                >
                  <ArrowLeft className="size-4" />
                </button>
                <span className="w-16 text-center font-mono text-sm tabular-nums text-white/50">
                  {String(active + 1).padStart(2, "0")} / {String(list.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  aria-label={t.projects.next}
                  onClick={() => setActive((a) => (a + 1) % list.length)}
                  className="rounded-full border border-white/10 p-2.5 text-white/60 transition hover:border-white/30 hover:text-white"
                >
                  <ArrowRight className="size-4" />
                </button>
              </div>

              {/* lista rápida para quem quer ver tudo */}
              <ul className="no-scrollbar mt-8 hidden max-h-[19rem] space-y-1 overflow-y-auto lg:block">
                {list.map((item, i) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      className={`group flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition ${
                        i === active ? "bg-white/[0.05] text-white" : "text-white/45 hover:text-white/80"
                      }`}
                    >
                      <span
                        className="h-px transition-all"
                        style={{ width: i === active ? 28 : 12, background: i === active ? item.color : "rgba(255,255,255,0.25)" }}
                      />
                      <span className="truncate">{item.title}</span>
                      {item.org && (
                        <span className="ml-auto shrink-0 rounded border border-white/10 px-1 text-[9px] font-semibold tracking-wider text-white/40">{item.org}</span>
                      )}
                      {item.year && <span className={`${item.org ? "" : "ml-auto "}shrink-0 text-xs text-white/30`}>{item.year}</span>}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direita: preview + detalhes */}
            <AnimatePresence mode="wait">
              <motion.div
                key={p.id}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4, ease }}
              >
                <Preview project={p} />

                <div className="mt-8">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                    <span className="font-semibold uppercase tracking-[0.2em]" style={{ color: p.color }}>
                      {p.categories.map((c) => categories.find((x) => x.id === c)?.label).join(" · ")}
                    </span>
                    {p.year && <span className="text-white/35">{p.year}</span>}
                    {p.org && (
                      <span className="rounded border border-white/15 px-1.5 py-0.5 text-[10px] font-semibold tracking-wider text-white/70">{p.org}</span>
                    )}
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">{p.title}</h3>
                  <p className="mt-1 text-white/50">{p.subtitle}</p>
                  <p className="mt-4 leading-relaxed text-white/70">{p.description}</p>

                  {p.role && (
                    <p className="mt-4 leading-relaxed text-white/70">
                      <span className="font-semibold text-white">{t.projects.myRole}</span>
                      {p.role}
                    </p>
                  )}

                  {p.result && (
                    <div className="mt-5 rounded-xl border-l-2 px-4 py-3 text-sm font-medium text-white/90" style={{ borderColor: p.color, background: `${p.color}14` }}>
                      {p.result}
                    </div>
                  )}

                  {p.flow.length > 0 && (
                    <ol className="mt-6 flex flex-wrap items-stretch gap-2">
                      {p.flow.map(([step, detail], i) => (
                        <li key={step} className="flex items-center gap-2">
                          <div className="rounded-lg border border-white/8 bg-white/[0.03] px-3 py-2">
                            <p className="text-xs font-semibold text-white/90">{step}</p>
                            <p className="text-[11px] text-white/40">{detail}</p>
                          </div>
                          {i < p.flow.length - 1 && <ArrowRight className="size-3.5 shrink-0 text-white/25" />}
                        </li>
                      ))}
                    </ol>
                  )}

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {p.techs.map((t) => (
                      <li key={t} className="rounded-md bg-white/[0.06] px-2.5 py-1 text-xs text-white/70">
                        {t}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap gap-3">
                    {p.liveUrl && (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-black transition hover:brightness-110"
                        style={{ background: p.color }}
                      >
                        {t.projects.live} <ExternalLink className="size-4" />
                      </a>
                    )}
                    {p.repoUrl && (
                      <a
                        href={p.repoUrl}
                        target="_blank"
                        className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm text-white/85 transition hover:border-white/40"
                      >
                        <GithubIcon /> {t.projects.code}
                      </a>
                    )}
                    {p.extraLinks.map(([label, href]) => (
                      <a
                        key={href}
                        href={href}
                        target="_blank"
                        className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm text-white/85 transition hover:border-white/40"
                      >
                        <FileText className="size-4" /> {label}
                      </a>
                    ))}
                    {!p.liveUrl && !p.repoUrl && p.extraLinks.length === 0 && (
                      <span className="text-sm text-white/40">{t.projects.private}</span>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
