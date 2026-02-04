import { motion } from "framer-motion";
import { fadeUp, stagger } from "../lib/motion";
import { site } from "../data/siteData";
import Magnetic from "../components/Magnetic";
import TiltCard from "../components/TiltCard";
import { FiArrowUpRight } from "react-icons/fi";
import image from "../Assets/SreeJero.png"
import bgimage from "../Assets/opinion-elite-bg.png"
import { FaReact } from "react-icons/fa";
import { SiNextdotjs, SiTailwindcss } from "react-icons/si";

const cx = (...c) => c.filter(Boolean).join(" ");

export default function Hero() {
  return (
    <div className="relative"
    //  style={{ backgroundImage: `url(${bgimage})`, backgroundSize: '100% 100%', backgroundPosition: 'center' }}
     >
      <div className="mx-auto w-full max-w-6xl px-5 pt-32 pb-14 md:pt-23"
      >
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr] items-center">
          <motion.div variants={stagger} initial="hidden" animate="show">
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Available for freelance • {site.location}
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="mt-5 text-4xl md:text-6xl font-semibold tracking-tight leading-[1.02]"
            >
              <span className="block">{site.hero.headline1}</span>
              <span className="block text-white/70 text-2xl md:text-4xl mt-3">{site.hero.headline2}</span>
            </motion.h1>

            <motion.p variants={fadeUp} className="mt-4 max-w-xl text-base md:text-lg text-white/70">
              {site.hero.subline}
            </motion.p>

            <motion.div variants={fadeUp} className="mt-7 flex flex-wrap items-center gap-3">
              <Magnetic>
                <a
                  href={site.hero.ctas.primary.href}
                  className="group inline-flex items-center gap-2 rounded-2xl bg-white text-zinc-950 px-5 py-3 text-sm font-semibold hover:opacity-95 transition"
                >
                  {site.hero.ctas.primary.label}
                  <FiArrowUpRight className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </Magnetic>

              <Magnetic>
                <a
                  href={site.hero.ctas.secondary.href}
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white/90 hover:bg-white/10 transition"
                >
                  {site.hero.ctas.secondary.label}
                </a>
              </Magnetic>

              <a href={site.hero.ctas.tiny.href} className="text-sm text-white/60 hover:text-white transition">
                {site.hero.ctas.tiny.label}
              </a>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-8 grid grid-cols-3 gap-3 max-w-md">
              {site.hero.stats.map((s) => (
                <div key={s.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-2xl font-semibold">{s.value}</div>
                  <div className="text-xs text-white/60">{s.label}</div>
                </div>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} className="mt-6 flex flex-wrap gap-2">
              {site.hero.badges.map((b) => (
                <span key={b} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
                  {b}
                </span>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <TiltCard className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-whte/10 to-white/5">
                {/* Main Card */}
          <div className="relative w-full max-w-md aspect-[4/5] bg-gradient-to-b from-whit to-transparent border border-white/20  backdrop-blur-2xl overflow-hidden shadow-2xl shadow-purple-900/20 group">

            {/* Dynamic Glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 mixture-blend-overlay" />

            {/* Image */}
            <img
              src={image}
              alt="Srikanth Merugu"
              className="w-full h-full object-cover object-center opacity-90 group-hover:scale-105 transition-transform duration-700 ease-[0.22, 1, 0.36, 1]"
            />

            {/* Tech Sphere Badges */}
            {[
              { Icon: FaReact, color: "#61DAFB", pos: "top-5 left-20", delay: 0 },
              { Icon: SiNextdotjs, color: "#fff", pos: "bottom-24 left-8", delay: 1 },
              { Icon: SiTailwindcss, color: "#38B2AC", pos: "top-1/2 -right-4", delay: 2 }
            ].map((badge, i) => (
              <motion.div
                key={i}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: badge.delay }}
                className={`absolute ${badge.pos} p-4 bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl`}
              >
                <badge.Icon style={{ color: badge.color, fontSize: '1.8rem' }} />
              </motion.div>
            ))}
          </div>
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/40 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 rounded-2xl border border-white/10 bg-zinc-950/40 backdrop-blur px-4 py-3">
                  <div className="text-sm font-semibold">Srikanth Merugu</div>
                  <div className="text-xs text-white/60"> Premium UI • Motion • Fast performance</div>
                </div>
              </div>

              {/* <div className="mt-4 grid grid-cols-2 gap-2">
                {["Clean UI", "Fast UX", "Responsive", "API Ready"].map((t) => (
                  <div
                    key={t}
                    className={cx(
                      "rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/70",
                      "hover:bg-white/10 transition"
                    )}
                    data-cursor="hover"
                  >
                    {t}
                  </div>
                ))}
              </div> */}
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
