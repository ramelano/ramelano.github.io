import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { copy, type CopyKey } from "@/content/copy";
import type { Lang, Theme } from "@/content/types";

type SiteContextValue = {
  lang: Lang;
  theme: Theme;
  t: (key: CopyKey) => string;
  setLang: (lang: Lang) => void;
  toggleTheme: () => void;
};

const SiteContext = createContext<SiteContextValue | null>(null);

function readLang(): Lang {
  try {
    return localStorage.getItem("ramelano-lang") === "en" ? "en" : "tr";
  } catch {
    return "tr";
  }
}

function readTheme(): Theme {
  try {
    return localStorage.getItem("ramelano-theme") === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

function persist(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    return;
  }
}

export function SiteProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readLang);
  const [theme, setTheme] = useState<Theme>(readTheme);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = copy[lang].metaTitle;
    const desc = copy[lang].metaDesc;
    document.getElementById("meta-desc")?.setAttribute("content", desc);
    document.getElementById("og-desc")?.setAttribute("content", desc);
    document.getElementById("og-title")?.setAttribute("content", copy[lang].metaTitle);
    document.getElementById("og-locale")?.setAttribute("content", lang === "en" ? "en_US" : "tr_TR");
    persist("ramelano-lang", lang);
  }, [lang]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.getElementById("theme-color")?.setAttribute("content", theme === "dark" ? "#09090b" : "#fafafa");
    document.querySelector('meta[name="color-scheme"]')?.setAttribute("content", theme);
    persist("ramelano-theme", theme);
  }, [theme]);

  const value = useMemo<SiteContextValue>(
    () => ({
      lang,
      theme,
      t: (key) => copy[lang][key],
      setLang: setLangState,
      toggleTheme: () => setTheme((current) => (current === "dark" ? "light" : "dark")),
    }),
    [lang, theme],
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const value = useContext(SiteContext);
  if (!value) throw new Error("useSite requires SiteProvider");
  return value;
}
