import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { GithubMark } from "@/components/github-mark";
import { TerminalCard } from "@/components/terminal-card";
import { Button } from "@/components/ui/button";
import { useSite } from "@/lib/site";

export function Hero() {
  const { t } = useSite();
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [spot, setSpot] = useState({ x: "50%", y: "18%" });

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden"
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        setSpot({
          x: `${event.clientX - rect.left}px`,
          y: `${event.clientY - rect.top}px`,
        });
      }}
    >
      <div className="dot-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_88%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_at_top,rgba(24,24,27,0.06),transparent_62%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.14),transparent_58%)]" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(520px circle at ${spot.x} ${spot.y}, rgba(255,255,255,0.08), transparent 45%)`,
        }}
      />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-7 px-5 py-10 sm:px-6 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12 lg:py-16">
        <div>
          <p className="inline-flex rounded-full border border-zinc-300 bg-white/70 px-3 py-1 font-mono text-xs text-zinc-600 dark:border-white/15 dark:bg-white/5 dark:text-zinc-300">
            {t("heroPill")}
          </p>
          <h1 className="mt-5 text-6xl font-semibold tracking-[-0.06em] sm:text-7xl">ramelano</h1>
          <p className="mt-4 max-w-xl text-xl font-medium tracking-tight text-zinc-800 sm:text-2xl dark:text-zinc-100">
            {t("heroRole")}
          </p>
          <p className="mt-4 max-w-xl text-base leading-7 text-zinc-600 dark:text-zinc-400">{t("heroLede")}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild>
              <a href="#projects">{t("heroProjects")}</a>
            </Button>
            <Button variant="outline" asChild>
              <a href="https://ramelano.github.io/cametrik/" target="_blank" rel="noreferrer noopener">
                Cametrik <ArrowUpRight /><span className="sr-only">{t("newTab")}</span>
              </a>
            </Button>
            <Button variant="outline" asChild>
              <a href="https://github.com/ramelano" target="_blank" rel="me noreferrer noopener">
                <GithubMark className="size-4" />
                {t("heroGithub")}
                <span className="sr-only">{t("newTab")}</span>
                <ArrowUpRight />
              </a>
            </Button>
          </div>
        </div>
        <div>
          <Button variant="outline" className="w-full lg:hidden" aria-expanded={terminalOpen} aria-controls="hero-terminal" onClick={() => setTerminalOpen(open => !open)}>
            <span className="font-mono" aria-hidden="true">{terminalOpen ? "−" : "+"}</span>{t("heroTerminal")}
          </Button>
          <div id="hero-terminal" className={terminalOpen ? "mt-3 lg:mt-0" : "hidden lg:block"}>
            <TerminalCard />
          </div>
        </div>
      </div>
    </section>
  );
}
