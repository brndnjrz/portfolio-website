import { motion } from "framer-motion";

import { styles } from "../styles";
import { about } from "../constants";
import { reveal } from "../utils/motion";
import { Section, SectionHeading } from "./Section";

const About = () => (
  <Section id="about" aria-labelledby="about-title" className="py-24 md:py-36">
    <motion.div {...reveal()}>
      <SectionHeading eyebrow="About" title={<span id="about-title">{about.title}</span>} />
    </motion.div>

    <div className="mt-14 grid gap-12 md:grid-cols-12 md:gap-16">
      <motion.div {...reveal(0.1)} className="space-y-6 md:col-span-7">
        {about.paragraphs.map((text) => (
          <p key={text.slice(0, 24)} className="text-[17px] leading-[1.75] text-ink-muted sm:text-[18px]">
            {text}
          </p>
        ))}
      </motion.div>

      <motion.dl
        {...reveal(0.2)}
        className="divide-y divide-ink/10 self-start rounded-3xl bg-white/60 px-7 py-2 ring-1 ring-black/5 backdrop-blur md:col-span-5"
      >
        {about.facts.map((fact) => (
          <div key={fact.label} className="grid grid-cols-[7.5rem_1fr] gap-4 py-4">
            <dt className="text-[13px] font-medium uppercase tracking-[0.08em] text-ink-faint">{fact.label}</dt>
            <dd className="text-[15px] leading-snug text-ink">{fact.value}</dd>
          </div>
        ))}
      </motion.dl>
    </div>

    <ul className="mt-20 grid grid-cols-2 gap-x-8 gap-y-10 border-t border-ink/10 pt-12 lg:grid-cols-4">
      {about.stats.map((stat, i) => (
        <motion.li key={stat.label} {...reveal(0.08 * i)}>
          <p className="text-[clamp(2.5rem,4.5vw,3.75rem)] font-[450] leading-none tracking-[-0.04em] text-ink">
            {stat.value}
          </p>
          <p className="mt-3 max-w-[15rem] text-[15px] leading-snug text-ink-muted">{stat.label}</p>
        </motion.li>
      ))}
    </ul>

    <motion.div {...reveal(0.1)} className="mt-20">
      <h3 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-ink-faint">Toolkit</h3>
      <dl className="mt-6 grid gap-6 sm:grid-cols-2">
        {about.skills.map((group) => (
          <div key={group.group}>
            <dt className="text-[15px] font-medium text-ink">{group.group}</dt>
            <dd className="mt-3 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span key={item} className={styles.chip}>
                  {item}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </motion.div>
  </Section>
);

export default About;
