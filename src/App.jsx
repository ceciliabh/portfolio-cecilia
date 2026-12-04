import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { motion as Motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Main } from "./pages";
import { BackToTop } from "./components";
import CircuitTimeline from "./components/CircuitTimeline";
import ScrollToTop from "./utils/ScrollToTop";

function NeonAtmosphere() {
  const { scrollYProgress } = useScroll();
  const reduceMotion = useReducedMotion();
  const x = useTransform(scrollYProgress, [0, 0.5, 1], ["8vw", "-18vw", "14vw"]);
  const y = useTransform(scrollYProgress, [0, 0.5, 1], ["-14vh", "62vh", "-30vh"]);
  const opacity = useTransform(scrollYProgress, [0, 0.45, 1], [0.65, 1, 0.65]);

  return (
    <Motion.div
      className="neon-atmosphere"
      style={reduceMotion ? { opacity: 0.55 } : { x, y, opacity }}
      aria-hidden="true"
    />
  );
}

function App() {
  return (
    <div className="site-bg relative min-h-screen overflow-x-clip">
      <NeonAtmosphere />
      <CircuitTimeline />
      <div className="relative z-10">
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Main />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </BrowserRouter>
        <BackToTop />
      </div>
    </div>
  );
}

export default App;
