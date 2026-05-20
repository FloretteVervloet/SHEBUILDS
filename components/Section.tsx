import type { ReactNode } from "react";

type Theme = "dark" | "light";

type SectionProps = {
  children: ReactNode;
  theme?: Theme;
  id?: string;
  className?: string;
  rule?: boolean;
};

/**
 * Standard section shell. `dark` = Moss Green bg / white text,
 * `light` = Software Grey bg / Core Black text.
 * Alternation is enforced by callers in page.tsx.
 */
export default function Section({
  children,
  theme = "dark",
  id,
  className = "",
  rule = false,
}: SectionProps) {
  const bg = theme === "dark" ? "bg-moss text-white" : "bg-software text-black";
  return (
    <section id={id} className={`relative overflow-hidden ${bg} ${className}`}>
      {rule && <div className="signal-rule" />}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 md:px-10 md:py-32 lg:py-40">
        {children}
      </div>
    </section>
  );
}
