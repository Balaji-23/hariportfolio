import { Section } from "./Section";
import { motion } from "framer-motion";
import { Stagger, itemVariants } from "./Reveal";
import { FiArrowUpRight } from "react-icons/fi";

const projects = [
  {
    tag: "Audit & Compliance",
    title: "ISO 27001 Gap Analysis",
    company: "Expleo",
    impact: "Performed transition analysis from ISO 27001:2013 to ISO 27001:2022.",
    metric: "2013 → 2022",
  },
  {
    tag: "Automation",
    title: "Stylet Jig Design Automation",
    company: "Blueneem",
    impact: "Excel-formula driven design that collapsed engineering time dramatically.",
    metric: "2h → 10 min",
  },
  {
    tag: "Automation",
    title: "Glass Tube Jig Automation",
    company: "Blueneem",
    impact: "Trigonometric calculations automated the full jig design loop.",
    metric: "3h → 15 min",
  },
  {
    tag: "Product Engineering",
    title: "Sheath Slitting Jig Development",
    company: "Blueneem",
    impact: "Improved ureteral sheath removal efficiency in the OR.",
    metric: "Field adopted",
  },
  {
    tag: "Process",
    title: "Production Engineering Documentation Optimization",
    company: "Blueneem",
    impact: "Streamlined the department's documentation system end-to-end.",
    metric: "Department-wide",
  },
];

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Selected Work"
      title={<>Projects that moved the <span className="gradient-text">needle</span></>}
      description="Measurable outcomes from compliance, automation, and product engineering initiatives."
    >
      <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map((p, i) => (
          <motion.a
            key={i}
            href="#contact"
            variants={itemVariants}
            whileHover={{ y: -6 }}
            className="group relative rounded-3xl p-7 glass shadow-card overflow-hidden flex flex-col"
          >
            <div className="absolute inset-x-0 -top-24 h-48 rounded-full opacity-0 group-hover:opacity-100 blur-3xl transition"
                 style={{ background: "var(--gradient-brand)" }} />
            <div className="relative flex items-start justify-between gap-4">
              <span className="text-[11px] uppercase tracking-wider text-muted-foreground font-medium">
                {p.tag}
              </span>
              <FiArrowUpRight className="text-muted-foreground group-hover:text-brand group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition" />
            </div>
            <h3 className="relative mt-4 text-lg font-semibold leading-snug">{p.title}</h3>
            <div className="relative text-xs text-brand font-medium mt-1">{p.company}</div>
            <p className="relative mt-3 text-sm text-muted-foreground leading-relaxed flex-1">{p.impact}</p>
            <div className="relative mt-5 pt-5 border-t border-border">
              <div className="text-xs text-muted-foreground">Impact</div>
              <div className="text-xl font-bold gradient-text font-display">{p.metric}</div>
            </div>
          </motion.a>
        ))}
      </Stagger>
    </Section>
  );
}
