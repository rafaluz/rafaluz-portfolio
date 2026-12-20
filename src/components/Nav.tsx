"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { useContent } from "@/i18n/content";
import { useLang } from "@/i18n/lang";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const { t } = useContent();
  const { lang, setLang } = useLang();
  const links = [
    { href: "#projetos", label: t.nav.projects },
    { href: "#stack", label: t.nav.stack },
    { href: "#trajetoria", label: t.nav.journey },
    { href: "#pesquisa", label: t.nav.research },
    { href: "#contato", label: t.nav.contact },
  ];
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "border-b border-white/5 bg-ink/75 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#inicio" className="font-display text-lg font-semibold tracking-tight text-white">
          rafael<span className="text-white/40">.luz</span>
        </a>
        <ul className="hidden items-center gap-7 text-sm text-white/60 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:text-white">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLang(lang === "pt" ? "en" : "pt")}
            aria-label={t.langSwitch}
            className="flex cursor-pointer items-center rounded-full border border-white/15 p-0.5 text-xs font-semibold tracking-wide"
          >
            {(["pt", "en"] as const).map((l) => (
              <span
                key={l}
                className={`rounded-full px-2.5 py-1 uppercase transition ${lang === l ? "bg-white text-black" : "text-white/50"}`}
              >
                {l}
              </span>
            ))}
          </button>
          <a
            href={`mailto:${profile.email}`}
            className="rounded-full border border-white/15 px-4 py-1.5 text-sm text-white/80 transition hover:border-white/40 hover:text-white"
          >
            {t.nav.talk}
          </a>
        </div>
      </nav>
    </header>
  );
}
