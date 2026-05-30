import type { ReactNode } from "react";

type CardProps = {
  title: string;
  meta?: string;
  children: ReactNode;
};

export function Card({ title, meta, children }: CardProps) {
  return (
    <article className="rounded-lg border border-white/10 bg-surface-raised p-6">
      {meta ? <p className="mb-3 text-sm text-accent-purple">{meta}</p> : null}
      <h3 className="text-xl font-semibold text-white">{title}</h3>
      <div className="mt-4 text-sm leading-6 text-slate-300">{children}</div>
    </article>
  );
}
