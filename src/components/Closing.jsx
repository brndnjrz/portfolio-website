import { motion } from "framer-motion";

import { styles } from "../styles";
import { closing, socials } from "../constants";
import { reveal } from "../utils/motion";
import { ArrowUpRight, GitHubIcon, LinkedInIcon } from "./icons";

// Light trails: [top %, width %, duration s, delay s, color]
const TRAILS = [
  [58, 38, 3.4, 0.0, "tail"],
  [63, 26, 2.6, 1.1, "head"],
  [68, 44, 4.1, 0.6, "tail"],
  [72, 30, 2.9, 2.0, "head"],
  [77, 52, 3.7, 1.5, "tail"],
  [82, 34, 2.4, 0.3, "head"],
  [87, 46, 3.1, 2.4, "tail"],
  [92, 28, 2.2, 1.8, "head"],
];

// Full-bleed closing call to action. The backdrop is a placeholder "night drive" scene in
// pure CSS; swap it for a photo or 3D visual later without touching the content.
const Closing = () => (
  <section
    aria-labelledby="closing-title"
    data-nav-theme="dark"
    className="night-drive relative isolate flex min-h-[85svh] items-center overflow-hidden"
  >
    <div aria-hidden="true" className="absolute inset-0 -z-10">
      <div className="night-drive__horizon" />
      {TRAILS.map(([top, width, duration, delay, kind]) => (
        <span
          key={`${top}-${kind}`}
          className={`night-drive__trail night-drive__trail--${kind}`}
          style={{ top: `${top}%`, width: `${width}%`, animationDuration: `${duration}s`, animationDelay: `${delay}s` }}
        />
      ))}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(5,6,8,0.55)_0%,rgba(5,6,8,0)_60%)]" />
    </div>

    <div className="mx-auto w-full max-w-4xl px-6 py-28 text-center sm:px-12">
      <motion.h2
        {...reveal()}
        id="closing-title"
        className="text-[clamp(2.75rem,7vw,6rem)] font-[450] leading-[0.98] tracking-[-0.04em] text-white"
      >
        {closing.title}
      </motion.h2>
      <motion.p {...reveal(0.1)} className="mx-auto mt-6 max-w-xl text-[17px] leading-relaxed text-white/70 sm:text-[19px]">
        {closing.body}
      </motion.p>
      <motion.div {...reveal(0.2)} className="mt-10 flex flex-wrap justify-center gap-3">
        <a href="#contact" className={`${styles.pillPrimary} ${styles.focusRing}`}>
          Send a message
        </a>
        <a
          href={socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.pillOutlineDark} ${styles.focusRing}`}
        >
          <LinkedInIcon className="h-4 w-4" />
          LinkedIn
          <ArrowUpRight className="h-3.5 w-3.5" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
        <a
          href={socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.pillOutlineDark} ${styles.focusRing}`}
        >
          <GitHubIcon className="h-4 w-4" />
          GitHub
          <ArrowUpRight className="h-3.5 w-3.5" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </motion.div>
    </div>
  </section>
);

export default Closing;
