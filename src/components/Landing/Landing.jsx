import React, { useEffect, useRef, useState } from "react";
import {
  motion as Motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiPause, FiPlay } from "react-icons/fi";
import { socialsData } from "../../data/socialsData";
import { projectsData } from "../../data/projectsData";

const keywords = [
  "Inteligencia artificial",
  "Cloud computing",
  "Software",
  "Data",
  "TypeScript",
  ".NET Core",
  "APIs",
];

const heroPastels = ["#FACAD3", "#D0C2EE", "#C9E0EE", "#F6CFCF"];

function MagneticLink({ children, className, ...props }) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();

  function move(event) {
    const noPointer = window.matchMedia("(max-width: 767px), (hover: none), (pointer: coarse)").matches;
    if (reduceMotion || noPointer || event.pointerType !== "mouse") return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.max(-6, Math.min(6, (event.clientX - (rect.left + rect.width / 2)) * 0.12));
    const y = Math.max(-6, Math.min(6, (event.clientY - (rect.top + rect.height / 2)) * 0.12));
    ref.current.style.transform = "translate(" + x + "px, " + y + "px)";
  }

  function reset() {
    if (ref.current) ref.current.style.transform = "";
  }

  return (
    <a ref={ref} className={"hero-magnetic " + className} onPointerMove={move} onPointerLeave={reset} {...props}>
      {children}
    </a>
  );
}

function ProjectWindow({ project, variant, enteringDelay, exiting, reduceMotion }) {
  const isAcademic = !project.demo;
  const entry = { y: 0, opacity: 1, scale: 1 };
  const exit = reduceMotion ? entry : { y: -90, opacity: 0, scale: 0.98 };

  return (
    <Motion.div
      className={"hero-window hero-window-" + variant + " glass-panel"}
      initial={reduceMotion ? false : { y: 70, opacity: 0, scale: 0.96 }}
      animate={exiting ? exit : entry}
      transition={{
        duration: reduceMotion ? 0 : exiting ? 0.28 : 0.75,
        delay: reduceMotion || exiting ? 0 : enteringDelay,
        ease: exiting ? [0.4, 0, 1, 1] : [0.16, 1, 0.3, 1],
      }}
      style={{ rotate: variant === "large" ? -5 : 7 }}
    >
      <div className="hero-window-bar">
        <span className="flex gap-1.5" aria-hidden="true">
          <i className="h-2.5 w-2.5 rounded-full bg-line/25" />
          <i className="h-2.5 w-2.5 rounded-full bg-line/25" />
          <i className="h-2.5 w-2.5 rounded-full bg-line/25" />
        </span>
        <span className="truncate rounded-md bg-white/70 px-2 py-0.5 font-mono text-[0.65rem] text-muted">
          {isAcademic ? "proyecto académico" : (() => {
            try { return new URL(project.demo).host; } catch { return ""; }
          })()}
        </span>
      </div>
      <div className="hero-window-image">
        {project.imageMobile && (
          <img src={project.imageMobile} alt="" aria-hidden="true" className="hero-window-mobile" loading="lazy" />
        )}
        <img
          src={project.image}
          alt=""
          aria-hidden="true"
          loading={variant === "large" ? "eager" : "lazy"}
          fetchPriority={variant === "large" ? "high" : "auto"}
          className={isAcademic ? "h-full w-full object-contain p-3" : "h-full w-full object-cover object-top"}
        />
      </div>
    </Motion.div>
  );
}

function Landing() {
  const sectionRef = useRef(null);
  const cycleTimeoutRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.35, once: false });
  const reduceMotion = useReducedMotion();
  const [projectIndex, setProjectIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [tabHidden, setTabHidden] = useState(() => document.hidden);

  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const ceciX = useSpring(cursorX, { stiffness: 160, damping: 24, mass: 0.45 });
  const ceciY = useSpring(cursorY, { stiffness: 160, damping: 24, mass: 0.45 });
  const windowsX = useSpring(cursorX, { stiffness: 150, damping: 22, mass: 0.5 });
  const windowsY = useSpring(cursorY, { stiffness: 150, damping: 22, mass: 0.5 });
  const liaX = useSpring(cursorX, { stiffness: 140, damping: 20, mass: 0.5 });
  const liaY = useSpring(cursorY, { stiffness: 140, damping: 20, mass: 0.5 });
  const tiltX = useSpring(useMotionValue(0), { stiffness: 150, damping: 22 });
  const tiltY = useSpring(useMotionValue(0), { stiffness: 150, damping: 22 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const ceciScrollX = useTransform(scrollYProgress, [0, 1], [-12, -110]);
  const liaScrollX = useTransform(scrollYProgress, [0, 1], [12, 110]);
  const windowsScrollY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const windowsScrollScale = useTransform(scrollYProgress, [0, 1], [1, 0.84]);

  const largeProject = projectsData[projectIndex];
  const smallProject = projectsData[(projectIndex + 1) % projectsData.length];

  useEffect(() => {
    if (tabHidden || !isInView || paused || reduceMotion || projectsData.length < 2) return undefined;
    const interval = window.setInterval(() => {
      if (cycleTimeoutRef.current) window.clearTimeout(cycleTimeoutRef.current);
      setExiting(true);
      cycleTimeoutRef.current = window.setTimeout(() => {
        setProjectIndex((current) => (current + 1) % projectsData.length);
        setExiting(false);
        cycleTimeoutRef.current = null;
      }, 280);
    }, 4000);

    return () => {
      window.clearInterval(interval);
      if (cycleTimeoutRef.current) window.clearTimeout(cycleTimeoutRef.current);
      cycleTimeoutRef.current = null;
      setExiting(false);
    };
  }, [isInView, paused, reduceMotion, tabHidden]);

  useEffect(() => {
    function onVisibilityChange() {
      setTabHidden(document.hidden);
    }
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  useEffect(() => () => {
    if (cycleTimeoutRef.current) window.clearTimeout(cycleTimeoutRef.current);
  }, []);

  function handlePointerMove(event) {
    const noPointer = window.matchMedia("(max-width: 767px), (hover: none), (pointer: coarse)").matches;
    if (reduceMotion || noPointer || event.pointerType !== "mouse") return;
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    cursorX.set(x * 8);
    cursorY.set(y * 8);
    windowsX.set(x * 18);
    windowsY.set(y * 18);
    liaX.set(x * 28);
    liaY.set(y * 28);
    tiltX.set(y * -4);
    tiltY.set(x * 4);
  }

  function handlePointerLeave() {
    cursorX.set(0);
    cursorY.set(0);
    windowsX.set(0);
    windowsY.set(0);
    liaX.set(0);
    liaY.set(0);
    tiltX.set(0);
    tiltY.set(0);
  }

  return (
    <section
      ref={sectionRef}
      id="home"
      className="hero-cinematic relative isolate min-h-[100svh] overflow-hidden"
      data-active={isInView}
      data-paused={paused}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ "--hero-pastel": heroPastels[projectIndex] }}
    >
      <div className="hero-pastel hero-pastel-one" aria-hidden="true" />
      <div className="hero-pastel hero-pastel-two" aria-hidden="true" />
      <div className="hero-pastel hero-pastel-three" aria-hidden="true" />

      <div className="banner-neon-art" aria-hidden="true">
        <svg className="banner-neon-svg" viewBox="0 0 1600 700" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="hero-neon-trace" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#e9a6bd" />
              <stop offset="0.52" stopColor="#b9a9dc" />
              <stop offset="1" stopColor="#a8d7dc" />
            </linearGradient>
            <filter id="hero-neon-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          <g className="neon-circuit" stroke="url(#hero-neon-trace)" filter="url(#hero-neon-glow)">
            <path pathLength="1" d="M0 126h142l44-44h128l34-34h92" />
            <path pathLength="1" d="M0 164h104l58 58h116l40 40h84" />
            <path pathLength="1" d="M0 536h102l52-52h112l38-38h105" />
            <path pathLength="1" d="M1600 104h-120l-46 46h-125l-46 46h-85" />
            <path pathLength="1" d="M1600 148h-78l-62 62h-92l-44 44h-94" />
            <path pathLength="1" d="M1600 562h-140l-44-44h-116l-42-42h-84" />
            <path pathLength="1" d="M130 126v-66m288-12v72m-234 160v-46m-82 298v-64m116-52v-72m118-14v50" />
            <path pathLength="1" d="M1454 150v-66m-145 112v-64m113 418v-64m-126-68v-70" />
            <circle cx="142" cy="126" r="4" /><circle cx="440" cy="48" r="4" />
            <circle cx="182" cy="484" r="4" /><circle cx="1480" cy="104" r="4" />
            <circle cx="1348" cy="210" r="4" /><circle cx="1416" cy="518" r="4" />
          </g>
          <g className="neon-binary">
            <text x="88" y="350">01010110</text><text x="88" y="374">10100101</text>
            <text x="88" y="398">01101001</text><text x="88" y="422">11010010</text>
            <text x="1370" y="332">10110100</text><text x="1370" y="356">01001011</text>
            <text x="1370" y="380">11010010</text><text x="1370" y="404">00101101</text>
          </g>
          <g className="neon-cloud" stroke="url(#hero-neon-trace)" filter="url(#hero-neon-glow)">
            <path pathLength="1" d="M1128 275h195c30 0 54-23 54-52 0-28-22-51-50-53-10-38-44-65-84-65-38 0-71 25-82 60-7-3-15-5-23-5-31 0-56 24-56 54 0 4 0 8 1 11-27 4-47 27-47 55 0 31 25 56 56 56h36" />
            <path pathLength="1" d="M1194 307h128" />
          </g>
        </svg>
      </div>

      <Motion.div
        data-word="ceci"
        className="hero-word hero-word-ceci"
        aria-hidden="true"
        style={{ x: useTransform([ceciX, ceciScrollX], ([px, sx]) => px + sx), y: ceciY }}
      >
        {"CECI".split("").map((letter, i) => (
          <Motion.span
            key={letter}
            initial={reduceMotion ? false : { x: -90, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: reduceMotion ? 0 : 1, delay: reduceMotion ? 0 : i * 0.035, ease: [0.16, 1, 0.3, 1] }}
          >
            {letter}
          </Motion.span>
        ))}
      </Motion.div>

      <Motion.div
        className="hero-windows"
        style={{
          x: windowsX,
          y: useTransform([windowsY, windowsScrollY], ([py, sy]) => py + sy),
          scale: windowsScrollScale,
          rotateX: tiltX,
          rotateY: tiltY,
        }}
      >
        <ProjectWindow key={"small-" + smallProject.id} project={smallProject} variant="small" enteringDelay={0.28} exiting={exiting} reduceMotion={reduceMotion} />
        <ProjectWindow key={"large-" + largeProject.id} project={largeProject} variant="large" enteringDelay={0.18} exiting={exiting} reduceMotion={reduceMotion} />
      </Motion.div>

      <Motion.div
        data-word="lia"
        className="hero-word hero-word-lia"
        aria-hidden="true"
        style={{ x: useTransform([liaX, liaScrollX], ([px, sx]) => px + sx), y: liaY }}
      >
        {"LIA".split("").map((letter, i) => (
          <Motion.span
            key={letter}
            initial={reduceMotion ? false : { x: 90, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: reduceMotion ? 0 : 1, delay: reduceMotion ? 0 : 0.12 + i * 0.04, ease: [0.16, 1, 0.3, 1] }}
          >
            {letter}
          </Motion.span>
        ))}
      </Motion.div>

      <div className="hero-content relative z-20 mx-auto max-w-6xl px-4 sm:px-6">
        <Motion.p
          data-hero-enter
          className="hero-badge glass-chip inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm text-muted"
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.42, delay: reduceMotion ? 0 : 0.94, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_10px_rgb(var(--accent)/0.55)]" />
          Disponible para nuevos proyectos
        </Motion.p>

        <Motion.div
          className="hero-copy"
          data-hero-enter
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.46, delay: reduceMotion ? 0 : 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="max-w-2xl font-semibold leading-[1.02]">
            Ingeniería, tecnología e innovación.
          </h1>
          <p className="mt-5 max-w-xl leading-relaxed text-muted">
            Soy <span className="font-medium text-ink">Cecilia Barranco</span>. Desarrollo soluciones digitales
            integrando inteligencia artificial, cloud computing, software y data para transformar ideas en productos
            tecnológicos escalables.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <MagneticLink href="#projects" className="neon-cta rounded-full px-6 py-3 font-medium">
              Explorar proyectos
            </MagneticLink>
            <MagneticLink href="#contacts" className="glass-chip rounded-full px-6 py-3 hover:border-accent hover:text-accent">
              Hablemos
            </MagneticLink>
            <MagneticLink href={socialsData.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="glass-chip grid h-12 w-12 place-items-center rounded-full text-muted hover:border-accent hover:text-accent">
              <FaGithub aria-hidden="true" />
            </MagneticLink>
            <MagneticLink href={socialsData.linkedIn} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="glass-chip grid h-12 w-12 place-items-center rounded-full text-muted hover:border-accent hover:text-accent">
              <FaLinkedinIn aria-hidden="true" />
            </MagneticLink>
          </div>
        </Motion.div>

        <ul className="hero-keywords" aria-label="Tecnologías y áreas de especialidad">
          {keywords.map((keyword, i) => (
            <Motion.li
              key={keyword}
              className={"hero-keyword hero-keyword-" + (i + 1) + " glass-chip"}
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: reduceMotion ? 0 : 0.35, delay: reduceMotion ? 0 : 1.05 + i * 0.055 }}
            >
              {keyword}
            </Motion.li>
          ))}
        </ul>
      </div>

      <button
        type="button"
        className="hero-pause glass-chip"
        onClick={() => setPaused((value) => !value)}
        aria-label={paused ? "Reanudar animación del hero" : "Pausar animación del hero"}
        aria-pressed={paused}
      >
        {paused ? <FiPlay aria-hidden="true" /> : <FiPause aria-hidden="true" />}
      </button>
    </section>
  );
}

export default Landing;