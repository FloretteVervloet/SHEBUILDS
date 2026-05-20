import Section from "./Section";
import Reveal from "./Reveal";
import GeoShape from "./GeoShape";

export default function Problem() {
  return (
    <Section theme="light" rule>
      <GeoShape
        variant="2-cobalt"
        width={620}
        opacity={0.12}
        className="-left-32 bottom-0 hidden lg:block"
      />
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <span className="kicker text-cobalt">02 — Het echte probleem</span>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-6 font-display text-4xl font-700 leading-[1.02] tracking-tight md:text-6xl">
            <span className="text-cobalt">90%</span> van wie AI gebruikt, zit
            vast op hetzelfde niveau.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-10 space-y-6 font-body text-lg leading-relaxed text-black/80 md:text-xl">
            <p>
              Een veredelde chatbot. Een skill erbij. Een agentje hier en daar.
              Het lost een taakje op en dan loopt het vast op iets anders.
            </p>
            <p className="border-l-2 border-cobalt pl-6 font-display text-2xl font-500 leading-snug text-black md:text-3xl">
              Een tool op een scheur lost de scheur niet op.
            </p>
            <p>
              SHEBUILDS begint bij wat eronder ligt. Bij de structuur van je
              bedrijf zelf. Welke processen lopen er echt? Waar hangt alles van
              jou af? Welke beslissingen moeten gedelegeerd kunnen worden en
              kunnen dat nu nog niet?
            </p>
            <p className="font-display text-xl font-500 text-black">
              Eerst dat. Dan AI.
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
