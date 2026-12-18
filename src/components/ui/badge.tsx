import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[11px] leading-5",
  {
    variants: {
      tone: {
        neutral: "border-zinc-300 bg-zinc-100 text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200",
        linux: "border-emerald-500/20 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300",
        network: "border-cyan-500/20 bg-cyan-500/10 text-cyan-800 dark:text-cyan-300",
        security: "border-rose-500/20 bg-rose-500/10 text-rose-800 dark:text-rose-300",
        defense: "border-amber-500/25 bg-amber-500/10 text-amber-800 dark:text-amber-300",
        software: "border-violet-500/20 bg-violet-500/10 text-violet-800 dark:text-violet-300",
        design: "border-pink-500/20 bg-pink-500/10 text-pink-800 dark:text-pink-300",
      },
    },
    defaultVariants: { tone: "neutral" },
  },
);

type BadgeProps = HTMLAttributes<HTMLSpanElement> & VariantProps<typeof badgeVariants>;

export function Badge({ className, tone, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ tone }), className)} {...props} />;
}
