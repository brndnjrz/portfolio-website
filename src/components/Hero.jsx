import { useRef } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useProgress } from "@react-three/drei";

import { styles } from "../styles";
import { CarCanvas } from "./canvas";
import { hero, projects } from "../constants";
import { ArrowUpRight } from "./icons";

const ModelProgress = () => {
  const { active, progress } = useProgress();
  return (
    <div
      className={`pointer-events-none absolute left-1/2 top-[46%] -translate-x-1/2 text-[13px] font-medium tracking-wide text-ink-faint transition-opacity duration-500 ${
        active ? "opacity-100" : "opacity-0"
      }`}
      role="status"
      aria-live="polite"
    >
      {active ? `Loading ${Math.round(progress)}%` : ""}
    </div>
  );
};

const FeaturedCard = ({ project, style }) => (
  <motion.a
    href={project.link}
    target="_blank"
    rel="noopener noreferrer"
    style={style}
    aria-label={`Featured project: ${project.name.trim()} (opens GitHub in a new tab)`}
    className={`group absolute bottom-14 right-10 hidden w-[300px] overflow-hidden rounded-2xl bg-white shadow-float ring-1 ring-black/5 md:block lg:bottom-16 lg:right-16 lg:w-[340px] ${styles.focusRing}`}
  >
    <img
      src={project.image}
      alt=""
      className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-[1.04]"
    />
    <div className="absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-full bg-black/40 px-3 py-2 text-white ring-1 ring-white/20 backdrop-blur-md">
      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white text-ink">
        <ArrowUpRight className="h-3.5 w-3.5" />
      </span>
      <span className="truncate text-[14px] font-semibold">{project.name.trim()}</span>
      <span className="ml-auto shrink-0 pr-1 text-[12px] text-white/65">Featured</span>
    </div>
  </motion.a>
);

const Hero = () => {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const canvasActive = useInView(sectionRef, { margin: "200px 0px" });

  // 0 when the hero's top hits the viewport top, 1 when its bottom reaches the viewport bottom
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const introOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const introY = useTransform(scrollYProgress, [0, 0.2], [0, -48]);
  const introPointer = useTransform(scrollYProgress, (v) => (v < 0.12 ? "auto" : "none"));

  const statementOpacity = useTransform(scrollYProgress, [0.46, 0.64], [0, 1]);
  const statementY = useTransform(scrollYProgress, [0.46, 0.64], [36, 0]);

  const featured = projects[hero.featuredProjectIndex] ?? projects[0];
  const projectCount = String(projects.length).padStart(2, "0");

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-label="Introduction"
      className="relative h-[260vh]"
    >
      <div className="mist-stage sticky top-0 h-[100svh] w-full overflow-hidden">
        <div className="absolute inset-0">
          <CarCanvas
            progress={scrollYProgress}
            reducedMotion={reducedMotion}
            active={canvasActive}
          />
        </div>
        <ModelProgress />

        {/* Intro: name, tagline, actions */}
        <motion.div
          style={{ opacity: introOpacity, y: introY, pointerEvents: introPointer }}
          className="absolute inset-x-0 bottom-0 px-6 pb-10 sm:px-12 sm:pb-14 md:pb-[4.5rem] lg:px-20"
        >
          <h1 className="text-[clamp(3rem,6.8vw,6rem)] font-[450] leading-[0.92] tracking-[-0.04em] text-ink">
            {hero.firstName}
            <br />
            {hero.lastName}
          </h1>
          <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-ink-muted sm:text-[19px]">
            {hero.tagline}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className={`${styles.pillPrimary} ${styles.focusRing}`}>
              View projects
              <span className="tabular-nums text-ink-faint">{projectCount}</span>
            </a>
            <a href="#contact" className={`${styles.pillOutline} ${styles.focusRing}`}>
              Get in touch
            </a>
          </div>
        </motion.div>

        {featured && (
          <FeaturedCard
            project={featured}
            style={{ opacity: introOpacity, pointerEvents: introPointer }}
          />
        )}

        {/* Statement revealed while the car turns away and parks to the right.
            Outer div positions (Tailwind transform); inner div animates (framer transform). */}
        <div className="pointer-events-none absolute inset-x-0 bottom-10 px-6 sm:px-12 md:inset-x-auto md:bottom-auto md:left-0 md:top-1/2 md:max-w-[44rem] md:-translate-y-1/2 lg:px-20">
          <motion.div style={{ opacity: statementOpacity, y: statementY }}>
            <span className={styles.eyebrow}>{hero.statement.eyebrow}</span>
            <h2 className="mt-5 text-[clamp(2.25rem,4.6vw,4rem)] font-[450] leading-[1.02] tracking-[-0.035em] text-ink">
              {hero.statement.title}
            </h2>
            <p className="mt-5 text-[17px] leading-relaxed text-ink-muted">
              {hero.statement.body}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
