"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { profile, publications, scholarMetrics, type PubType } from "@/data/profile";
import { useContent } from "@/i18n/content";
import { SectionHeader } from "./ui";

type Filter = "destaques" | PubType;

export default function Research() {
  const [filter, setFilter] = useState<Filter>("destaques");
  const { t, pubTypes } = useContent();
  const typeLabel = t.research.typeLabel;
  const list = publications
    .filter((p) => (filter === "destaques" ? p.highlight : p.type === filter))
    .sort((a, b) => b.year - a.year);

  const tabs: { id: Filter; label: string; count: number }[] = [
    { id: "destaques", label: t.research.highlights, count: publications.filter((p) => p.highlight).length },
    ...pubTypes.map((t) => ({ id: t.id as Filter, label: t.label, count: publications.filter((p) => p.type === t.id).length })),
  ];

  return (
    <section id="pesquisa" className="border-t border-white/5 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
          <div>
            <SectionHeader eyebrow={t.research.eyebrow} title={t.research.title}>
              {t.research.intro}
            </SectionHeader>
            <div className="mt-10 grid grid-cols-3 gap-4">
              {pubTypes.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setFilter(t.id)}
                  className={`rounded-2xl border p-4 text-left transition ${
                    filter === t.id ? "border-white/30 bg-white/[0.06]" : "border-white/8 bg-white/[0.02] hover:border-white/20"
                  }`}
                >
                  <span className="block font-display text-3xl font-semibold text-white">{publications.filter((p) => p.type === t.id).length}</span>
                  <span className="mt-1 block text-xs leading-snug text-white/45">{t.short}</span>
                </button>
              ))}
            </div>
            {(scholarMetrics.citations ?? scholarMetrics.hIndex ?? scholarMetrics.i10) !== null && (
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 rounded-2xl border border-white/8 bg-white/[0.02] px-4 py-3 text-sm text-white/55">
                <span className="text-xs uppercase tracking-[0.2em] text-white/35">Google Scholar</span>
                {scholarMetrics.citations !== null && (
                  <span>
                    <b className="font-display text-white">{scholarMetrics.citations}</b> {t.research.citations}
                  </span>
                )}
                {scholarMetrics.hIndex !== null && (
                  <span>
                    h-index <b className="font-display text-white">{scholarMetrics.hIndex}</b>
                  </span>
                )}
                {scholarMetrics.i10 !== null && (
                  <span>
                    i10 <b className="font-display text-white">{scholarMetrics.i10}</b>
                  </span>
                )}
              </div>
            )}
            <a href={profile.lattes} target="_blank" className="mt-6 inline-flex items-center gap-1 text-sm text-white/60 transition hover:text-white">
              {t.research.lattes} <ArrowUpRight className="size-4" />
            </a>
            <a href={profile.orcid} target="_blank" className="ml-6 mt-6 inline-flex items-center gap-1 text-sm text-white/60 transition hover:text-white">
              ORCID <ArrowUpRight className="size-4" />
            </a>
            <a href={profile.scholar} target="_blank" className="ml-6 mt-6 inline-flex items-center gap-1 text-sm text-white/60 transition hover:text-white">
              Google Scholar <ArrowUpRight className="size-4" />
            </a>
          </div>

          <div>
            <div className="no-scrollbar -mx-5 flex gap-1 overflow-x-auto px-5 sm:mx-0 sm:px-0" role="tablist">
              {tabs.map((t) => {
                const on = t.id === filter;
                return (
                  <button
                    key={t.id}
                    role="tab"
                    aria-selected={on}
                    onClick={() => setFilter(t.id)}
                    className={`relative shrink-0 rounded-full px-4 py-1.5 text-sm transition ${on ? "text-black" : "text-white/55 hover:text-white"}`}
                  >
                    {on && <motion.span layoutId="pub-pill" className="absolute inset-0 rounded-full bg-white" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                    <span className="relative">
                      {t.label} <span className={on ? "text-black/45" : "text-white/30"}>{t.count}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.ol
                key={filter}
                className="mt-4 divide-y divide-white/5"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
              >
                {list.map((h) => {
                  const body = (
                    <>
                      <span className="font-mono text-sm text-white/35">{h.year}</span>
                      <span>
                        <span className="block font-medium leading-snug text-white/85 transition group-hover:text-white">{h.title}</span>
                        <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-white/40">
                          {h.venue}
                          {filter === "destaques" && <span className="rounded bg-white/5 px-1.5 text-[11px] text-white/45">{typeLabel[h.type]}</span>}
                          {h.firstAuthor && <span className="rounded bg-white/5 px-1.5 text-[11px] text-white/45">{t.research.firstAuthor}</span>}
                          {h.citations ? (
                            <span className="text-[12px] text-amber-300/80">
                              {h.citations} {h.citations === 1 ? t.research.citation : t.research.citations}
                            </span>
                          ) : (
                            h.note && <span className="text-[12px] text-amber-300/80">{h.note}</span>
                          )}
                        </span>
                      </span>
                      {h.url ? (
                        <ArrowUpRight className="size-4 text-white/25 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                      ) : (
                        <span />
                      )}
                    </>
                  );
                  return (
                    <li key={h.title}>
                      {h.url ? (
                        <a href={h.url} target="_blank" className="group grid grid-cols-[48px_1fr_auto] items-start gap-4 py-4">
                          {body}
                        </a>
                      ) : (
                        <div className="group grid grid-cols-[48px_1fr_auto] items-start gap-4 py-4">{body}</div>
                      )}
                    </li>
                  );
                })}
              </motion.ol>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
