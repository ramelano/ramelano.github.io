import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useSite } from "@/lib/site";

const links = [
  ["navSkills", "#skills"],
  ["navProjects", "#projects"],
  ["navCerts", "#focus"],
  ["navContact", "#contact"],
] as const;

export function SiteHeader() {
  const { t, lang, setLang, theme, toggleTheme } = useSite();
  const [current, setCurrent] = useState("");

  useEffect(() => {
    const sections = links
      .map(([, href]) => document.querySelector(href))
      .filter((node): node is Element => Boolean(node));
    const ratios = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        let best = "";
        let score = 0;
        for (const [id, ratio] of ratios) {
          if (ratio > score) {
            score = ratio;
            best = id;
          }
        }
        setCurrent(best);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );
    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-zinc-50/75 backdrop-blur-xl dark:border-white/10 dark:bg-zinc-950/75">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-5 py-3 sm:px-6">
        <a href="#top" className="inline-flex items-center gap-2.5 text-[15px] font-semibold tracking-tight">
          <span className="grid size-7 place-items-center rounded-md border border-zinc-300 font-mono text-xs dark:border-white/20" aria-hidden="true">
            R
          </span>
          ramelano
        </a>
        <nav className="order-3 flex w-full flex-wrap gap-x-4 gap-y-1 md:order-none md:ml-auto md:w-auto" aria-label={t("navLabel")}>
          {links.map(([key, href]) => {
            const id = href.slice(1);
            const active = current === id;
            return (
              <a
                key={key}
                href={href}
                aria-current={active ? "true" : undefined}
                className={`py-1 text-sm font-medium ${active ? "text-zinc-950 dark:text-white" : "text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"}`}
              >
                {t(key)}
              </a>
            );
          })}
        </nav>
        <div className="ml-auto flex items-center gap-2 md:ml-0">
          <div className="inline-flex rounded-lg border border-zinc-300 p-0.5 dark:border-white/15" role="group" aria-label={t("langLabel")}>
            {(["tr", "en"] as const).map((code) => (
              <button
                key={code}
                type="button"
                aria-pressed={lang === code}
                onClick={() => setLang(code)}
                className={`h-9 min-w-10 rounded-md px-2 font-mono text-xs uppercase ${lang === code ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950" : "text-zinc-500"}`}
              >
                {code}
              </button>
            ))}
          </div>
          <Button
            variant="outline"
            size="icon"
            aria-pressed={theme === "light"}
            aria-label={theme === "dark" ? t("themeToLight") : t("themeToDark")}
            onClick={toggleTheme}
          >
            {theme === "dark" ? <Sun /> : <Moon />}
          </Button>
        </div>
      </div>
    </header>
  );
}
