import Section from "./Section";
import Reveal from "./Reveal";
import GeoShape from "./GeoShape";

export default function Recognition() {
  return (
    <Section theme="light" rule id="herkenning">
      <GeoShape
        variant="3-moss"
        width={520}
        opacity={0.15}
        className="-right-20 top-10 hidden lg:block"
      />
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <Reveal>
            <span className="kicker text-cobalt">01 — Herkenning</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 font-display text-4xl font-700 leading-[1.04] tracking-tight md:text-5xl lg:text-[3.4rem]">
              Je bedrijf draait. Het draait omdat{" "}
              <span className="text-cobalt">jij draait</span>.
            </h2>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="lg:col-span-6 lg:pt-16">
          <div className="space-y-6 font-body text-lg leading-relaxed text-black/80">
            <p>
              Je hebt al iets gebouwd. Een aanbod dat verkoopt, klanten die je
              kennen, een naam die begint te betekenen.
            </p>
            <p>
              En tegelijk loopt alles via jou. Jij neemt de beslissing. Jij
              controleert. Jij bent de spil.
            </p>
            <p>
              Je probeerde een tool. Een proces. Een VA. Het hielp even, en dan
              liep het vast op iets anders.
            </p>
            <p className="font-display text-xl font-500 text-black">
              Dat is geen toeval. Op chaos iets zetten, creëert meer chaos.
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
