# Brandon Fabian-Juarez | Portfolio

My personal portfolio site. A 3D car sits on a misty, reflective floor and turns as you scroll. The car then parks to one side so the rest of the page can introduce my work, experience, and projects.

![Portfolio hero: a red Czinger 21C on a reflective floor next to my name](src/assets/portfolioWebsite.webp)

## What's on the page

| Section | What it shows |
| --- | --- |
| Hero | A scroll-driven 3D scene. The car turns and parks while the intro fades out and a short statement fades in. A floating card links to the featured project. |
| About | A short story, a facts card, headline numbers, and a grouped toolkit. |
| Experience | A timeline of roles, with the current role marked. |
| Projects | Projects alternate left and right. A project without a screenshot gets a dark title card instead. |
| Closing | A full-width "night drive" call to action with animated light trails, done in pure CSS. |
| Contact | A form that sends email through EmailJS, with sending, sent, and error states. |
| Footer | Social links and the 3D model credit. |

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | React 18, Vite 5 |
| 3D | three.js, React Three Fiber, Drei (`MeshReflectorMaterial`, `Environment`, `Lightformer`), maath |
| Motion | Framer Motion (scroll-linked transforms and in-view reveals) |
| Styling | Tailwind CSS 3, self-hosted Geist Variable font |
| Email | EmailJS (`@emailjs/browser`) |
| Linting | ESLint 9 |

## Getting started

### Prerequisites

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/) 22 or newer (npm comes with it)

### Install and run

```bash
git clone git@github.com:brndnjrz/portfolio-website.git
cd portfolio-website
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

### Environment variables

Only the contact form needs these. Without them the rest of the site still runs, and the form shows its error message when someone tries to send.

Copy the example file, then fill in the values from your EmailJS dashboard. `.env` is already in `.gitignore`.

```bash
cp .env.example .env
```

```bash
VITE_APP_EMAILJS_SERVICE_ID=your_service_id
VITE_APP_EMAILJS_TEMPLATE_ID=your_template_id
VITE_APP_EMAILJS_PUBLIC_KEY=your_public_key
```

The form sends these template variables, so your EmailJS template can use them: `from_name`, `from_email`, `to_name`, `to_email`, `message`.

Vite builds these values into the browser bundle. That's fine for an EmailJS public key, which is meant to be public. Never put a private key in a `VITE_` variable.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the dev server on port 3000 |
| `npm run build` | Builds the production site into `dist/` |
| `npm run preview` | Serves the built `dist/` folder locally |
| `npm run lint` | Runs ESLint |

## Editing the content

All the words on the page come from one file: [`src/constants/index.js`](src/constants/index.js). To change the copy, you don't need to touch any components.

| Export | Controls |
| --- | --- |
| `navLinks`, `socials` | Navbar links, GitHub and LinkedIn URLs |
| `hero` | Tagline, the mid-scroll statement, and `featuredProjectIndex` (which project the hero card shows) |
| `about` | Title, paragraphs, facts, stats, and skill groups |
| `experiences` | Roles: `title`, `company`, `team`, `location`, `date`, `current`, `points`, `tags` |
| `projects` | Projects: `name`, `kicker`, `description`, `tags`, and optional `highlights`, `image`, `imageAlt`, `link` |
| `closing`, `contact` | Closing and contact section copy |
| `credits` | Attribution shown in the footer |

To add a project screenshot:

1. Save a 16:10 image (for example 1440 x 900) as WebP in `src/assets/`.
2. Export it from `src/assets/index.js`.
3. Set it as the project's `image`.

The featured project needs an `image`, because the hero card displays it.

## Project structure

```text
public/
  2021_czinger_21c/       3D car model (scene.glb) and its license
  logo.svg
src/
  App.jsx                 Page layout and the rounded page frame
  main.jsx                Entry point and font import
  index.css               Global styles, hero mist gradient, night-drive trails
  styles.js               Shared Tailwind class strings (pills, eyebrows, focus ring)
  constants/index.js      All site content
  assets/                 Logo and project screenshots (WebP)
  utils/motion.js         Shared reveal animation
  components/
    Hero.jsx              Scroll-driven hero
    canvas/Car.jsx        3D scene: car, camera rig, studio lighting, reflective floor
    Navbar.jsx            Switches to a dark style over dark sections
    About.jsx, Experience.jsx, Works.jsx, Closing.jsx, Contact.jsx, Footer.jsx
    Section.jsx           Section wrapper, heading, and reduced-motion config
    icons.jsx             Inline SVG icons
```

## Performance and accessibility notes

- **The car model is compressed.** It uses Meshopt geometry compression and WebP textures, which takes it from about 17.5 MB to 2.4 MB. Meshopt decodes in the browser with no extra download, unlike Draco.
- **The 3D canvas pauses offscreen.** It only renders while the hero is near the viewport.
- **Animations respect the "Reduce motion" setting.** Scroll and reveal animations, plus the light trails, calm down when reduced motion is on.
- **The page works with a keyboard and screen readers.** There is a skip link, visible focus rings, labeled form fields, and live status messages for loading and form submission. The navbar menu is keyboard-operable.

To re-compress a replacement model with [glTF Transform](https://gltf-transform.dev/):

```bash
npx @gltf-transform/cli optimize input.glb public/2021_czinger_21c/scene.glb --compress meshopt --texture-compress webp
```

## Deployment

`npm run build` produces a static site in `dist/`, which any static host can serve. Set the three `VITE_APP_EMAILJS_*` variables in the host's build settings, because Vite reads them at build time, not at runtime.

## Credits

This work is based on ["2021 Czinger 21C"](https://sketchfab.com/3d-models/2021-czinger-21c-ae818ca6c7244a8db4bfe5465f24bbd6) by [Ddiaz Design](https://sketchfab.com/ddiaz-design), licensed under [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/). The paint color was changed for this site.
