"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import { useContent } from "@/i18n/content";
import { SectionHeader } from "./ui";

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

export default function Journey() {
  const { t, experience, education } = useContent();
  return (
    <section id="trajetoria" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader eyebrow={t.journey.eyebrow} title={t.journey.title}>
          {t.journey.intro}
        </SectionHeader>

        <div className="mt-14 grid grid-cols-[minmax(0,1fr)] gap-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <div>
            <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-white/50">
              <Briefcase className="size-4" /> {t.journey.experience}
            </h3>
            <motion.ol
              className="mt-6 space-y-8 border-l border-white/10 pl-6"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              transition={{ staggerChildren: 0.12 }}
            >
              {experience.map((e) => (
                <motion.li key={e.org} variants={item} className="relative">
                  <span className="absolute -left-[29px] top-1.5 size-2.5 rounded-full bg-emerald-400 ring-4 ring-emerald-400/15" />
                  <p className="text-xs text-white/40">
                    {e.period}
                    {e.note && <span className="ml-2 rounded-full bg-white/5 px-2 py-0.5">{e.note}</span>}
                  </p>
                  <h4 className="mt-1 font-display text-lg font-semibold text-white">{e.role}</h4>
                  <p className="text-sm text-white/55">{e.org}</p>
                  {e.points.length > 0 && (
                  <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-white/60">
                    {e.points.map((pt) => (
                      <li key={pt} className="flex gap-2">
                        <span className="mt-2 size-1 shrink-0 rounded-full bg-white/30" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                  )}
                </motion.li>
              ))}
            </motion.ol>
          </div>

          <div>
            <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-white/50">
              <GraduationCap className="size-4" /> {t.journey.education}
            </h3>
            <motion.ol
              className="mt-6 space-y-3"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              transition={{ staggerChildren: 0.1 }}
            >
              {education.map((ed, i) => (
                <motion.li key={i} variants={item} className="rounded-2xl border border-white/8 bg-white/[0.02] p-5">
                  <div className="flex items-start justify-between gap-4">
                    <h4 className="font-medium text-white">{ed.degree}</h4>
                    <span className="shrink-0 rounded-full bg-white/5 px-2.5 py-0.5 text-xs text-white/60">{ed.org}</span>
                  </div>
                  <p className="mt-1 text-xs text-white/40">{ed.period}</p>
                  {ed.note && <p className="mt-2 text-sm italic text-white/55">{ed.note}</p>}
                </motion.li>
              ))}
            </motion.ol>
          </div>
        </div>
      </div>
    </section>
  );
}
