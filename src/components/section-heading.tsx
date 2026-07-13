import { cn } from "@/lib/utils";
import { Reveal } from "@/components/reveal";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  onDark = false,
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  onDark?: boolean;
  action?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        action && "sm:flex-row sm:items-end sm:justify-between sm:text-left",
      )}
    >
      <Reveal className="max-w-3xl">
        {eyebrow && (
          <div className="mb-3 flex items-center gap-2.5">
            <span className="h-px w-8 bg-red" />
            <span
              className={cn(
                "text-xs font-semibold uppercase tracking-[0.2em]",
                onDark ? "text-blue-300" : "text-blue",
              )}
            >
              {eyebrow}
            </span>
          </div>
        )}
        <h2
          className={cn(
            "font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem] text-balance",
            onDark ? "text-white" : "text-navy",
          )}
        >
          {title}
        </h2>
        {description && (
          <p
            className={cn(
              "mt-4 text-base leading-relaxed sm:text-lg",
              onDark ? "text-blue-300" : "text-muted",
            )}
          >
            {description}
          </p>
        )}
      </Reveal>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
