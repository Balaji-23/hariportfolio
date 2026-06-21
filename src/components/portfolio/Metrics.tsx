import { Section } from "./Section";
import { Counter } from "./Counter";
import { Stagger, itemVariants } from "./Reveal";
import { motion } from "framer-motion";

const metrics = [
  { value: 70, suffix: "+", label: "SOPs Implemented" },
  { value: 4, suffix: "+", label: "Years Experience" },
  { value: 5, suffix: "+", label: "Regulatory Submissions" },
  { value: 100, suffix: "%", label: "Audit Readiness Focus" },
  { value: 2, suffix: "", label: "ISO Certifications Achieved" },
];

export function Metrics() {
  return (
    <Section
      eyebrow="By the numbers"
      title={<>Outcomes that <span className="gradient-text">compound</span></>}
    >
      <Stagger className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {metrics.map((m, i) => (
          <motion.div
            key={i}
            variants={itemVariants}
            className="rounded-3xl p-6 glass shadow-card text-center"
          >
            <div className="text-3xl sm:text-4xl font-bold gradient-text font-display">
              <Counter to={m.value} suffix={m.suffix} />
            </div>
            <div className="mt-2 text-xs sm:text-sm text-muted-foreground">{m.label}</div>
          </motion.div>
        ))}
      </Stagger>
    </Section>
  );
}
