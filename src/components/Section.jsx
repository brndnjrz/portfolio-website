import { MotionConfig } from "framer-motion";

import { styles } from "../styles";

// Section shell for the redesigned page: consistent padding, max width, and an anchor
// offset so the fixed navbar doesn't cover the heading when jumping from the nav.
export const Section = ({ id, className = "", innerClassName = "", children, ...rest }) => (
  <section id={id} className={`scroll-mt-16 md:scroll-mt-20 ${className}`} {...rest}>
    <div className={`mx-auto max-w-7xl px-6 sm:px-12 lg:px-20 ${innerClassName}`}>
      {children}
    </div>
  </section>
);

export const SectionHeading = ({ eyebrow, title, body, align = "left", dark = false }) => (
  <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
    {eyebrow && <span className={dark ? styles.eyebrowDark : styles.eyebrow}>{eyebrow}</span>}
    <h2
      className={`mt-5 text-[clamp(2.4rem,5.2vw,4.5rem)] font-[450] leading-[1.02] tracking-[-0.035em] ${
        dark ? "text-white" : "text-ink"
      }`}
    >
      {title}
    </h2>
    {body && (
      <p className={`mt-5 text-[17px] leading-relaxed sm:text-[19px] ${dark ? "text-white/60" : "text-ink-muted"}`}>
        {body}
      </p>
    )}
  </div>
);

// Respect the OS "reduce motion" setting for every framer animation on the page
export const MotionPreferences = ({ children }) => (
  <MotionConfig reducedMotion="user">{children}</MotionConfig>
);
