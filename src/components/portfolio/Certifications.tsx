import { Section } from "./Section";
import { motion } from "framer-motion";
import { Stagger, itemVariants } from "./Reveal";
import { FiAward } from "react-icons/fi";

const certs = [
  { name: "Lead Auditor – ISO 13485:2016", issuer: "ICS Technologies" },
  { name: "ISO 13485 Internal Auditor", issuer: "TÜV SÜD" },
  { name: "ISO 9001 Internal Auditor", issuer: "TÜV SÜD" },
  { name: "FDA 510(k) Submission Training", issuer: "NextGen MedTech" },
];

export function Certifications() {
  return (
    <Section
      id="certifications"
      eyebrow="Certifications"
      title={<>Credentialed in <span className="gradient-text">global standards</span></>}
    >
      <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {certs.map((c, i) => (
          <motion.div
            key={i}
            variants={itemVariants}
            whileHover={{ y: -4 }}
            className="rounded-2xl p-6 glass shadow-card"
          >
            <div className="h-11 w-11 rounded-xl grid place-items-center gradient-brand text-white shadow-glow">
              <FiAward size={18} />
            </div>
            <h3 className="mt-4 font-semibold text-sm leading-snug">{c.name}</h3>
            <p className="mt-1 text-xs text-muted-foreground">{c.issuer}</p>
          </motion.div>
        ))}
      </Stagger>
    </Section>
  );
}
