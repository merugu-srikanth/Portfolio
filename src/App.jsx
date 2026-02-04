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
