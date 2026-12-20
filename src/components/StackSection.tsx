"use client";

import { motion } from "framer-motion";
import { useContent } from "@/i18n/content";
import Spotlight, { hexToRgb } from "./Spotlight";
import { SectionHeader } from "./ui";

export default function StackSection() {
  const { t, stack } = useContent();
  return (
    <Spotlight id="stack" className="border-y border-white/5 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader eyebrow={t.stack.eyebrow} title={t.stack.title}>
          {t.stack.intro}
        </SectionHeader>

        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {stack.map((cat, i) => (
            <motion.div
              key={cat.id}
              className="glow-card"
              style={{ ["--c" as string]: hexToRgb(cat.color) }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <div className="glow-inner p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl text-lg" style={{ background: `${cat.color}1f` }}>
                    {cat.icon}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-white">{cat.title}</h3>
                  <span className="ml-auto text-xs text-white/35">{cat.items.length} {t.stack.items}</span>
                </div>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-white/8 bg-white/[0.03] px-3 py-1.5 text-sm text-white/75 transition hover:text-white"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Spotlight>
  );
}
