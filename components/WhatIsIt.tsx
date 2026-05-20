import Section from "./Section";
import Reveal from "./Reveal";
import Brandmark from "./Brandmark";

export default function WhatIsIt() {
  return (
    <Section theme="dark" rule>
      <div className="pointer-events-none absolute -right-32 -top-20 opacity-40">
        <Brandmark variant="outline-signal" spin={120} size={460} />
      </div>

      <Reveal>
        <span className="kicker text-signal">03 — De lancering</span>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-6 max-w-4xl font-display text-4xl font-700 leading-[1.02] tracking-tight text-white md:text-6xl">
          SHEBUILDS AI is de{" "}
          <span className="text-signal">eerste lancering</span>.
        </h2>
      </Reveal>

      <div className="mt-14 grid gap-10 md:grid-cols-2 lg:gap-16">
        <Reveal delay={0.1}>
          <p className="font-body text-lg leading-relaxed text-white/80 md:text-xl">
            Een online traject voor vrouwelijke ondernemers die hun bedrijf
            structureel sterker willen maken. AI komt erbij als laag op een
            sterk fundament. Losse trucjes blijven achter.
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="space-y-8 font-body text-lg leading-relaxed text-white/80">
            <div>
              <span className="kicker mb-3 text-signal">Voor wie</span>
              <p>
                Voor jou als je al iets hebt staan. Een aanbod dat verkoopt,
                klanten die terugkomen, omzet die er is. Je loopt vast op de
                operatie. De visie zit goed.
              </p>
            </div>
            <div>
              <span className="kicker mb-3 text-signal">Wat je leert</span>
              <p>
                Hoe je je bedrijf opbouwt zodat het werkt als jij er niet bij
                bent. Zodat je kan delegeren aan een team, aan AI, aan een
                werkwijze die jou niet bij elke kleine beslissing nodig heeft.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
