import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionProps = {
  id: string;
  eyebrow?: string;
  title: string;
  children: ReactNode;
  className?: string;
};

export function Section({ id, eyebrow, title, children, className }: SectionProps) {
  return (
    <section id={id} className={cn("border-t border-white/10 py-20", className)}>
      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="mb-10 max-w-3xl">
          {eyebrow ? (
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-accent-blue">
              {eyebrow}
            </p>
          ) : null}
          <h2 className="text-3xl font-semibold text-white md:text-5xl">{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}
