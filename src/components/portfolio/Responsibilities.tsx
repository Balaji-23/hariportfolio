import { Section } from "./Section";
import { motion } from "framer-motion";
import { Stagger, itemVariants } from "./Reveal";
import { FiArrowUpRight } from "react-icons/fi";

const responsibilities = [
  {
    tag: "Quality Management",
    title: "Management Representative",
    company: "QMS & Regulatory Compliance",
    responsibilities: [
      "Monitoring all parts of the organization are following the QMS and that quality is considered throughout the product lifecycle.",
      "Maintain an up-to-date understanding of changes in ISO 13485, CDSCO and other applicable regulations, ensuring that these changes are integrated into the organization's processes.",
      "Conduct training programs to ensure the workforce is competent and understands new changes.",
      "Conduct internal audits to verify compliance with the QMS and that actions are taken to address any non-compliance found during these audits.",
      "Conduct management reviews and present data from audits, risk management assessments, non-conformance reports, and feedback from customers to top management.",
      "Authority to direct changes to processes, SOPs, and Work Instructions that affect the quality of products and services in the organization.",
    ],
  },
  {
    tag: "Quality Control",
    title: "IQC & FQC",
    company: "Incoming & Final Quality Control",
    responsibilities: [
      "Approving and signing all Incoming Component Test Reports and FQC Test Reports of all products.",
      "Verifying and signing the Quarantine, Under Test, Hold, Rejected, and Approved Tags for all tested components in QC.",
      "Analyzing and approving Root Cause Analysis and CAPA for NCMR, NCPR, and Deviation Reports of all defected and rejected components.",
    ],
  },
  {
    tag: "Inventory Management",
    title: "Stores",
    company: "Materials & Inventory Control",
    responsibilities: [
      "Maintaining the Material Inward Register up-to-date for all incoming components.",
      "Implementing and maintaining the BIN Card system for robust inventory tracking of Electronics, Mechanical, and Optics components.",
      "Maintaining the Inventory List of all components up-to-date.",
      "Physically inspecting Inventory and BIN Cards of all components in stores on a monthly basis.",
    ],
  },
  {
    tag: "Infrastructure",
    title: "Infrastructure & Maintenance",
    company: "Facilities & Equipment Management",
    responsibilities: [
      "Providing Equipment Serial Number Tags on all equipment and tools in production.",
      "Creating Preventive Maintenance Schedules (PMS) for equipment and tools requiring preventive maintenance.",
      "Maintaining the Master List of IT Assets, Access Controls, and Measuring & Monitoring Equipment Register.",
      "Maintaining the Calibration Register and Calibration Schedule for all calibrated equipment.",
      "Coordinating with calibration agencies and ensuring all equipment is calibrated before the due date.",
      "Coordinating annual pest control activities across the organization.",
      "Verifying and signing Daily Cleaning Schedule, ESD Tester, and Temperature & Humidity Monitoring Registers.",
    ],
  },
];

export function Responsibilities() {
  return (
    <Section
      id="responsibilities"
      eyebrow="Roles & Responsibilities"
      title={
        <>
          Quality & Operational{" "}
          <span className="gradient-text">Responsibilities</span>
        </>
      }
      description="Key responsibilities covering Quality Management, Regulatory Compliance, Stores, Infrastructure, and Maintenance."
    >
      <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {responsibilities.map((item, i) => (
          <motion.div
            key={i}
            variants={itemVariants}
            whileHover={{ y: -6 }}
            className="group relative rounded-3xl p-7 glass shadow-card overflow-hidden"
          >
            <div
              className="absolute inset-x-0 -top-24 h-48 rounded-full opacity-0 group-hover:opacity-100 blur-3xl transition"
              style={{ background: "var(--gradient-brand)" }}
            />

            <div className="relative flex items-start justify-between gap-4">
              <span className="text-[11px] uppercase tracking-wider text-muted-foreground font-medium">
                {item.tag}
              </span>

              <FiArrowUpRight className="text-muted-foreground group-hover:text-brand group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition" />
            </div>

            <h3 className="relative mt-4 text-lg font-semibold">
              {item.title}
            </h3>

            <div className="relative text-xs text-brand font-medium mt-1 mb-4">
              {item.company}
            </div>

            <div className="relative space-y-3">
              {item.responsibilities.map((responsibility, index) => (
                <div
                  key={index}
                  className="flex gap-3 text-sm text-muted-foreground leading-relaxed"
                >
                  <span className="text-brand mt-1">•</span>
                  <span>{responsibility}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </Stagger>
    </Section>
  );
}