import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import Magnetic from "./Magnetic";
// import logo from "../Assets/SreeLogo.png"
// import logo2 from "../Assets/LogoSree.png"
import logo3 from "../Assets/LogoFAv.png"

const cx = (...c) => c.filter(Boolean).join(" ");

export default function Navbar() {
  const links = useMemo(
    () => [
      { id: "home", label: "Home" },
      { id: "about", label: "About" },
      { id: "services", label: "Services" },
      { id: "skills", label: "Skills" },
      { id: "projects", label: "Projects" },
      { id: "contact", label: "Contact" },
    ],
    []
  );

  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = links.map((l) => l.id);
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0.01 }
    );

    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [links]);

  const jump = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="fixed inset-x-0 top-4 z-50 px-4">
      <motion.nav
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={cx(
          "mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-4 py-3",
          scrolled ? "border-white/10 bg-white/5 backdrop-blur-xl" : "border-transparent bg-transparent"
        )}
      >
        <button onClick={() => jump("home")} className="group flex items-center gap-2 rounded-xl px-2 py-1" data-cursor="hover">
                     <img src={logo3}  className="md:h-12 h-9 "/>
          <div className="flex flex-col"> 
          <span className="text-xl md:text-2xl font-serif font-semibold tracking-tight">SRIKANTH</span>
       
          <span className="text-xs text-white/50 group-hover:text-white/70 transition font-serif font-semibold tracking-tight">WEB DEVELOPER</span>
         </div>
         
        </button>

        <div className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <Magnetic key={l.id} strength={16}>
              <button
                onClick={() => jump(l.id)}
                className={cx(
                  "relative rounded-xl px-3 py-2 text-sm transition",
                  active === l.id ? "text-white" : "text-white/60 hover:text-white"
                )}
              >
                {active === l.id && <span className="absolute inset-0 -z-10 rounded-xl bg-white/10" />}
                {l.label}
              </button>
            </Magnetic>
          ))}
        </div>

        <Magnetic strength={14}>
          <a
            href="#contact"
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/90 hover:bg-white/10 transition"
          >
            Hire me
          </a>
        </Magnetic>
      </motion.nav>
    </div>
  );
}
