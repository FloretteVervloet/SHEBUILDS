import Section from "./Section";
import Reveal from "./Reveal";
import GeoShape from "./GeoShape";

export default function Closing() {
  return (
    <Section theme="light" rule>
      <GeoShape
        variant="3-moss"
        width={760}
        opacity={0.12}
        parallax={120}
        className="left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:block"
      />
      <div className="relative mx-auto max-w-5xl text-center">
        <Reveal>
          <h2 className="font-display text-5xl font-700 leading-[0.95] tracking-tight md:text-7xl lg:text-[7rem]">
            Wij vrouwen,
            <br />
            wij <span className="text-cobalt">bouwen</span>.
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mt-8 font-display text-xl font-500 text-black/70 md:text-2xl">
            Deze keer bouwen we het goed.
          </p>
        </Reveal>
        <Reveal delay={0.25}>
          <a
            href="#wachtlijst"
            className="group mt-12 inline-flex items-center gap-3 bg-cobalt px-8 py-4 font-display text-sm font-500 uppercase tracking-[0.14em] text-white transition-transform duration-300 hover:-translate-y-1"
          >
            Schrijf je in op de wachtlijst
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </Reveal>
      </div>
    </Section>
  );
}
