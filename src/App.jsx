import Navbar from "./components/Navbar";
import Cursor from "./components/Cursor";
import SmoothScroll from "./components/SmoothScroll";
import GlowBg from "./components/GlowBg";
import Footer from "./components/Footer";

import Hero from "./sections/Hero";
import About from "./sections/About";
import Services from "./sections/Services";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import bgimage from "./Assets/opinion-elite-bg.png"
import SplashCursor from "./SplashCursor";


export default function App() {
  return (
    <div className="relative min-h-screen"
    // style={{ backgroundImage: `url(${bgimage})`, backgroundSize: '100% 100%', backgroundPosition: 'center' }}>
    >
      <div class="fixed inset-0 z-0 overflow-hidden">
  <div class="absolute top-1/4 left-1/4 w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] lg:w-[600px] lg:h-[600px] rounded-full bg-gradient-to-r from-accent/10 to-accent2/10 blur-3xl animate-pulse"></div>
  <div class="absolute bottom-1/4 right-1/4 w-[250px] h-[250px] sm:w-[350px] sm:h-[350px] lg:w-[500px] lg:h-[500px] rounded-full bg-gradient-to-r from-accent3/5 to-transparent blur-3xl"></div>
  <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] sm:w-[600px] sm:h-[600px] lg:w-[800px] lg:h-[800px] rounded-full bg-gradient-to-r from-transparent via-accent/5 to-transparent blur-3xl"></div>
</div>
      <SmoothScroll />
      {/* <Cursor /> */}
      <SplashCursor />
      <Navbar />

      <div className="absolute inset-0 -z-10">
        <GlowBg />
      </div>

      <section id="home" className="relative">
        <Hero />
      </section>
      <About />
      <Services />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}
