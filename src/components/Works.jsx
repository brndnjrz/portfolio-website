import { motion } from "framer-motion";

import { styles } from "../styles";
import { projects } from "../constants";
import { reveal } from "../utils/motion";
import { Section, SectionHeading } from "./Section";
import { ArrowUpRight, GitHubIcon } from "./icons";

// Shown when a project has no screenshot: a dark "spec card" in the site's style
const SpecCard = ({ project }) => (
  <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-ink p-8 text-white sm:p-10">
    <div
      aria-hidden="true"
      className="absolute inset-0 opacity-[0.12]"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
        backgroundSize: "44px 44px",
        maskImage: "radial-gradient(ellipse at 70% 30%, black 20%, transparent 75%)",
        WebkitMaskImage: "radial-gradient(ellipse at 70% 30%, black 20%, transparent 75%)",
      }}
    />
    <div aria-hidden="true" className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/40 blur-3xl" />
    <p className="relative text-[12px] font-semibold uppercase tracking-[0.16em] text-white/50">{project.kicker}</p>
    <div className="relative">
      <p className="text-[clamp(2.5rem,5vw,4rem)] font-[450] leading-none tracking-[-0.04em]">{project.name}</p>
      {project.highlights?.length > 0 && (
        <ul className="mt-6 flex flex-wrap gap-2">
          {project.highlights.map((h) => (
            <li key={h} className="rounded-full border border-white/20 px-3 py-1 text-[13px] text-white/75">
              {h}
            </li>
          ))}
        </ul>
      )}
    </div>
  </div>
);

const ProjectRow = ({ project, index }) => {
  const flipped = index % 2 === 1;
  const featured = index === 0;

  return (
    <li className="grid items-center gap-10 md:grid-cols-12 md:gap-14">
      <motion.div
        {...reveal()}
        className={`aspect-[16/10] overflow-hidden rounded-[24px] bg-mist-300 shadow-float ring-1 ring-black/5 md:col-span-7 ${
          flipped ? "md:order-2" : ""
        }`}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={project.imageAlt ?? `Screenshot of ${project.name}`}
            loading="lazy"
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <SpecCard project={project} />
        )}
      </motion.div>

      <motion.div {...reveal(0.12)} className={`md:col-span-5 ${flipped ? "md:order-1" : ""}`}>
        <span className={styles.eyebrow}>{featured ? "Featured" : project.kicker}</span>
        <h3 className="mt-5 text-[clamp(2rem,3.6vw,3.25rem)] font-[450] leading-[1.04] tracking-[-0.035em] text-ink">
          {project.name}
        </h3>
        <p className="mt-5 text-[17px] leading-[1.7] text-ink-muted">{project.description}</p>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Built with">
          {project.tags.map((tag) => (
            <li key={tag} className={styles.chip}>
              {tag}
            </li>
          ))}
        </ul>
        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.pillOutline} ${styles.focusRing} mt-8`}
          >
            <GitHubIcon className="h-4 w-4" />
            View code
            <ArrowUpRight className="h-3.5 w-3.5" />
            <span className="sr-only">(opens GitHub in a new tab)</span>
          </a>
        )}
      </motion.div>
    </li>
  );
};

const Works = () => (
  <Section id="projects" aria-labelledby="projects-title" className="py-24 md:py-36">
    <motion.div {...reveal()}>
      <SectionHeading eyebrow="Projects" title={<span id="projects-title">Things I&apos;ve made.</span>} />
    </motion.div>

    <ol className="mt-16 space-y-24 md:mt-20 md:space-y-32">
      {projects.map((project, index) => (
        <ProjectRow key={project.name} project={project} index={index} />
      ))}
    </ol>
  </Section>
);

export default Works;
