import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { domainKey, groupKey } from "@/content/copy";
import { domains, groupsByDomain, skillLabel, skillMatches, skills } from "@/content/skills";
import type { Domain } from "@/content/types";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useSite } from "@/lib/site";

const tabs: { id: "all" | Domain; key: "tabAll" | "tabLinux" | "tabNet" | "tabSec" | "tabSoft" | "tabDesign" }[] = [
  { id: "all", key: "tabAll" },
  { id: "linux", key: "tabLinux" },
  { id: "network", key: "tabNet" },
  { id: "security", key: "tabSec" },
  { id: "software", key: "tabSoft" },
  { id: "design", key: "tabDesign" },
];

function toneFor(domain: Domain, group: string) {
  if (group === "tools") return "security" as const;
  if (group === "def") return "defense" as const;
  if (domain === "linux") return "linux" as const;
  if (domain === "network") return "network" as const;
  if (domain === "software") return "software" as const;
  return "design" as const;
}

export function SkillsSection() {
  const { t, lang } = useSite();
  const [tab, setTab] = useState("all");
  const [query, setQuery] = useState("");

  const visibleDomains = domains.filter((domain) => tab === "all" || tab === domain);
  const matched = useMemo(() => skills.filter((skill) => skillMatches(skill, query)), [query]);
  const count = matched.filter((skill) => tab === "all" || skill.domain === tab).length;
  const countLabel = lang === "tr" ? `${count} sonuç` : `${count} result${count === 1 ? "" : "s"}`;

  return (
    <section id="skills" className="scroll-mt-24 border-t border-zinc-200 py-20 dark:border-white/10 lg:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{t("skillsTitle")}</h2>
          <p className="mt-3 text-zinc-600 dark:text-zinc-400">{t("skillsLede")}</p>
        </div>
        <Tabs value={tab} onValueChange={setTab} className="mt-8">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <TabsList aria-label={t("filtersLabel")}>
              {tabs.map((item) => (
                <TabsTrigger key={item.id} value={item.id}>
                  {t(item.key)}
                </TabsTrigger>
              ))}
            </TabsList>
            <div className="relative w-full lg:max-w-xs">
              <label htmlFor="skill-search" className="sr-only">
                {t("searchLabel")}
              </label>
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-zinc-500" />
              <Input
                id="skill-search"
                value={query}
                onChange={(event) => {
                const value = event.target.value;
                setQuery(value);
                if (value.trim()) setTab("all");
              }}
                placeholder={t("searchPlaceholder")}
                className="pl-9"
              />
            </div>
          </div>
          <p className="mt-4 font-mono text-xs text-zinc-500" aria-live="polite">
            {countLabel}
          </p>
          <div className="mt-6 space-y-10">
            {count === 0 && <p className="text-zinc-500">{t("noResults")}</p>}
            {visibleDomains.map((domain) => {
              const domainSkills = matched.filter((skill) => skill.domain === domain);
              if (!domainSkills.length) return null;
              const meta = domainKey[domain];
              return (
                <div key={domain}>
                  <div className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b border-zinc-200 pb-3 dark:border-white/10">
                    <h3 className="text-lg font-semibold tracking-tight">{t(meta.title)}</h3>
                    <p className="max-w-xl text-sm text-zinc-500">{t(meta.lede)}</p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {groupsByDomain[domain].map((group) => {
                      const items = domainSkills.filter((skill) => skill.group === group);
                      if (!items.length) return null;
                      return (
                        <article
                          key={group}
                          className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-white/10 dark:bg-zinc-900/60"
                        >
                          <h4 className="text-sm font-semibold">{t(groupKey[group])}</h4>
                          <ul className="mt-3 flex flex-wrap gap-1.5">
                            {items.map((skill) => (
                              <li key={`${skill.domain}-${skill.group}-${skill.en}-${skill.tr}`}>
                                <Badge tone={toneFor(domain, group)}>{skillLabel(skill, lang)}</Badge>
                              </li>
                            ))}
                          </ul>
                        </article>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </Tabs>
      </div>
    </section>
  );
}
