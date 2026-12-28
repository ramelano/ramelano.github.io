import { useState } from "react";
import { useSite } from "@/lib/site";

const focusRows = [
  ["linux", "Debian · systemd · Bash"],
  ["network", "Nginx · OpenSSH · WireGuard"],
  ["security", "fail2ban · Nmap · Wireshark"],
  ["software", "Python · TypeScript · React"],
  ["design", "Photoshop · Illustrator · After Effects"],
] as const;

const stack = ["TypeScript", "React", "Supabase", "Python", "Linux", "GitHub Actions"];

type Command = "whoami" | "focus" | "stack";

export function TerminalCard() {
  const { t } = useSite();
  const [command, setCommand] = useState<Command>("whoami");

  return (
    <aside
      className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xl shadow-zinc-900/5 dark:border-white/10 dark:bg-zinc-950/80 dark:shadow-black/40"
      aria-label={t("terminalLabel")}
    >
      <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3 font-mono text-xs text-zinc-500 dark:border-white/10">
        <span>ramelano@linux:~</span>
        <span>bash</span>
      </div>
      <div className="min-h-64 px-4 py-4 font-mono text-[13px] leading-6 text-zinc-700 dark:text-zinc-300">
        {command === "whoami" && (
          <>
            <p>
              <Prompt /> whoami
              <Caret />
            </p>
            <p className="text-zinc-950 dark:text-zinc-50">ramelano</p>
            <p className="mt-4">
              <Prompt /> focus --list
            </p>
            <FocusRows />
          </>
        )}
        {command === "focus" && (
          <>
            <p>
              <Prompt /> focus --list
              <Caret />
            </p>
            <FocusRows />
          </>
        )}
        {command === "stack" && (
          <>
            <p>
              <Prompt /> stack --print
              <Caret />
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {stack.map((item) => (
                <li key={item} className="rounded-md border border-zinc-200 px-2 py-0.5 text-zinc-950 dark:border-white/10 dark:text-zinc-50">
                  {item}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
      <div className="flex flex-wrap gap-2 border-t border-zinc-200 px-3 py-3 dark:border-white/10">
        {(
          [
            ["whoami", "termWhoami"],
            ["focus", "termFocus"],
            ["stack", "termStack"],
          ] as const
        ).map(([id, key]) => (
          <button
            key={id}
            type="button"
            aria-pressed={command === id}
            onClick={() => setCommand(id)}
            className={`h-8 rounded-md px-2.5 font-mono text-xs ${command === id ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950" : "text-zinc-500 hover:bg-zinc-100 dark:hover:bg-white/5"}`}
          >
            {t(key)}
          </button>
        ))}
      </div>
    </aside>
  );
}

function Prompt() {
  return <span className="text-emerald-600 dark:text-emerald-400">ramelano@linux:~$ </span>;
}

function Caret() {
  return <span className="caret ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 bg-zinc-950 align-middle dark:bg-zinc-50" aria-hidden="true" />;
}

function FocusRows() {
  return (
    <dl className="mt-2 grid gap-1">
      {focusRows.map(([key, value]) => (
        <div key={key} className="grid grid-cols-[92px_1fr] gap-2">
          <dt className="text-emerald-700 dark:text-emerald-300">{key}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
