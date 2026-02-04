import Section from "../components/Section";
import { site } from "../data/siteData";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "../lib/motion";
import { useMemo, useState } from "react";

export default function Skills() {
  const tabs = site.skills.tabs;
  const [tab, setTab] = useState(tabs[0].id);

  const current = useMemo(() => tabs.find((t) => t.id === tab) || tabs[0], [tab, tabs]);

  return (
    <Section id="skills">
      <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <motion.h2 variants={fadeUp} className="text-2xl md:text-3xl font-semibold tracking-tight">
          Skills
        </motion.h2>

        <motion.div variants={fadeUp} className="mt-6 flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`rounded-full border px-4 py-2 text-sm transition ${
                tab === t.id
                  ? "border-white/20 bg-white/10 text-white"
                  : "border-white/10 bg-white/5 text-white/70 hover:bg-white/10"
              }`}
              data-cursor="hover"
            >
              {t.label}
            </button>
          ))}
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
        >
          <div className="text-sm text-white/60">
            Used in: FinSightAI dashboards / API-heavy apps / landing pages
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {current.items.map((s) => (
              <div key={s.name} className="rounded-2xl border border-white/10 bg-zinc-950/30 p-4">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold">{s.name}</div>
                  <div className="text-xs text-white/50">{s.level}%</div>
                </div>
                <div className="mt-3 h-2 w-full rounded-full bg-white/10">
                  <div className="h-2 rounded-full bg-white/60" style={{ width: `${s.level}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {["VS Code", "Git", "Postman", "Figma", "Vite"].map((t) => (
              <span key={t} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </Section>
  );
}
