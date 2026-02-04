import Section from "../components/Section";
import { site } from "../data/siteData";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "../lib/motion";
import { useMemo, useState } from "react";

const cx = (...c) => c.filter(Boolean).join(" ");

export default function Projects() {
  const all = site.projects;

  const allTags = useMemo(() => {
    const set = new Set();
    all.forEach((p) => p.tags.forEach((t) => set.add(t)));
    return ["All", ...Array.from(set)];
  }, [all]);

  const [tag, setTag] = useState("All");

  const filtered = useMemo(() => {
    if (tag === "All") return all;
    return all.filter((p) => p.tags.includes(tag));
  }, [all, tag]);

  const featured = all.filter((p) => p.featured);

  return (
    <Section id="projects">
      <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <motion.h2 variants={fadeUp} className="text-2xl md:text-3xl font-semibold tracking-tight">
          Projects
        </motion.h2>
        <motion.p variants={fadeUp} className="mt-2 text-white/60 max-w-2xl">
          Case-study style builds with premium UI, motion, and clean API integrations.
        </motion.p>

        <motion.div variants={fadeUp} className="mt-8 grid gap-4 md:grid-cols-2">
          {featured.map((p) => (
            <div key={p.id} className="group rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl" data-cursor="hover">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-lg font-semibold">{p.title}</div>
                  <div className="mt-1 text-sm text-white/70">{p.desc}</div>
                </div>
                <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
                  Featured
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="rounded-full border border-white/10 bg-zinc-950/30 px-3 py-1 text-xs text-white/70">
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-5 rounded-2xl border border-white/10 bg-zinc-950/30 p-4 text-sm text-white/75">
                <span className="text-white/60">Outcome:</span> {p.outcome}
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {p.links.map((l) => {
                  const Icon = l.icon;
                  return (
                    <a
                      key={l.label}
                      href={l.href}
                      className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80 hover:bg-white/10 transition"
                    >
                      <Icon />
                      {l.label}
                    </a>
                  );
                })}
              </div>
            </div>
          ))}
        </motion.div>

        <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-2">
          {allTags.map((t) => (
            <button
              key={t}
              onClick={() => setTag(t)}
              className={cx(
                "rounded-full border px-4 py-2 text-sm transition",
                tag === t ? "border-white/20 bg-white/10 text-white" : "border-white/10 bg-white/5 text-white/70 hover:bg-white/10"
              )}
              data-cursor="hover"
            >
              {t}
            </button>
          ))}
        </motion.div>

        <motion.div variants={fadeUp} className="mt-6 grid gap-4 md:grid-cols-3">
          {filtered.map((p) => (
            <div key={p.id} className="group rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl" data-cursor="hover">
              <div className="text-base font-semibold">{p.title}</div>
              <div className="mt-1 text-sm text-white/70">{p.desc}</div>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="rounded-full border border-white/10 bg-zinc-950/30 px-3 py-1 text-xs text-white/70">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </Section>
  );
}
