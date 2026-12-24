// Shared Tailwind class strings for the redesign
const styles = {
  focusRing:
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",

  // Pill buttons (light surfaces)
  pillPrimary:
    "inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-[15px] font-semibold text-ink shadow-[0_10px_30px_-12px_rgba(17,17,20,0.35)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-14px_rgba(17,17,20,0.45)]",
  pillOutline:
    "inline-flex items-center gap-2 rounded-full border border-ink/25 px-6 py-3.5 text-[15px] font-semibold text-ink transition duration-300 hover:border-ink hover:bg-ink hover:text-white",

  // Pill buttons (dark surfaces)
  pillOutlineDark:
    "inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3.5 text-[15px] font-semibold text-white transition duration-300 hover:border-white hover:bg-white hover:text-ink",

  // Small uppercase section labels
  eyebrow:
    "inline-flex items-center rounded-full border border-accent/20 bg-accent/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent",
  eyebrowDark:
    "inline-flex items-center rounded-full border border-accent/40 bg-accent-deep px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-soft",

  // Tags / chips
  chip: "inline-flex items-center rounded-full border border-ink/15 px-3 py-1 text-[13px] font-medium text-ink-muted",
};

export { styles };
