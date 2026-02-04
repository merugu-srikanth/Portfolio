import { motion } from "framer-motion";
import image from "../Assets/opinion-elite-bg.png"

export default function GlowBg() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute -top-24 -left-24 h-72 w-72 rounded-full blur-3xl opacity-35"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, rgba(34,211,238,0.9), transparent 60%)",
        }}
        animate={{ x: [0, 40, -10, 0], y: [0, 20, 60, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-10 -right-24 h-80 w-80 rounded-full blur-3xl opacity-30"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, rgba(99,102,241,0.9), transparent 60%)",
        }}
        animate={{ x: [0, -30, 10, 0], y: [0, 60, 10, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-28 left-1/3 h-96 w-96 rounded-full blur-3xl opacity-25"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, rgba(168,85,247,0.9), transparent 60%)",
        }}
        animate={{ x: [0, 60, -20, 0], y: [0, -30, 30, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />

    {/* <div
  className="absolute inset-0"
  style={{
    backgroundImage: `url(${image})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
/> */}

      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/0 via-zinc-950/30 to-zinc-950" />
    </div>
  );
}
