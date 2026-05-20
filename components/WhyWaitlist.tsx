import Section from "./Section";
import Reveal from "./Reveal";

const items = [
  {
    index: "01",
    text: "Je hoort als eerste wanneer SHEBUILDS AI opent.",
  },
  {
    index: "02",
    text: "Je krijgt voorrang op een plek. De capaciteit van de eerste lancering is beperkt.",
  },
  {
    index: "03",
    text: "Je krijgt early-bird voorwaarden die later niet meer terugkomen.",
  },
];

export default function WhyWaitlist() {
  return (
    <Section theme="light" rule>
      <Reveal>
        <span className="kicker text-cobalt">04 — De wachtlijst</span>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-6 max-w-3xl font-display text-4xl font-700 leading-[1.02] tracking-tight md:text-6xl">
          Wat de wachtlijst oplevert
        </h2>
      </Reveal>

      <ul className="mt-16 border-t border-black/15">
        {items.map((item, i) => (
          <Reveal key={item.index} delay={i * 0.08}>
            <li className="group flex flex-col gap-3 border-b border-black/15 py-8 transition-colors hover:bg-black/[0.03] md:flex-row md:items-center md:gap-12 md:px-2">
              <span className="font-display text-4xl font-700 leading-none text-cobalt md:text-6xl">
                {item.index}
              </span>
              <span className="font-display text-xl font-500 leading-snug text-black transition-transform duration-300 group-hover:translate-x-2 md:text-3xl">
                {item.text}
              </span>
            </li>
          </Reveal>
        ))}
      </ul>

      <Reveal delay={0.2}>
        <p className="mt-10 max-w-2xl font-body text-base leading-relaxed text-black/60">
          Geen wekelijkse nieuwsbrief. Geen funnel. Een handvol mails wanneer er
          iets te vertellen is.
        </p>
      </Reveal>
    </Section>
  );
}
