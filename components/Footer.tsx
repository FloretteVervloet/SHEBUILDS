import Wordmark from "./Wordmark";

export default function Footer() {
  return (
    <footer className="bg-moss">
      <div className="signal-rule" />
      <div className="mx-auto w-full max-w-7xl px-6 py-12 md:px-10 md:py-16">
        <Wordmark theme="dark" className="text-3xl md:text-4xl" />
        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 md:flex-row md:items-center md:justify-between">
          <p className="font-body text-sm text-white/60">
            SHEBUILDS — een merk van Florette Vervloet
          </p>
          <a
            href="https://florettevervloet.be"
            className="link-underline font-body text-sm text-white/60 hover:text-signal"
            target="_blank"
            rel="noopener noreferrer"
          >
            florettevervloet.be
          </a>
        </div>
      </div>
    </footer>
  );
}
