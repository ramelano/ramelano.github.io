import { Award, Languages } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useSite } from "@/lib/site";

export function CredentialsSection() {
  const { t } = useSite();
  return (
    <section id="focus" className="scroll-mt-24 border-t border-zinc-200 py-20 dark:border-white/10 lg:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{t("focusTitle")}</h2>
          <p className="mt-3 text-zinc-600 dark:text-zinc-400">{t("focusLede")}</p>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-5">
          <Card className="p-6 md:col-span-3">
            <div className="flex items-center gap-2 text-sm font-medium text-zinc-500">
              <Award className="size-4" />
              {t("certTitle")}
            </div>
            <ul className="mt-5 space-y-4">
              <li className="border-t border-zinc-200 pt-4 text-lg font-medium tracking-tight dark:border-white/10">
                {t("certOne")}
              </li>
              <li className="border-t border-zinc-200 pt-4 text-lg font-medium tracking-tight dark:border-white/10">
                {t("certTwo")}
              </li>
            </ul>
          </Card>
          <Card className="p-6 md:col-span-2">
            <div className="flex items-center gap-2 text-sm font-medium text-zinc-500">
              <Languages className="size-4" />
              {t("langTitle")}
            </div>
            <ul className="mt-5 space-y-4">
              <li className="border-t border-zinc-200 pt-4 font-medium dark:border-white/10">{t("langTr")}</li>
              <li className="border-t border-zinc-200 pt-4 font-medium dark:border-white/10">{t("langEn")}</li>
            </ul>
          </Card>
        </div>
      </div>
    </section>
  );
}
