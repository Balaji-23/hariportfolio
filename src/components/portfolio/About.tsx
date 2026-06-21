import { Section } from "./Section";
import { Stagger, itemVariants } from "./Reveal";
import { motion } from "framer-motion";
import {
  FiShield, FiFileText, FiAlertTriangle, FiSettings, FiBookOpen,
  FiArchive, FiSearch, FiUsers,
} from "react-icons/fi";

const items = [
  { Icon: FiShield, title: "ISO 13485 Implementation", desc: "QMS design and rollout across medical device organizations." },
  { Icon: FiFileText, title: "FDA 21 CFR Part 820", desc: "Quality system regulation alignment for US market access." },
  { Icon: FiBookOpen, title: "EU MDR 2017/745", desc: "CE technical files and conformity assessment readiness." },
  { Icon: FiAlertTriangle, title: "ISO 14971 Risk Management", desc: "End-to-end risk analysis, evaluation, and control." },
  { Icon: FiSettings, title: "Design Controls", desc: "Design inputs, outputs, V&V, and design transfer." },
  { Icon: FiArchive, title: "DHF, DMR & DHR", desc: "Lifecycle traceability and record management." },
  { Icon: FiSearch, title: "Internal & External Audits", desc: "Audit programs, gap assessments, and CAPA closure." },
  { Icon: FiUsers, title: "Supplier Quality", desc: "Qualification, monitoring, and performance reviews." },
];

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title={<>Driving Quality, Compliance &amp; <span className="gradient-text">Innovation</span> in Medical Devices</>}
      description="Quality Systems Engineer with 4+ years of experience in medical device design assurance, regulatory compliance, quality management systems, risk management, and product lifecycle controls."
    >
      <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map((it, i) => (
          <motion.div
            key={i}
            variants={itemVariants}
            whileHover={{ y: -6 }}
            className="group relative rounded-2xl p-6 glass shadow-card overflow-hidden"
          >
            <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full opacity-0 group-hover:opacity-100 transition-opacity blur-2xl"
                 style={{ background: "var(--gradient-brand)" }} />
            <div className="relative">
              <div className="h-11 w-11 rounded-xl grid place-items-center text-white gradient-brand shadow-glow">
                <it.Icon size={18} />
              </div>
              <h3 className="mt-4 font-semibold text-base">{it.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{it.desc}</p>
            </div>
          </motion.div>
        ))}
      </Stagger>
    </Section>
  );
}
