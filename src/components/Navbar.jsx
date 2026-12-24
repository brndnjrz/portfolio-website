import { useEffect, useState } from "react";

import { styles } from "../styles";
import { navLinks, socials } from "../constants";
import { logo } from "../assets";
import { GitHubIcon } from "./icons";

const MenuIcon = ({ open }) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5">
    {open ? (
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    ) : (
      <path d="M4 8h16M4 16h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    )}
  </svg>
);

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);

  // Switch to the dark variant while the bar sits over a section marked
  // data-nav-theme="dark" (closing, contact, footer). Checked against the bar's midline.
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const probe = 36;
      const over = [...document.querySelectorAll('[data-nav-theme="dark"]')].some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= probe && r.bottom > probe;
      });
      setDark(over);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const glass = scrolled || open;
  const onDark = dark && !open;

  return (
    <header className="fixed inset-x-0 top-0 z-40 md:inset-x-frame md:top-frame">
      <nav
        aria-label="Main"
        className={`flex h-16 items-center justify-between px-5 transition-[background-color,box-shadow,backdrop-filter] duration-300 sm:px-8 md:h-[72px] md:rounded-t-frame lg:px-12 ${
          !glass
            ? "bg-transparent"
            : onDark
              ? "bg-black/60 shadow-[0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl"
              : "bg-mist-50/75 shadow-[0_1px_0_rgba(17,17,20,0.06)] backdrop-blur-xl"
        }`}
      >
        <div className="flex items-center gap-10">
          <a
            href="#top"
            onClick={() => setOpen(false)}
            className={`flex items-center rounded-full ${styles.focusRing}`}
          >
            <img src={logo} alt="" className="h-9 w-9 rounded-full object-cover" />
            <span className="sr-only">Brandon Fabian-Juarez, back to top</span>
          </a>

          <ul className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`rounded text-[15px] font-medium transition-colors ${
                    onDark ? "text-white/65 hover:text-white" : "text-ink-muted hover:text-ink"
                  } ${styles.focusRing}`}
                >
                  {link.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub (opens in a new tab)"
            className={`grid h-10 w-10 place-items-center rounded-full transition-colors ${
              onDark ? "text-white hover:bg-white/10" : "text-ink hover:bg-ink/5"
            } ${styles.focusRing}`}
          >
            <GitHubIcon className="h-5 w-5" />
          </a>
          <a
            href="#contact"
            className={`hidden rounded-full px-5 py-2.5 text-[14px] font-semibold transition-colors md:inline-flex ${
              onDark ? "bg-white text-ink hover:bg-accent hover:text-white" : "bg-ink text-white hover:bg-accent"
            } ${styles.focusRing}`}
          >
            Get in touch
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`grid h-10 w-10 place-items-center rounded-full transition-colors md:hidden ${
              onDark ? "text-white hover:bg-white/10" : "text-ink hover:bg-ink/5"
            } ${styles.focusRing}`}
          >
            <MenuIcon open={open} />
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="mx-3 mt-2 rounded-2xl bg-mist-50/95 p-2 shadow-float ring-1 ring-black/5 backdrop-blur-xl md:hidden"
      >
        <ul>
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                className={`block rounded-xl px-4 py-3 text-[16px] font-medium text-ink transition-colors hover:bg-ink/5 ${styles.focusRing}`}
              >
                {link.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
};

export default Navbar;
