import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import About from "./components/About";
import Contact from "./components/Contact";

// LazyMotion + domAnimation loads only the animation features we use, instead
// of the whole framer-motion bundle; `strict` makes sure we only use the light
// `m` components. reducedMotion="user" drops the slide for visitors who ask
// their system for less motion.
export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <main className="page-background min-h-screen bg-slate-950 text-white">
          <Navbar />
          <Hero />
          <Experience />
          <Projects />
          <Skills />
          <About />
          <Contact />
        </main>
      </MotionConfig>
    </LazyMotion>
  );
}
