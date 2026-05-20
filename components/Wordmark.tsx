type WordmarkProps = {
  className?: string;
  theme?: "dark" | "light";
};

/**
 * SHEBUILDS wordmark with the "AI" badge.
 * dark  = on Moss: SHE signal, BUILDS white, badge signal/moss
 * light = on Software Grey: SHE cobalt, BUILDS black, badge black/white
 */
export default function Wordmark({ className = "", theme = "dark" }: WordmarkProps) {
  const she = theme === "dark" ? "text-signal" : "text-cobalt";
  const builds = theme === "dark" ? "text-white" : "text-black";
  const badge =
    theme === "dark" ? "bg-signal text-moss" : "bg-black text-white";

  return (
    <span
      className={`inline-flex items-center font-display font-700 leading-none tracking-tight ${className}`}
    >
      <span className={she}>SHE</span>
      <span className={builds}>BUILDS</span>
      <span className={`ai-badge ${badge}`}>AI</span>
    </span>
  );
}
