import React from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { socialsData } from "../../data/socialsData";

const keywords = [
  "Inteligencia artificial",
  "Cloud computing",
  "Software",
  "Data",
  "TypeScript",
  ".NET Core",
  "APIs",
];

function Landing() {
  return (
    <section id="home" className="pb-20 pt-16 md:pt-20">
      <div
        className="neon-banner relative w-full overflow-hidden py-12 md:min-h-[39rem] md:py-16"
      >
        <div className="banner-neon-art" aria-hidden="true">
          <svg className="banner-neon-svg" viewBox="0 0 1600 700" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="neon-trace" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#e9a6bd" />
                <stop offset="0.52" stopColor="#b9a9dc" />
                <stop offset="1" stopColor="#a8d7dc" />
              </linearGradient>
              <filter id="neon-glow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <g className="neon-circuit" stroke="url(#neon-trace)" filter="url(#neon-glow)">
              <path d="M0 126h142l44-44h128l34-34h92" />
              <path d="M0 164h104l58 58h116l40 40h84" />
              <path d="M0 536h102l52-52h112l38-38h105" />
              <path d="M1600 104h-120l-46 46h-125l-46 46h-85" />
              <path d="M1600 148h-78l-62 62h-92l-44 44h-94" />
              <path d="M1600 562h-140l-44-44h-116l-42-42h-84" />
              <path d="M130 126v-66m288-12v72m-234 160v-46m-82 298v-64m116-52v-72m118-14v50" />
              <path d="M1454 150v-66m-145 112v-64m113 418v-64m-126-68v-70" />
              <circle cx="142" cy="126" r="4" />
              <circle cx="440" cy="48" r="4" />
              <circle cx="182" cy="484" r="4" />
              <circle cx="1480" cy="104" r="4" />
              <circle cx="1348" cy="210" r="4" />
              <circle cx="1416" cy="518" r="4" />
            </g>

            <g className="neon-binary">
              <text x="88" y="350">01010110</text>
              <text x="88" y="374">10100101</text>
              <text x="88" y="398">01101001</text>
              <text x="88" y="422">11010010</text>
              <text x="88" y="446">01001101</text>
              <text x="1370" y="332">10110100</text>
              <text x="1370" y="356">01001011</text>
              <text x="1370" y="380">11010010</text>
              <text x="1370" y="404">00101101</text>
              <text x="1370" y="428">10100110</text>
            </g>

            <g className="neon-cloud" stroke="url(#neon-trace)" filter="url(#neon-glow)">
              <path d="M1128 275h195c30 0 54-23 54-52 0-28-22-51-50-53-10-38-44-65-84-65-38 0-71 25-82 60-7-3-15-5-23-5-31 0-56 24-56 54 0 4 0 8 1 11-27 4-47 27-47 55 0 31 25 56 56 56h36" />
              <path d="M1194 307h128" />
            </g>
          </svg>
        </div>
        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-8 px-6 md:min-h-[27rem] md:grid-cols-[1.2fr_0.8fr] md:gap-0">
          <div>
            <p className="glass-chip inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm text-muted shadow-sm">
              <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_10px_rgb(var(--accent)/0.55)]" />
              Disponible para nuevos proyectos
            </p>

            <h1 className="mt-7 max-w-2xl text-[clamp(2.6rem,6vw,5rem)] font-semibold leading-[1.02]">
              Ingeniería, tecnología e innovación.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              Soy <span className="font-medium text-ink">Cecilia Barranco</span>. Desarrollo soluciones digitales
              integrando inteligencia artificial, cloud computing, software y data para transformar ideas en productos
              tecnológicos escalables.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#projects" className="neon-cta rounded-full px-6 py-3 font-medium">
                Explorar proyectos
              </a>
              <a href="#contacts" className="glass-chip rounded-full px-6 py-3 transition-colors hover:border-accent hover:text-accent">
                Hablemos
              </a>
              <a href={socialsData.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="glass-chip grid h-12 w-12 place-items-center rounded-full text-muted transition-colors hover:border-accent hover:text-accent">
                <FaGithub aria-hidden="true" />
              </a>
              <a href={socialsData.linkedIn} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="glass-chip grid h-12 w-12 place-items-center rounded-full text-muted transition-colors hover:border-accent hover:text-accent">
                <FaLinkedinIn aria-hidden="true" />
              </a>
            </div>
          </div>

          <ul className="keyword-constellation" aria-label="Tecnologías y áreas de especialidad">
            {keywords.map((keyword) => (
              <li key={keyword} className="keyword-tag glass-chip">{keyword}</li>
            ))}
          </ul>
        </div>
      </div>

    </section>
  );
}

export default Landing;
