import { styles } from "../styles";
import { credits, socials } from "../constants";
import { GitHubIcon, LinkedInIcon } from "./icons";

const linkClass = `rounded text-white/70 underline-offset-4 transition-colors hover:text-white hover:underline ${styles.focusRing}`;

const Footer = () => (
  <footer data-nav-theme="dark" className="border-t border-white/10 bg-black">
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-12 text-[14px] text-white/50 sm:px-12 md:flex-row md:items-end md:justify-between lg:px-20">
      <div className="space-y-2">
        <p className="text-white/80">&copy; {new Date().getFullYear()} Brandon Fabian-Juarez</p>
        {credits.map((c) => (
          <p key={c.work} className="max-w-xl leading-relaxed">
            3D model:{" "}
            <a href={c.workUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
              &ldquo;{c.work}&rdquo;
            </a>{" "}
            by{" "}
            <a href={c.authorUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
              {c.author}
            </a>
            , licensed under{" "}
            <a
              href="https://creativecommons.org/licenses/by/4.0/"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              CC BY 4.0
            </a>
            . Repainted for this site.
          </p>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <a
          href={socials.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub (opens in a new tab)"
          className={`grid h-10 w-10 place-items-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white ${styles.focusRing}`}
        >
          <GitHubIcon className="h-5 w-5" />
        </a>
        <a
          href={socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn (opens in a new tab)"
          className={`grid h-10 w-10 place-items-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white ${styles.focusRing}`}
        >
          <LinkedInIcon className="h-[18px] w-[18px]" />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
