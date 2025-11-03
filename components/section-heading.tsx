import clsx from "clsx";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description: string;
  theme?: "light" | "dark";
}

export function SectionHeading({ eyebrow, title, description, theme = "light" }: SectionHeadingProps) {
  const isDark = theme === "dark";
  return (
    <div className="space-y-3">
      <span
        className={clsx(
          "inline-flex items-center rounded-full px-4 py-1 text-xs font-semibold uppercase tracking-wide",
          isDark ? "bg-white/10 text-white/80" : "bg-brand.primary/10 text-brand.primary"
        )}
      >
        {eyebrow}
      </span>
      <h2
        className={clsx(
          "text-3xl font-bold sm:text-4xl",
          isDark ? "text-white" : "text-brand.dark"
        )}
      >
        {title}
      </h2>
      <p
        className={clsx(
          "max-w-3xl text-base sm:text-lg",
          isDark ? "text-white/70" : "text-brand.dark/80"
        )}
      >
        {description}
      </p>
    </div>
  );
}
