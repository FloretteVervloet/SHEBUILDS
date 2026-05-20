import Section from "./Section";
import Reveal from "./Reveal";
import Brandmark from "./Brandmark";

export default function WaitlistForm() {
  return (
    <Section theme="dark" id="wachtlijst" rule>
      <div className="pointer-events-none absolute -left-40 bottom-0 opacity-30">
        <Brandmark variant="outline-signal" spin={140} size={420} />
      </div>

      <div className="relative mx-auto max-w-2xl text-center">
        <Reveal>
          <span className="kicker justify-center text-signal">
            05 — Inschrijven
          </span>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-6 font-display text-4xl font-700 leading-[1.02] tracking-tight text-white md:text-6xl">
            Schrijf je in op de{" "}
            <span className="text-signal">wachtlijst</span>.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="ml-form-wrapper mx-auto mt-12 w-full max-w-xl rounded-sm bg-white/[0.04] p-6 ring-1 ring-white/10 md:p-8">
            {/* MailerLite embedded form — rendered as-is by the universal script */}
            <div className="ml-embedded" data-form="k3uMPR" />
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mx-auto mt-8 max-w-md font-body text-sm text-software/60">
            Door je in te schrijven krijg je updates over SHEBUILDS AI.
            Uitschrijven kan met één klik.
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
