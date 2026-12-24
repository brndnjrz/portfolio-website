import {
  About,
  Closing,
  Contact,
  Experience,
  Footer,
  Hero,
  MotionPreferences,
  Navbar,
  Works,
} from "./components";

// Rounded "window" frame around the page on md+ screens. It's a fixed overlay whose
// huge box-shadow paints the margin, so the page scrolls natively underneath it.
const PageFrame = () => (
  <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 hidden md:block">
    <div className="absolute inset-frame rounded-frame shadow-[0_0_0_100vmax_#151a20] ring-1 ring-white/10" />
  </div>
);

const App = () => {
  return (
    <MotionPreferences>
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-ink px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-6 focus:top-6"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="relative bg-mist">
        <Hero />
        <About />
        <Experience />
        <Works />
        <Closing />
        <Contact />
      </main>
      <Footer />
      <PageFrame />
    </MotionPreferences>
  );
};

export default App;
