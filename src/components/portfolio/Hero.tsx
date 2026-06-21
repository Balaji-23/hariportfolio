import { motion } from "framer-motion";
import { FiArrowRight, FiDownload, FiMail, FiShield, FiCheckCircle, FiFileText, FiAward } from "react-icons/fi";
import { Counter } from "./Counter";

const stats = [
  { value: 4, suffix: "+", label: "Years Experience" },
  { value: 70, suffix: "+", label: "SOPs Implemented" },
  { value: 3, suffix: "", label: "MedTech Companies" },
  { value: 100, suffix: "%", label: "Audit Readiness" },
];

const floatingIcons = [
  { Icon: FiShield, top: "12%", left: "6%", delay: 0 },
  { Icon: FiCheckCircle, top: "70%", left: "8%", delay: 1.2 },
  { Icon: FiFileText, top: "20%", right: "8%", delay: 0.6 },
  { Icon: FiAward, top: "65%", right: "6%", delay: 1.8 },
];

export function Hero() {
  return (
    <section id="top" className="relative pt-32 pb-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-hero)" }} />
      <div className="absolute inset-0 -z-10 grid-bg opacity-60" />

      {/* Floating icons */}
      {floatingIcons.map(({ Icon, top, left, right, delay }, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 + i * 0.15, duration: 0.6 }}
          className="absolute hidden lg:grid h-14 w-14 place-items-center rounded-2xl glass shadow-card text-brand animate-float"
          style={{ top, left, right, animationDelay: `${delay}s` }}
        >
          <Icon size={22} />
        </motion.div>
      ))}

      <div className="mx-auto max-w-6xl px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs font-medium">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--cyan-accent)] animate-pulse-glow" />
            4+ Years of Medical Device Quality &amp; Regulatory Excellence
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-6 text-center text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] max-w-5xl mx-auto"
        >
          Building Quality-Driven{" "}
          <span className="gradient-text">Medical Devices</span>{" "}
          Through Regulatory Excellence
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-6 text-center text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto"
        >
          Manager – QARA &amp; Management Representative specializing in Medical Device Design Assurance, ISO 13485, Risk Management, EU MDR, FDA Compliance, and Product Commercialization.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 flex flex-wrap justify-center gap-3"
        >
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-white gradient-brand shadow-glow hover:scale-[1.03] transition-transform"
          >
            View Projects
            <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="/resume.pdf"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium glass hover:bg-accent/80 transition"
          >
            <FiDownload /> Download Resume
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium border border-border hover:bg-accent transition"
          >
            <FiMail /> Contact Me
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {stats.map((s, i) => (
            <div
              key={i}
              className="glass rounded-2xl p-6 text-center shadow-card hover:shadow-glow transition-shadow"
            >
              <div className="text-3xl sm:text-4xl font-bold gradient-text font-display">
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-2 text-xs sm:text-sm text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
