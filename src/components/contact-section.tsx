import { ArrowUpRight } from "lucide-react";
import { GithubMark } from "@/components/github-mark";
import { useSite } from "@/lib/site";

export function ContactSection() {
  const { t } = useSite();
  return (
    <section id="contact" className="scroll-mt-24 py-20 lg:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 sm:p-10 dark:border-white/10 dark:bg-zinc-900/70">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(520px_circle_at_100%_0%,rgba(255,255,255,0.08),transparent_45%)]" />
          <p className="relative flex items-center gap-2 font-mono text-xs text-zinc-500">
            <GithubMark className="size-3.5" />
            GitHub
          </p>
          <h2 className="relative mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{t("contactTitle")}</h2>
          <p className="relative mt-3 max-w-xl text-zinc-600 dark:text-zinc-400">{t("contactLede")}</p>
          <a
            href="https://github.com/ramelano"
            target="_blank"
            rel="me noreferrer noopener"
            className="relative mt-8 inline-flex max-w-full items-center gap-3 text-2xl font-semibold tracking-tight break-all sm:text-4xl"
          >
            github.com/ramelano
            <span className="sr-only">{t("newTab")}</span>
            <ArrowUpRight className="size-7 shrink-0" />
          </a>
        </div>
      </div>
    </section>
  );
}
