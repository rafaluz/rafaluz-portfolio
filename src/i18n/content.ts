"use client";

import { useMemo } from "react";
import data from "@/data/projects.json";
import { education, experience, personas, pubTypes, stack, type Persona } from "@/data/profile";
import { categoriesEn, educationEn, experienceEn, personasEn, projectsEn, pubTypesEn, stackTitlesEn, yearEn } from "./en";
import { useLang } from "./lang";
import { ui } from "./ui";

export type Shot = { src: string; label: string; scroll?: boolean; fit?: string };
export type Project = {
  id: string;
  title: string;
  subtitle: string;
  categories: string[];
  year: string;
  color: string;
  description: string;
  role: string | null;
  result: string | null;
  techs: string[];
  images: Shot[];
  cover: string | null;
  flow: string[][];
  liveUrl: string | null;
  repoUrl: string | null;
  extraLinks: string[][];
  note?: string;
  org?: string;
};

const projectsPt = data.projects as Project[];

function projectsInEnglish(): Project[] {
  return projectsPt.map((p) => {
    const e = projectsEn[p.id];
    if (!e) return { ...p, year: yearEn(p.year) };
    return {
      ...p,
      title: e.title ?? p.title,
      subtitle: e.subtitle,
      description: e.description,
      year: yearEn(p.year),
      role: p.role ? (e.role ?? p.role) : null,
      result: p.result ? (e.result ?? p.result) : null,
      flow: e.flow ?? p.flow,
      note: p.note ? (e.note ?? p.note) : undefined,
      techs: p.techs.map((t) => e.techs?.[t] ?? t),
      images: p.images.map((img, i) => ({ ...img, label: e.labels?.[i] ?? img.label })),
      extraLinks: p.extraLinks.map(([label, url], i) => [e.extra?.[i] ?? label, url]),
    };
  });
}

/** Todo o conteúdo do site no idioma escolhido. */
export function useContent() {
  const { lang } = useLang();
  return useMemo(() => {
    if (lang === "pt") {
      return { lang, t: ui.pt, personas, stack, experience, education, pubTypes, projects: projectsPt, categories: data.categories };
    }
    return {
      lang,
      t: ui.en,
      personas: personas.map((p): Persona => {
        const e = personasEn[p.id];
        return {
          ...p,
          label: e.label,
          role: e.role,
          headline: e.headline,
          description: e.description,
          techs: e.techs ?? p.techs,
          stats: p.stats.map((s, i) => ({ ...s, label: e.stats[i] ?? s.label })),
        };
      }),
      stack: stack.map((s) => ({ ...s, title: stackTitlesEn[s.id] ?? s.title })),
      experience: experience.map((x, i) => ({ ...x, ...experienceEn[i] })),
      education: education.map((x, i) => ({ ...x, ...educationEn[i], period: educationEn[i]?.period ?? x.period })),
      pubTypes: pubTypes.map((t) => ({ ...t, ...pubTypesEn[t.id] })),
      projects: projectsInEnglish(),
      categories: data.categories.map((c) => ({ ...c, label: categoriesEn[c.id] ?? c.label })),
    };
  }, [lang]);
}
