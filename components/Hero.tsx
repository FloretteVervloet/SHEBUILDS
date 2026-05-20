"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Brandmark from "./Brandmark";

const lines = ["Eerst het", "fundament.", "Dan de tools."];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-moss px-6 pb-24 pt-32 md:px-10"
    >
      {/* Rotating brandmark, bleeding off the right edge */}
      <div className="pointer-events-none absolute -right-40 top-1/2 hidden -translate-y-1/2 opacity-90 md:block lg:-right-24">
        <Brandmark variant="outline-signal" spin={90} size={620} />
      </div>
      {/* Soft signal glow behind the mark */}
      <div className="pointer-events-none absolute right-0 top-1/2 hidden h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-signal/10 blur-[120px] md:block" />

      <div className="relative mx-auto w-full max-w-7xl">
        <motion.span
          className="kicker text-signal"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Wachtlijst — opent binnenkort
        </motion.span>

        <h1 className="mt-6 font-display font-700 text-hero text-white">
          {lines.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className="block"
                initial={{ y: "115%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.95,
                  ease: [0.22, 1, 0.36, 1],
                  delay: 0.2 + i * 0.11,
                }}
              >
                {line === "fundament." ? (
                  <span className="text-signal">{line}</span>
                ) : (
                  line
                )}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="mt-8 max-w-md font-body text-lg leading-relaxed text-white/75 md:text-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.7 }}
        >
          SHEBUILDS AI opent binnenkort. Schrijf je in op de wachtlijst.
        </motion.p>

        <motion.div
          className="mt-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
        >
          <a
            href="#wachtlijst"
            className="group inline-flex items-center gap-3 bg-cobalt px-8 py-4 font-display text-sm font-500 uppercase tracking-[0.14em] text-white transition-transform duration-300 hover:-translate-y-1"
          >
            Schrijf je in
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </motion.div>
      </div>

      {/* Scroll cue — the brand arrow */}
      <motion.a
        href="#herkenning"
        aria-label="Scroll naar beneden"
        className="absolute bottom-8 left-6 flex items-center gap-3 md:left-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.1 }}
      >
        <span className="font-display text-xs uppercase tracking-[0.3em] text-white/50">
          Scroll
        </span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image
            src="/brand/arrow.svg"
            alt=""
            width={14}
            height={19}
            className="h-5 w-auto"
          />
        </motion.span>
      </motion.a>
    </section>
  );
}
