import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { PROJECTS } from '../data/projects.js';
import ProjectCard from './ProjectCard.jsx';
import ProjectModal from './ProjectModal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { prefersReducedMotion } from '../lib/motion.js';

export default function Projects() {
  const root = useRef(null);
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      // cards arrive from alternating depths
      gsap.utils.toArray('.project-card-wrap').forEach((el, i) => {
        gsap.from(el, {
          opacity: 0, y: 70, z: -120, scale: 0.96, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 82%' },
          delay: (i % 2) * 0.08,
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" ref={root} className="relative mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-40">
      <SectionHeading eyebrow="Featured Projects" title="Selected case studies." className="mb-16" />

      <div className="grid gap-8 [perspective:1400px]">
        {PROJECTS.map((p) => (
          <div key={p.id} className="project-card-wrap min-w-0">
            <ProjectCard project={p} onOpen={setActive} />
          </div>
        ))}
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}
