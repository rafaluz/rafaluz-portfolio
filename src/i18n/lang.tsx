"use client";

import { createContext, useCallback, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react";

export type Lang = "pt" | "en";

const KEY = "lang";
const EVENT = "langchange";

/** Ordem: ?lang= na URL, escolha salva, idioma do navegador (pt ou en). */
function readLang(): Lang {
  const url = new URLSearchParams(window.location.search).get("lang");
  if (url === "pt" || url === "en") return url;
  const saved = window.localStorage.getItem(KEY);
  if (saved === "pt" || saved === "en") return saved;
  return navigator.language?.toLowerCase().startsWith("pt") ? "pt" : "en";
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "pt", setLang: () => {} });

export function LangProvider({ children }: { children: ReactNode }) {
  // No servidor o site sai em português; no navegador vale a escolha do visitante.
  const lang = useSyncExternalStore(subscribe, readLang, () => "pt" as Lang);

  const setLang = useCallback((l: Lang) => {
    window.localStorage.setItem(KEY, l);
    const url = new URL(window.location.href);
    if (url.searchParams.has("lang")) {
      url.searchParams.set("lang", l);
      window.history.replaceState(null, "", url);
    }
    window.dispatchEvent(new Event(EVENT));
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
  }, [lang]);

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}
