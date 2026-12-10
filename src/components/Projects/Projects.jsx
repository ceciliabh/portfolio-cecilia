import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  motion as Motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { FiArrowLeft, FiArrowRight, FiExternalLink, FiPause, FiPlay } from "react-icons/fi";
import { projectsData } from "../../data/projectsData";

const pastelByProject = ["#FACAD3", "#D0C2EE", "#C9E0EE", "#F6CFCF"];
const AUTOPLAY_MS = 7000;

function host(url) {
  try {
    return new URL(url).host;
  } catch {
    return "";
  }
}

function decay(k, T, t) {
  return (Math.exp(-k * t) - Math.exp(-k * T)) / (1 - Math.exp(-k * T));
}

function framesForDuration(duration, callback) {
  const count = Math.max(1, Math.round(duration / 20));
  return Array.from({ length: count + 1 }, (_, index) => {
    const p = index / count;
    return callback(p);
  });
}

function MagneticLink({ children, className, ...props }) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();

  function move(event) {
    if (reduceMotion || window.matchMedia("(hover: none), (pointer: coarse)").matches) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.max(-6, Math.min(6, (event.clientX - (rect.left + rect.width / 2)) * 0.12));
    const y = Math.max(-6, Math.min(6, (event.clientY - (rect.top + rect.height / 2)) * 0.12));
    ref.current.style.transform = `translate(${x}px, ${y}px)`;
  }

  function reset() {
    if (ref.current) ref.current.style.transform = "";
  }

  return (
    <a ref={ref} className={`magnetic-link ${className}`} onPointerMove={move} onPointerLeave={reset} {...props}>
      {children}
    </a>
  );
}

function Projects() {
  const sectionRef = useRef(null);
  const windowRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.35, once: false });
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [windowFocused, setWindowFocused] = useState(false);
  const [progress, setProgress] = useState(0);
  const captureAnimationRef = useRef(null);
  const changeTimerRef = useRef(null);
  const settleTimerRef = useRef(null);
  const entranceStartedRef = useRef(false);
  const elapsedRef = useRef(0);
  const lastFrameRef = useRef(null);
  const swipeStartRef = useRef(null);

  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const proX = useSpring(cursorX, { stiffness: 160, damping: 24, mass: 0.45 });
  const proY = useSpring(cursorY, { stiffness: 160, damping: 24, mass: 0.45 });
  const captureX = useSpring(cursorX, { stiffness: 150, damping: 22, mass: 0.5 });
  const captureY = useSpring(cursorY, { stiffness: 150, damping: 22, mass: 0.5 });
  const yectosX = useSpring(cursorX, { stiffness: 140, damping: 20, mass: 0.5 });
  const yectosY = useSpring(cursorY, { stiffness: 140, damping: 20, mass: 0.5 });
  const tiltX = useSpring(useMotionValue(0), { stiffness: 150, damping: 22 });
  const tiltY = useSpring(useMotionValue(0), { stiffness: 150, damping: 22 });

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const proScrollX = useTransform(scrollYProgress, [0, 0.5, 1], [-12, 0, 12]);
  const yectosScrollX = useTransform(scrollYProgress, [0, 0.5, 1], [12, 0, -12]);
  const captureScrollY = useTransform(scrollYProgress, [0, 0.5, 1], [60, 0, -40]);

  const project = projectsData[index];

  const cancelCaptureAnimation = useCallback(() => {
    if (captureAnimationRef.current) {
      captureAnimationRef.current.forEach((animation) => animation?.cancel());
      captureAnimationRef.current = null;
    }
    if (settleTimerRef.current) {
      window.clearTimeout(settleTimerRef.current);
      settleTimerRef.current = null;
    }
  }, []);

  const cancelChangeTimer = useCallback(() => {
    if (changeTimerRef.current) {
      window.clearTimeout(changeTimerRef.current);
      changeTimerRef.current = null;
    }
  }, []);

  const animateCapture = useCallback((direction = 1) => {
    if (reduceMotion || !windowRef.current) return;
    cancelCaptureAnimation();
    const windowNode = windowRef.current;
    const exit = windowNode.animate(
      framesForDuration(280, (p) => ({
        transform: `translateY(${-p * 16 * direction}px) translateZ(0)`,
        opacity: 1 - p ** 1.5,
        offset: p,
      })),
      { duration: 280, easing: "linear", fill: "forwards" },
    );
    captureAnimationRef.current = [exit];
    settleTimerRef.current = window.setTimeout(() => {
      const settle = windowNode.animate(
        framesForDuration(750, (p) => {
          const d = decay(7.5, 0.75, p * 0.75);
          const normalized = decay(7.5, 0.75, 0);
          const safe = normalized === 0 ? 0 : d / normalized;
          return {
            transform: `translateY(${(1 - safe) * 52 * -direction}px) scale(${0.985 + safe * 0.015})`,
            opacity: Math.min(1, safe * 1.18),
            offset: p,
          };
        }),
        { duration: 750, easing: "linear", fill: "both" },
      );
      captureAnimationRef.current = [exit, settle];
      settleTimerRef.current = null;
    }, 120);
  }, [cancelCaptureAnimation, reduceMotion]);

  const changeProject = useCallback((nextIndex, direction = 1) => {
    const normalized = (nextIndex + projectsData.length) % projectsData.length;
    if (normalized === index) return;
    cancelChangeTimer();
    cancelCaptureAnimation();
    animateCapture(direction);
    elapsedRef.current = 0;
    setProgress(0);
    changeTimerRef.current = window.setTimeout(() => {
      setIndex(normalized);
      changeTimerRef.current = null;
    }, 470);
  }, [animateCapture, cancelCaptureAnimation, cancelChangeTimer, index]);

  useEffect(() => {
    if (reduceMotion || !isInView || entranceStartedRef.current) return;
    entranceStartedRef.current = true;
    const timingOffset = 40;
    const pro = sectionRef.current?.querySelector("[data-word='pro']");
    const yectos = sectionRef.current?.querySelector("[data-word='yectos']");
    const capture = sectionRef.current?.querySelector("[data-capture]");
    const text = sectionRef.current?.querySelector("[data-project-text]");

    const animations = [];
    if (pro) {
      animations.push(...Array.from(pro.querySelectorAll("[data-letter]")).map((letter, i) =>
        letter.animate(
          framesForDuration(1000, (p) => ({ transform: `translateX(${-80 * (1 - decay(5.5, 1, p))}px)`, opacity: p })),
          { duration: 1000, delay: i * timingOffset, easing: "linear", fill: "both" },
        ),
      ));
    }
    if (yectos) {
      animations.push(...Array.from(yectos.querySelectorAll("[data-letter]")).map((letter, i) =>
        letter.animate(
          framesForDuration(1000, (p) => ({ transform: `translateX(${80 * (1 - decay(5.5, 1, p))}px)`, opacity: p })),
          { duration: 1000, delay: i * timingOffset, easing: "linear", fill: "both" },
        ),
      ));
    }
    if (capture) {
      animations.push(capture.animate(
        framesForDuration(900, (p) => ({ transform: `translateY(${48 * (1 - p)}px)`, opacity: p })),
        { duration: 900, delay: 180, easing: "cubic-bezier(.22,1,.36,1)", fill: "both" },
      ));
    }
    if (text) {
      Array.from(text.querySelectorAll("[data-enter]")).forEach((node, i) => {
        animations.push(node.animate(
          [{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "translateY(0)" }],
          { duration: 420, delay: 980 + i * 70, easing: "cubic-bezier(.22,1,.36,1)", fill: "both" },
        ));
      });
    }

    return () => animations.forEach((animation) => animation.cancel());
  }, [isInView, reduceMotion]);

  useEffect(() => {
    function visibilityChanged() {
      if (document.hidden) setPaused(true);
      else setPaused(false);
    }
    document.addEventListener("visibilitychange", visibilityChanged);
    return () => document.removeEventListener("visibilitychange", visibilityChanged);
  }, []);

  useEffect(() => {
    if (!isInView || paused || hovered || windowFocused || reduceMotion || document.hidden) {
      lastFrameRef.current = null;
      return;
    }
    let frameId;
    const tick = (time) => {
      if (lastFrameRef.current === null) lastFrameRef.current = time;
      elapsedRef.current += time - lastFrameRef.current;
      lastFrameRef.current = time;
      const nextProgress = Math.min(1, elapsedRef.current / AUTOPLAY_MS);
      setProgress(nextProgress);
      if (elapsedRef.current >= AUTOPLAY_MS) {
        const next = (index + 1) % projectsData.length;
        changeProject(next, 1);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, paused, hovered, windowFocused, reduceMotion, index, changeProject]);

  useEffect(() => () => {
    cancelCaptureAnimation();
    cancelChangeTimer();
  }, [cancelCaptureAnimation, cancelChangeTimer]);

  useEffect(() => {
    function keydown(event) {
      if (!isInView) return;
      if (event.key === "ArrowRight") changeProject(index + 1, 1);
      if (event.key === "ArrowLeft") changeProject(index - 1, -1);
    }
    window.addEventListener("keydown", keydown);
    return () => window.removeEventListener("keydown", keydown);
  }, [isInView, index, changeProject]);

  function handlePointerMove(event) {
    if (reduceMotion || event.pointerType !== "mouse" || window.matchMedia("(hover: none), (pointer: coarse)").matches) return;
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (event.clientX - (rect.left + rect.width / 2)) / rect.width;
    const y = (event.clientY - (rect.top + rect.height / 2)) / rect.height;
    cursorX.set(x * 8);
    cursorY.set(y * 8);
    captureX.set(x * 18);
    captureY.set(y * 18);
    yectosX.set(x * 28);
    yectosY.set(y * 28);
    tiltX.set(y * -4);
    tiltY.set(x * 4);
  }

  function handlePointerLeave() {
    setHovered(false);
    cursorX.set(0);
    cursorY.set(0);
    captureX.set(0);
    captureY.set(0);
    yectosX.set(0);
    yectosY.set(0);
    tiltX.set(0);
    tiltY.set(0);
  }

  function handlePointerDown(event) {
    if (event.pointerType === "touch") swipeStartRef.current = event.clientX;
  }

  function handlePointerUp(event) {
    if (swipeStartRef.current === null) return;
    const distance = event.clientX - swipeStartRef.current;
    swipeStartRef.current = null;
    if (Math.abs(distance) > 40) changeProject(index + (distance < 0 ? 1 : -1), distance < 0 ? 1 : -1);
  }

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="projects-slider relative mx-auto max-w-6xl px-4 py-20 sm:px-6 md:min-h-[100svh] md:py-24"
      onPointerMove={handlePointerMove}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onFocus={() => setWindowFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setWindowFocused(false);
      }}
      aria-roledescription="carousel"
      aria-label="Proyectos"
    >
      <div className="projects-glow" aria-hidden="true" style={{ "--project-glow": pastelByProject[index] }} />
      <h2 className="relative z-10 text-4xl font-semibold md:text-5xl">Un universo de aplicaciones</h2>
      <p className="relative z-10 mt-4 max-w-xl text-muted">Productos digitales con distintos propósitos, desde plataformas cívicas hasta experiencias de comercio e inteligencia artificial.</p>

      <div className="project-scene relative mx-auto mt-8 w-full max-w-6xl overflow-hidden md:mt-10" data-project-scene>
        <Motion.div
          className="project-word project-word-pro"
          data-word="pro"
          style={{ x: useTransform([proX, proScrollX], ([px, sx]) => px + sx), y: proY }}
          aria-hidden="true"
        >
          {"PRO".split("").map((letter, i) => <span key={i} data-letter>{letter}</span>)}
        </Motion.div>

        <Motion.div
          ref={windowRef}
          data-capture
          className="project-window glass-panel"
          style={{
            x: captureX,
            y: useTransform([captureY, captureScrollY], ([py, sy]) => py + sy),
            rotateX: tiltX,
            rotateY: tiltY,
            rotateZ: -5,
          }}
          onFocus={() => setWindowFocused(true)}
          onBlur={() => setWindowFocused(false)}
        >
          <div className="project-window-bar">
            <span className="flex gap-1.5" aria-hidden="true">
              <i className="h-2.5 w-2.5 rounded-full bg-line/25" />
              <i className="h-2.5 w-2.5 rounded-full bg-line/25" />
              <i className="h-2.5 w-2.5 rounded-full bg-line/25" />
            </span>
            <span className="truncate rounded-md bg-white/70 px-3 py-0.5 font-mono text-xs text-muted">
              {project.demo ? host(project.demo) : "proyecto académico"}
            </span>
          </div>
          <div className="project-image-shell">
            {project.imageMobile && (
              <img src={project.imageMobile} alt="" aria-hidden="true" className="project-image-mobile" loading="lazy" />
            )}
            <img
              src={project.image}
              alt={`Captura de ${project.projectName}`}
              loading="lazy"
              className={project.demo ? "project-image project-image-cover" : "project-image project-image-academic"}
            />
            <span key={project.id} className="project-reflection" aria-hidden="true" />
            {!project.demo && <span className="academic-label glass-chip">proyecto académico</span>}
          </div>
        </Motion.div>

        <Motion.div
          className="project-word project-word-yectos"
          data-word="yectos"
          style={{ x: useTransform([yectosX, yectosScrollX], ([px, sx]) => px + sx), y: yectosY }}
          aria-hidden="true"
        >
          {"YECTOS".split("").map((letter, i) => <span key={i} data-letter>{letter}</span>)}
        </Motion.div>
      </div>

      <div className="project-details mt-8 grid items-start gap-6 md:mt-10 md:grid-cols-[1fr_auto]" data-project-text>
        <Motion.article key={project.id} initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35, delay: 0.47 }} aria-live="polite">
          <h3 data-enter className="text-3xl font-semibold leading-tight md:text-4xl">{project.projectName}</h3>
          <p data-enter className="mt-3 max-w-2xl leading-relaxed text-muted">{project.projectDesc}</p>
          <ul data-enter className="mt-5 flex flex-wrap gap-2" aria-label="Tecnologías">
            {project.tags.map((tag) => (
              <li key={tag} className="glass-chip rounded-full px-2.5 py-1 font-mono text-xs text-signal">{tag}</li>
            ))}
          </ul>
          {(project.demo || project.code) && (
            <div data-enter className="mt-6 flex flex-wrap gap-3 text-sm">
              {project.demo && (
                <MagneticLink href={project.demo} target="_blank" rel="noreferrer" className="neon-cta inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-medium">
                  Ver sitio <FiExternalLink aria-hidden="true" />
                </MagneticLink>
              )}
              {project.code && (
                <MagneticLink href={project.code} target="_blank" rel="noreferrer" className="glass-chip inline-flex items-center gap-2 rounded-full px-5 py-2.5 hover:text-accent">
                  <FaGithub aria-hidden="true" /> Código
                </MagneticLink>
              )}
            </div>
          )}
        </Motion.article>

        <div className="project-controls flex items-center justify-between gap-3 md:min-w-[250px] md:justify-end">
          <span className="font-mono text-sm text-muted" aria-label={`Proyecto ${index + 1} de ${projectsData.length}`}>
            {index + 1} / {projectsData.length}
          </span>
          <button type="button" className="project-control glass-chip" onClick={() => changeProject(index - 1, -1)} aria-label="Proyecto anterior">
            <FiArrowLeft aria-hidden="true" />
          </button>
          <button type="button" className="project-control glass-chip" onClick={() => setPaused((value) => !value)} aria-label={paused ? "Reanudar autoplay" : "Pausar autoplay"} aria-pressed={paused}>
            {paused ? <FiPlay aria-hidden="true" /> : <FiPause aria-hidden="true" />}
          </button>
          <button type="button" className="project-control glass-chip" onClick={() => changeProject(index + 1, 1)} aria-label="Proyecto siguiente">
            <FiArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="project-progress mt-5 h-px overflow-hidden rounded-full bg-line/20" aria-hidden="true">
        <Motion.div
          className="h-full origin-left bg-accent"
          animate={{ scaleX: progress }}
          transition={{ duration: reduceMotion ? 0 : 0.08, ease: "linear" }}
        />
      </div>
    </section>
  );
}

export default Projects;
