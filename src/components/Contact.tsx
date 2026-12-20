"use client";

import { ArrowUpRight, Mail } from "lucide-react";
import { useContent } from "@/i18n/content";
import { profile } from "@/data/profile";
import { GithubIcon, LinkedinIcon } from "./ui";

const links = [
  { label: "GitHub", href: profile.github, icon: <GithubIcon className="size-5" /> },
  { label: "LinkedIn", href: profile.linkedin, icon: <LinkedinIcon className="size-5" /> },
  { label: "Lattes", href: profile.lattes, icon: <span className="text-sm font-bold">L</span> },
  { label: "ORCID", href: profile.orcid, icon: <span className="text-sm font-bold">iD</span> },
];

export default function Contact() {
  const { t } = useContent();
  return (
    <footer id="contato" className="relative overflow-hidden border-t border-white/5 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/45">{t.contact.eyebrow}</p>
        <h2 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-tight text-white sm:text-6xl">
          {t.contact.title}
        </h2>
        <p className="mt-5 max-w-xl text-white/55">
          {t.contact.text}
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 font-semibold text-black transition hover:bg-white/90"
        >
          <Mail className="size-5" /> {profile.email}
        </a>

        <ul className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                target="_blank"
                className="group flex items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.02] px-5 py-4 text-white/75 transition hover:border-white/25 hover:text-white"
              >
                <span className="grid size-9 place-items-center rounded-lg bg-white/5">{l.icon}</span>
                {l.label}
                <ArrowUpRight className="ml-auto size-4 text-white/30 transition group-hover:text-white" />
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-20 flex flex-col justify-between gap-2 border-t border-white/5 pt-6 text-xs text-white/35 sm:flex-row">
          <span>© {profile.name}</span>
          <span>{profile.location}</span>
        </div>
      </div>
    </footer>
  );
}
