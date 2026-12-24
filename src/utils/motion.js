// Shared scroll-reveal animation for the redesigned sections.
// Usage: <motion.div {...reveal(0.1)}>...</motion.div>
export const reveal = (delay = 0, distance = 28) => ({
  initial: { opacity: 0, y: distance },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
});
