import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Main } from "./pages";
import { BackToTop } from "./components";
import ScrollToTop from "./utils/ScrollToTop";

function NeonAtmosphere() {
  const { scrollYProgress } = useScroll();
  const reduceMotion = useReducedMotion();
  const x = useTransform(scrollYProgress, [0, 0.5, 1], ["5vw", "-8vw", "4vw"]);
  const y = useTransform(scrollYProgress, [0, 0.5, 1], ["0vh", "24vh", "-8vh"]);
  const opacity = useTransform(scrollYProgress, [0, 0.45, 1], [0.55, 0.9, 0.55]);

  return (
    <motion.div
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
