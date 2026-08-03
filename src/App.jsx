import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { useLenis } from './hooks/useLenis.js';
import { registerReveals } from './animations/scrollAnimations.js';

import Navbar from './components/Navbar.jsx';
import CustomCursor from './components/CustomCursor.jsx';
import ParticleField from './three/ParticleField.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Experience from './components/Experience.jsx';
import Projects from './components/Projects.jsx';
import AISystems from './components/AISystems.jsx';
import AILab from './components/AILab.jsx';
import Achievements from './components/Achievements.jsx';
import TechStack from './components/TechStack.jsx';
import TechConstellation from './components/TechConstellation.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useLenis();

  useEffect(() => {
    // register generic reveals after children have mounted their own triggers
    const id = requestAnimationFrame(() => registerReveals());
    // keep layout-dependent triggers honest once fonts/images settle
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener('load', onLoad);
    };
  }, []);

  return (
    <div className="grain relative">
      <CustomCursor />
      <ParticleField />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <AISystems />
        <AILab />
        <Achievements />
        <TechStack />
        <TechConstellation />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
