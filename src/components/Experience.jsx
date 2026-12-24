import { motion } from "framer-motion";

import { styles } from "../styles";
import { experiences } from "../constants";
import { reveal } from "../utils/motion";
import { Section, SectionHeading } from "./Section";

const ExperienceRow = ({ job }) => (
  <motion.li {...reveal()} className="grid gap-6 border-t border-ink/10 py-10 md:grid-cols-12 md:gap-10 md:py-14">
    <div className="md:col-span-4">
      <p className="text-[14px] tabular-nums text-ink-faint">{job.date}</p>
      <p className="mt-2 text-[17px] font-medium text-ink">{job.company}</p>
      {job.team && <p className="mt-1 text-[15px] text-ink-muted">{job.team}</p>}
      <p className="mt-1 text-[14px] text-ink-faint">{job.location}</p>
      {job.current && <span className={`${styles.eyebrow} mt-4`}>Current</span>}
    </div>

    <div className="md:col-span-8">
      <h3 className="text-[clamp(1.6rem,2.6vw,2.25rem)] font-[450] leading-tight tracking-[-0.025em] text-ink">
        {job.title}
      </h3>
      <ul className="mt-5 space-y-3">
        {job.points.map((point) => (
          <li key={point.slice(0, 32)} className="relative pl-5 text-[16px] leading-relaxed text-ink-muted">
            <span aria-hidden="true" className="absolute left-0 top-[0.7em] h-1.5 w-1.5 rounded-full bg-ink/30" />
            {point}
          </li>
        ))}
      </ul>
      {job.tags?.length > 0 && (
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Skills used">
          {job.tags.map((tag) => (
            <li key={tag} className={styles.chip}>
              {tag}
            </li>
          ))}
        </ul>
      )}
    </div>
  </motion.li>
);

const Experience = () => (
  <Section id="experience" aria-labelledby="experience-title" className="py-24 md:py-36">
    <motion.div {...reveal()}>
      <SectionHeading eyebrow="Experience" title={<span id="experience-title">Where I&apos;ve built things.</span>} />
    </motion.div>

    <ol className="mt-14 border-b border-ink/10">
      {experiences.map((job) => (
        <ExperienceRow key={`${job.title}-${job.date}`} job={job} />
      ))}
    </ol>
  </Section>
);

export default Experience;
