import Section from "../components/Section";
import { site } from "../data/siteData";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "../lib/motion";

export default function Services() {
  return (
    <Section id="services">
      <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <motion.h2 variants={fadeUp} className="text-2xl md:text-3xl font-semibold tracking-tight">
          Services
        </motion.h2>
        <motion.p variants={fadeUp} className="mt-2 text-white/60 max-w-2xl">
          Premium UI engineering with a focus on speed, clean UX, and scalable code.
        </motion.p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {site.services.map((s, idx) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                custom={idx}
                variants={fadeUp}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
                data-cursor="hover"
              >
                <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-300">
                  <div className="absolute -inset-16 bg-[conic-gradient(from_180deg,rgba(34,211,238,0.25),rgba(99,102,241,0.25),rgba(168,85,247,0.25),rgba(34,211,238,0.25))] blur-2xl" />
                </div>

                <div className="relative">
                  <div className="flex items-start justify-between gap-4">
                    <div className="rounded-2xl border border-white/10 bg-zinc-950/30 p-3">
                      <Icon />
                    </div>
                    <div className="text-xs text-white/50">Deliverables</div>
                  </div>

                  <div className="mt-4 text-lg font-semibold">{s.title}</div>
                  <div className="mt-1 text-sm text-white/70">{s.oneLiner}</div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {s.chips.map((c) => (
                      <span key={c} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </Section>
  );
}
