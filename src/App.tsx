import { ContactSection } from "@/components/contact-section";
import { CredentialsSection } from "@/components/credentials-section";
import { Hero } from "@/components/hero";
import { ProjectsSection } from "@/components/projects-section";
import { SiteHeader } from "@/components/site-header";
import { SkillsSection } from "@/components/skills-section";
import { useSite } from "@/lib/site";

export default function App() {
  const { t } = useSite();
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-zinc-900 focus:px-3 focus:py-2 focus:text-white"
      >
        {t("skip")}
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <Hero />
        <SkillsSection />
        <ProjectsSection />
        <CredentialsSection />
        <ContactSection />
      </main>
      <footer className="border-t border-zinc-200 dark:border-white/10">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-6 text-sm text-zinc-500 sm:px-6">
          <p>© 2026 ramelano</p>
          <a
            href="https://github.com/ramelano/ramelano.github.io/blob/main/LICENSE"
            className="text-zinc-800 underline-offset-4 hover:underline dark:text-zinc-200"
          >
            {t("footerLicense")}
          </a>
        </div>
      </footer>
    </>
  );
}
