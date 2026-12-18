import { ArrowUpRight, Binary, GitCompare, LayoutDashboard, Radar, ScanSearch, type LucideIcon } from "lucide-react";
import type { CSSProperties, MouseEvent } from "react";
import { projectCopy, projects } from "@/content/projects";
import { GithubMark } from "@/components/github-mark";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useSite } from "@/lib/site";
import { cn } from "@/lib/utils";

const icons: Record<string, LucideIcon> = {
  "secram-pro": Radar,
  "marh-lab": LayoutDashboard,
  "exif-forensics-tool": ScanSearch,
  BinaryPortraitStudio: Binary,
  "PhantomTrace-v2": GitCompare,
};

export function ProjectsSection() {
  const { t, lang } = useSite();

  return (
    <section id="projects" className="scroll-mt-24 py-20 lg:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{t("projectsTitle")}</h2>
          <p className="mt-3 text-zinc-600 dark:text-zinc-400">{t("projectsLede")}</p>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-6">
          {projects.map((project) => {
            const Icon = icons[project.slug];
            return (
              <article key={project.slug} className={cn("group relative h-full", project.span)}>
                <div
                  className="border-beam pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{ "--beam": project.beam } as CSSProperties}
                />
                <div
                  onMouseMove={(event) => trackPointer(event)}
                  className="relative z-10 flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white group-hover:border-transparent dark:border-white/10 dark:bg-zinc-900/75"
                >
                  <div className="card-spot pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className={cn("relative h-28 bg-gradient-to-br", project.accent)} aria-hidden="true">
                    <ProjectArt slug={project.slug} />
                    <Icon className="absolute right-4 bottom-4 size-8 text-zinc-950/70 dark:text-white/80" />
                  </div>
                  <div className="relative flex flex-1 flex-col gap-4 p-5">
                    <div>
                      <p className="font-mono text-xs text-zinc-500">{project.index}</p>
                      <h3 className="mt-1 text-xl font-semibold tracking-tight">{project.slug}</h3>
                      <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                        {projectCopy[lang][project.slug as keyof (typeof projectCopy)["tr"]]}
                      </p>
                    </div>
                    <ul className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <li key={tag}>
                          <Badge>{tag}</Badge>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto flex flex-wrap gap-2 pt-1">
                      <Button size="sm" variant={project.live ? "outline" : "default"} asChild>
                        <a href={project.href} target="_blank" rel="noreferrer noopener">
                          <GithubMark className="size-3.5" />
                          {t("repo")}
                          <span className="sr-only">{t("newTab")}</span>
                        </a>
                      </Button>
                      {project.live && (
                        <Button size="sm" asChild>
                          <a href={project.live} target="_blank" rel="noreferrer noopener">
                            {t("live")}
                            <span className="sr-only">{t("newTab")}</span>
                            <ArrowUpRight />
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function trackPointer(event: MouseEvent<HTMLDivElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

function ProjectArt({ slug }: { slug: string }) {
  if (slug === "secram-pro") {
    return (
      <div className="absolute inset-x-5 top-5 font-mono text-[11px] leading-5 text-zinc-700 dark:text-zinc-200">
        <p>engine nmap</p>
        <p>host debian</p>
        <p>modules ready</p>
      </div>
    );
  }
  if (slug === "marh-lab") {
    return (
      <div className="absolute inset-x-5 top-5 grid grid-cols-2 gap-2">
        <span className="rounded-md border border-violet-500/30 bg-white/50 px-2 py-2 text-[11px] dark:bg-white/5">admin</span>
        <span className="rounded-md border border-violet-500/30 bg-white/50 px-2 py-2 text-[11px] dark:bg-white/5">member</span>
      </div>
    );
  }
  if (slug === "exif-forensics-tool") {
    return (
      <div className="absolute inset-x-5 top-5 space-y-1 font-mono text-[11px] text-zinc-700 dark:text-zinc-200">
        <p>format image</p>
        <p>fields exif</p>
        <p>mode review</p>
      </div>
    );
  }
  if (slug === "BinaryPortraitStudio") {
    return (
      <div className="absolute top-5 left-5 grid grid-cols-8 gap-1" aria-hidden="true">
        {Array.from({ length: 32 }, (_, index) => (
          <span key={index} className={`size-2 rounded-[2px] ${index % 3 === 0 ? "bg-pink-500/80" : "bg-zinc-950/15 dark:bg-white/20"}`} />
        ))}
      </div>
    );
  }
  return (
    <div className="absolute inset-x-5 top-6 space-y-2">
      <div className="h-2 w-4/5 rounded-full bg-amber-500/50" />
      <div className="h-2 w-3/5 rounded-full bg-zinc-950/15 dark:bg-white/25" />
      <div className="h-2 w-2/5 rounded-full bg-amber-500/30" />
    </div>
  );
}
