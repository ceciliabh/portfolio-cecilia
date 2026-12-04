import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { experienceData } from "../../data/experienceData";
import { socialsData } from "../../data/socialsData";
import { parseMonth } from "../../utils/period";
import neonBanner from "../../assets/png/Neon_Banner.png";

// Pista de carrera profesional: cada rol es una barra posicionada por sus fechas reales.
function CareerTrack() {
  const reduce = useReducedMotion();
  const roles = [...experienceData].reverse();
  const starts = roles.map((r) => parseMonth(r.startYear));
  const ends = roles.map((r) => parseMonth(r.endYear) + 1);
  const firstYear = Math.floor(Math.min(...starts) / 12);
  const min = firstYear * 12;
  const max = Math.max(...ends) + 2;
  const pct = (m) => ((m - min) / (max - min)) * 100;
  const years = [];
  for (let y = firstYear; y * 12 < max; y++) years.push(y);

  return (
    <div className="mt-20 border-t border-line/15 pt-8" role="img" aria-label="Línea de tiempo de mi trayectoria profesional">
      <div className="grid gap-x-6 md:grid-cols-[13rem_1fr]">
        <div className="hidden md:block" />
        <div className="relative mb-3 h-5 font-mono text-xs text-muted">
          {years.map((y) => (
            <span key={y} className="absolute -translate-x-1/2 first:translate-x-0" style={{ left: `${pct(y * 12)}%` }}>
              {y}
            </span>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {roles.map((r, i) => (
          <div key={i} className="grid items-center gap-x-6 gap-y-1.5 md:grid-cols-[13rem_1fr]">
            <div className="text-sm">
              <span className="text-ink">{r.company}</span>
              <span className="block text-xs text-muted">{r.jobtitle.split("–")[0].trim()}</span>
            </div>
            <div className="relative h-7">
              {years.map((y) => (
                <span key={y} className="absolute inset-y-0 w-px bg-line/10" style={{ left: `${pct(y * 12)}%` }} />
              ))}
              <motion.span
                className="absolute inset-y-1 origin-left rounded-sm bg-gradient-to-r from-signal to-accent"
                style={{ left: `${pct(starts[i])}%`, width: `${pct(ends[i]) - pct(starts[i])}%` }}
                initial={reduce ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.7, delay: 0.5 + i * 0.25, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Landing() {
  return (
    <section id="home" className="pb-20 pt-16 md:pt-20">
      <div
        className="neon-banner relative w-full overflow-hidden py-12 md:min-h-[39rem] md:py-16"
        style={{
          backgroundImage: `linear-gradient(90deg, rgb(248 244 239 / 0.97) 0%, rgb(248 244 239 / 0.9) 42%, rgb(248 244 239 / 0.66) 100%), url(${neonBanner})`,
        }}
      >
        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-8 px-6 md:min-h-[27rem] md:grid-cols-[1.2fr_0.8fr] md:gap-0">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/50 px-3 py-1 text-sm text-muted shadow-sm backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_10px_rgb(var(--accent)/0.55)]" />
              Disponible para nuevos proyectos
            </p>

            <h1 className="mt-7 max-w-2xl text-[clamp(2.6rem,6vw,5rem)] font-semibold leading-[1.02]">
              Diseño y construyo productos digitales con propósito.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              Soy <span className="font-medium text-ink">Cecilia Barranco</span>, ingeniera Frontend y Fullstack. Creo
              experiencias web que conectan personas, ideas y tecnología.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#projects" className="rounded-full bg-accent px-6 py-3 font-medium text-white transition-transform hover:-translate-y-0.5">
                Explorar proyectos
              </a>
              <a href="#contacts" className="rounded-full border border-line/40 bg-white/45 px-6 py-3 transition-colors hover:border-accent hover:text-accent">
                Hablemos
              </a>
              <a href={socialsData.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid h-12 w-12 place-items-center rounded-full border border-line/40 bg-white/45 text-muted transition-colors hover:border-accent hover:text-accent">
                <FaGithub aria-hidden="true" />
              </a>
              <a href={socialsData.linkedIn} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid h-12 w-12 place-items-center rounded-full border border-line/40 bg-white/45 text-muted transition-colors hover:border-accent hover:text-accent">
                <FaLinkedinIn aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="orbit-stage relative mx-auto hidden aspect-square w-full max-w-[23rem] md:grid" aria-hidden="true">
            <span className="orbit-ring orbit-ring-outer" />
            <span className="orbit-ring orbit-ring-inner" />
            <span className="orbit-planet" />
            <span className="orbit-tag orbit-tag-civic">Plataformas cívicas</span>
            <span className="orbit-tag orbit-tag-commerce">E-commerce</span>
            <span className="orbit-tag orbit-tag-ai">IA &amp; producto</span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6">
        <CareerTrack />
      </div>
    </section>
  );
}

export default Landing;
