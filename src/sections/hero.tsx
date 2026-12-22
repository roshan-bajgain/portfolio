"use client";

import { ArrowDown, Download } from "lucide-react";
import { motion, type Variants } from "motion/react";
import { socialIcons } from "@/components/icons/brand-icons";
import { StackScene } from "@/components/motion/stack-scene";
import { easeOut } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { site, socials } from "@/data/site";

const stagger: Variants = { show: { transition: { staggerChildren: 0.075, delayChildren: 0.05 } } };
const word: Variants = { hidden: { y: "108%" }, show: { y: 0, transition: { duration: 0.85, ease: easeOut } } };
const rise: Variants = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOut } } };

/** Each word slides up from behind an invisible edge. */
function RevealWords({ text }: { text: string }) {
  return text.split(" ").map((part, index) => (
    <span key={index}>
      <span className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom">
        <motion.span data-motion variants={word} className="inline-block">
          {part}
        </motion.span>
      </span>{" "}
    </span>
  ));
}

export function Hero() {
  return (
    <section id="home" className="relative isolate overflow-clip">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-[4%] right-[-12%] size-[52rem] max-w-none animate-drift rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)]" />
      </div>

      <div className="shell grid min-h-svh items-center gap-x-8 gap-y-14 pt-28 pb-20 lg:grid-cols-[1.12fr_1fr] lg:pt-20">
        <motion.div initial="hidden" animate="show" variants={stagger}>
          <motion.p data-motion variants={rise} className="flex items-center gap-2.5 text-[0.95rem] text-muted">
            <span className="size-2 rounded-full bg-ok" />
            {site.availability}
          </motion.p>
          <h1 className="mt-6 text-display">
            <RevealWords text={`Hi, I'm ${site.name}.`} />
          </h1>
          <motion.p data-motion variants={rise} className="mt-5 text-2xl tracking-tight text-accent-text sm:text-3xl">
            {site.title}.
          </motion.p>
          <motion.p data-motion variants={rise} className="mt-5 max-w-[46ch] text-lg leading-relaxed text-muted">
            {site.heroIntro}
          </motion.p>
          <motion.div data-motion variants={rise} className="mt-9 flex flex-wrap items-center gap-3">
            <ButtonLink href="#projects" size="lg">
              Explore My Work
            </ButtonLink>
            <ButtonLink href={site.resume} download variant="outline" size="lg">
              <Download />
              Download Resume
            </ButtonLink>
            <span className="flex">
              {socials.map((social) => {
                const Icon = socialIcons[social.id];
                return (
                  <ButtonLink key={social.id} href={social.url} external variant="ghost" size="icon" aria-label={`${social.label} (opens in a new tab)`}>
                    <Icon />
                  </ButtonLink>
                );
              })}
            </span>
          </motion.div>
        </motion.div>

        <StackScene />
      </div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-5 left-1/2 hidden size-11 -translate-x-1/2 place-items-center rounded-full text-muted transition-colors hover:text-fg lg:grid"
      >
        <ArrowDown className="size-5 animate-float" />
      </a>
    </section>
  );
}
