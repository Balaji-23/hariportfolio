import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className = "",
}: {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`relative py-24 ${className}`}>
      <div className="mx-auto max-w-6xl px-4">
        <Reveal className="max-w-3xl mx-auto text-center mb-14">
          {eyebrow && (
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs font-medium text-brand mb-4">
              <span className="h-1 w-1 rounded-full bg-[var(--cyan-accent)]" />
              {eyebrow}
            </div>
          )}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">{title}</h2>
          {description && (
            <p className="mt-4 text-muted-foreground text-base sm:text-lg">{description}</p>
          )}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
