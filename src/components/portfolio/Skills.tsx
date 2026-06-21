import { Section } from "./Section";
import { motion } from "framer-motion";
import { Stagger, itemVariants } from "./Reveal";
import { FiShield, FiLayers, FiAlertOctagon, FiUsers } from "react-icons/fi";

const groups = [
  {
    Icon: FiShield,
    title: "Quality & Regulatory",
    skills: ["ISO 13485:2016", "EU MDR 2017/745", "FDA 21 CFR Part 820", "CDSCO MDR 2017", "510(k) Submission", "QMS Implementation"],
  },
  {
    Icon: FiLayers,
    title: "Design Controls",
    skills: ["DHF", "DMR", "DHR", "Verification & Validation", "Change Control", "Design Transfer"],
  },
  {
    Icon: FiAlertOctagon,
    title: "Risk & Compliance",
    skills: ["ISO 14971", "CAPA", "NCMR", "Deviation Management", "Internal Audits", "Supplier Quality"],
  },
  {
    Icon: FiUsers,
    title: "Management",
    skills: ["Leadership", "SOP Training", "Cross-Functional Collaboration", "Process Improvement"],
  },
];

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Technical Skills"
      title={<>A complete <span className="gradient-text">QARA</span> toolkit</>}
      description="Hands-on expertise across the full spectrum of medical device quality and regulatory operations."
    >
      <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {groups.map((g, i) => (
          <motion.div
            key={i}
            variants={itemVariants}
            className="relative rounded-3xl p-7 glass shadow-card overflow-hidden group"
          >
            <div className="absolute top-0 right-0 h-40 w-40 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition"
                 style={{ background: "var(--gradient-brand)" }} />
            <div className="relative flex items-start gap-4">
              <div className="h-12 w-12 shrink-0 rounded-2xl grid place-items-center gradient-brand text-white shadow-glow">
                <g.Icon size={20} />
              </div>
              <div className="min-w-0">
                <h3 className="font-semibold text-lg">{g.title}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {g.skills.map((s) => (
                    <span
                      key={s}
                      className="px-3 py-1.5 text-xs font-medium rounded-full border border-border bg-card/50 hover:border-brand hover:text-brand transition-colors"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </Stagger>
    </Section>
  );
}
