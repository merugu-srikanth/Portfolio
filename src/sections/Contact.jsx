import Section from "../components/Section";
import { site } from "../data/siteData";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "../lib/motion";
import Magnetic from "../components/Magnetic";

export default function Contact() {
  return (
    <Section id="contact">
      <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <motion.h2 variants={fadeUp} className="text-2xl md:text-3xl font-semibold tracking-tight">
          Let’s build something
        </motion.h2>
        <motion.p variants={fadeUp} className="mt-2 text-white/60 max-w-2xl">
          Share your requirement. I’ll reply with a clean plan + timeline.
        </motion.p>

        <motion.div variants={fadeUp} className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
            <div className="text-sm font-semibold">Direct</div>
            <div className="mt-3 text-sm text-white/70">
              Email: <a className="text-white hover:underline" href={`mailto:${site.email}`}>{site.email}</a>
            </div>
            <div className="mt-2 text-sm text-white/70">
              WhatsApp: <span className="text-white">{site.whatsapp}</span>
            </div>
            <div className="mt-5 rounded-2xl border border-white/10 bg-zinc-950/30 p-4 text-xs text-white/60">
              Tip: Mention your budget range + deadline for fastest response.
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Hook this form to EmailJS / backend API if needed.");
              }}
              className="grid gap-3"
            >
              <input
                className="rounded-2xl border border-white/10 bg-zinc-950/30 px-4 py-3 text-sm outline-none focus:border-white/20"
                placeholder="Your name"
                required
              />
              <input
                className="rounded-2xl border border-white/10 bg-zinc-950/30 px-4 py-3 text-sm outline-none focus:border-white/20"
                placeholder="Email"
                type="email"
                required
              />
              <textarea
                className="min-h-[120px] rounded-2xl border border-white/10 bg-zinc-950/30 px-4 py-3 text-sm outline-none focus:border-white/20"
                placeholder="Project details"
                required
              />
              <Magnetic>
                <button
                  className="w-full rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-zinc-950 hover:opacity-95 transition"
                  data-cursor="hover"
                >
                  Send message
                </button>
              </Magnetic>
            </form>
          </div>
        </motion.div>
      </motion.div>
    </Section>
  );
}
