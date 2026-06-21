import { Section } from "./Section";
import { motion } from "framer-motion";
import { Stagger, itemVariants } from "./Reveal";
import { FiBriefcase } from "react-icons/fi";

const exp = [
  {
    company: "Teralumen Solutions Private Limited",
    role: "Manager – QARA & Management Representative",
    period: "May 2024 – Present",
    initials: "TS",
    achievements: [
      "Implemented and trained 70 SOPs across the organization",
      "Achieved ISO 9001:2015 and ISO 13485:2016 certifications",
      "Prepared CDSCO MD-03 manufacturing license documentation",
      "Developed CE Technical File under EU MDR 2017/745",
      "Supported US FDA 510(k) submission",
      "Managed DHF documentation",
      "Led Risk Management activities",
      "Conducted Internal Audits",
      "Led Management Review Meetings",
    ],
  },
  {
    company: "Expleo Solutions Limited",
    role: "Senior Associate – Process Risk & Controls",
    period: "May 2023 – May 2024",
    initials: "EX",
    achievements: [
      "Quarterly delivery audit planning",
      "Internal quality audits",
      "Compliance reporting",
      "RCA & CAPA reviews",
      "Continual improvement initiatives",
      "External audit support",
    ],
  },
  {
    company: "Perfint Healthcare Private Limited",
    role: "Quality Assurance Engineer",
    period: "Jul 2022 – Apr 2023",
    initials: "PH",
    achievements: [
      "QMS document preparation",
      "Work instructions development",
      "ECR/ECN management",
      "Regulatory document control",
      "Continuous improvement support",
    ],
  },
  {
    company: "Blueneem Medical Devices Private Limited",
    role: "Production Engineer",
    period: "Nov 2020 – Apr 2022",
    initials: "BN",
    achievements: [
      "DHF preparation",
      "Risk Management support",
      "Jig and fixture design",
      "Verification & Validation",
      "Internal audit support",
    ],
  },
];

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title={<>A track record across <span className="gradient-text">MedTech</span></>}
      description="Four years of progressive impact across regulated medical device organizations."
    >
      <div className="relative">
        {/* spine */}
        <div className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-border to-transparent" />
        <Stagger className="space-y-12">
          {exp.map((e, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className={`relative grid md:grid-cols-2 gap-6 items-center ${
                i % 2 === 0 ? "" : "md:[direction:rtl]"
              }`}
            >
              {/* dot */}
              <div className="hidden md:block absolute left-1/2 -translate-x-1/2 h-4 w-4 rounded-full gradient-brand shadow-glow ring-4 ring-background" />
              <div className={`md:[direction:ltr] ${i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                <div className="inline-flex items-center gap-3">
                  <div className="h-12 w-12 rounded-2xl grid place-items-center gradient-brand text-white font-display font-bold text-sm shadow-glow">
                    {e.initials}
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-muted-foreground">{e.period}</div>
                    <div className="font-semibold leading-tight">{e.company}</div>
                  </div>
                </div>
                <div className={`mt-2 inline-flex items-center gap-2 text-sm text-brand font-medium ${i % 2 === 0 ? "md:justify-end md:w-full" : ""}`}>
                  <FiBriefcase size={14} /> {e.role}
                </div>
              </div>
              <div className="md:[direction:ltr]">
                <div className={`glass rounded-2xl p-6 shadow-card ${i % 2 === 0 ? "md:ml-12" : "md:mr-12"}`}>
                  <ul className="space-y-2">
                    {e.achievements.map((a, j) => (
                      <li key={j} className="flex gap-3 text-sm text-muted-foreground">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full gradient-brand" />
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </Section>
  );
}
