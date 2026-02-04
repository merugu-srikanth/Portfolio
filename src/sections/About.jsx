import Section from "../components/Section";
import { site } from "../data/siteData";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "../lib/motion";
import { FiCheck } from "react-icons/fi";


export default function About() {
  return (
    <Section id="about">
      <div className="grid gap-10 md:grid-cols-2 items-start">
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <motion.h2 variants={fadeUp} className="text-2xl md:text-3xl font-semibold tracking-tight">
            {site.about.title}
          </motion.h2>

          <motion.p variants={fadeUp} className="mt-3 text-white/70">
            {site.about.story}
          </motion.p>

          <motion.div variants={fadeUp} className="mt-6 grid gap-3">
            <motion.div
  variants={fadeUp}
  className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-3"
>
  {site.about.bullets.map((b) => (
    <div
      key={b}
      className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80"
    >
      <div className="flex items-center gap-2">
        <FiCheck className="text-emerald-400 shrink-0" />
        {b}
      </div>
    </div>
  ))}
</motion.div>

          </motion.div>
        </motion.div>

        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <motion.div variants={fadeUp} className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
            <div className="text-sm font-semibold">Now / Next / Always</div>
            <div className="mt-4 grid gap-3">
              {site.about.nowNextAlways.map((x) => (
                <div key={x.k} className="rounded-2xl border border-white/10 bg-zinc-950/30 p-4">
                  <div className="text-xs text-white/60">{x.k}</div>
                  <div className="mt-1 text-sm text-white/80">{x.v}</div>
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-xs text-white/60">
              Proof: <span className="text-white/80">3+ years</span> •{" "}
              <span className="text-white/80">10+ projects</span> •{" "}
              <span className="text-white/80">10+ clients</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </Section>
  );
}
