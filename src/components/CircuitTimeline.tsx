"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

function CircuitTimeline() {
  const { scrollYProgress } = useScroll();
  const reduceMotion = useReducedMotion();
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 30, restDelta: 0.001 });
  const lineProgress = reduceMotion ? scrollYProgress : progress;

  return (
    <aside className="circuit-timeline" aria-hidden="true">
      <svg className="circuit-timeline-svg" viewBox="0 0 1600 1000" preserveAspectRatio="none">
        <defs>
          <linearGradient id="circuit-timeline-gradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#69f7ff" />
            <stop offset="0.48" stopColor="#ff56e8" />
            <stop offset="1" stopColor="#a77aff" />
          </linearGradient>
          <filter id="circuit-timeline-glow" x="-10%" y="-20%" width="120%" height="140%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <path
          className="circuit-timeline-track"
          d="M-20 92H190l60 60h270l55-55h150 M380-20v110l58 58h222l60 60h152 M1620 125h-210l-55 55h-245l-60 60H870 M-20 420h130l60 60h180l55-55h160 M1620 530h-170l-55-55h-180l-65 65h-160 M-20 840h280l60-60h190l55 55h160 M1620 820h-205l-60-60h-215l-60 55h-170 M780-20v100l65 65v130 M920 1020V890l55-55V700 M645 1020V900l-55-55V720 M1010-20v95l-55 55V260"
        />
        <path
          className="circuit-timeline-branches"
          d="M250 152v105h108l38 38h100 M575 97v-56h88 M730 148v-54h105 M1408 125v-65h-100 M1110 240v92h-110 M130 420v-90h110l40-40h100 M350 480v115h100l40 40h95 M1395 475v-120h-95l-42-42h-90 M1150 540v120h-105l-40-40H900 M260 840v85h105l55-55h110 M565 835v-80l-50-50v-78 M1415 820v80h-100l-58-58h-110 M1075 815v-95l-55-55v-65 M780 80h105l40 40h95 M1010 130h-85l-40 40v80"
        />
        <motion.path
          className="circuit-timeline-progress"
          d="M-20 92H190l60 60h270l55-55h150 M380-20v110l58 58h222l60 60h152 M1620 125h-210l-55 55h-245l-60 60H870 M-20 420h130l60 60h180l55-55h160 M1620 530h-170l-55-55h-180l-65 65h-160 M-20 840h280l60-60h190l55 55h160 M1620 820h-205l-60-60h-215l-60 55h-170 M780-20v100l65 65v130 M920 1020V890l55-55V700 M645 1020V900l-55-55V720 M1010-20v95l-55 55V260"
          style={{ pathLength: lineProgress }}
          filter="url(#circuit-timeline-glow)"
        />
        <motion.path
          className="circuit-timeline-active-branches"
          d="M250 152v105h108l38 38h100 M575 97v-56h88 M730 148v-54h105 M1408 125v-65h-100 M1110 240v92h-110 M130 420v-90h110l40-40h100 M350 480v115h100l40 40h95 M1395 475v-120h-95l-42-42h-90 M1150 540v120h-105l-40-40H900 M260 840v85h105l55-55h110 M565 835v-80l-50-50v-78 M1415 820v80h-100l-58-58h-110 M1075 815v-95l-55-55v-65 M780 80h105l40 40h95 M1010 130h-85l-40 40v80"
          style={{ pathLength: lineProgress }}
          filter="url(#circuit-timeline-glow)"
        />
      </svg>
    </aside>
  );
}

export default CircuitTimeline;
