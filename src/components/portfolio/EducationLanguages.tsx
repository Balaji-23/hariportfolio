import { Section } from "./Section";
import { Reveal } from "./Reveal";
import { FiBookOpen, FiGlobe } from "react-icons/fi";

const langs = [
  { name: "English", level: "Full Professional" },
  { name: "Tamil", level: "Native" },
  { name: "Kannada", level: "Full Professional" },
  { name: "Telugu", level: "Elementary" },
];

export function EducationLanguages() {
  return (
    <Section
      id="education"
      eyebrow="Education & Languages"
      title={<>Foundations &amp; <span className="gradient-text">communication</span></>}
    >
      <div className="grid md:grid-cols-2 gap-5">
        <Reveal>
          <div className="relative glass rounded-3xl p-8 shadow-card overflow-hidden h-full">
            <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full blur-3xl opacity-30"
                 style={{ background: "var(--gradient-brand)" }} />
            <div className="relative">
              <div className="h-12 w-12 rounded-2xl grid place-items-center gradient-brand text-white shadow-glow">
                <FiBookOpen size={20} />
              </div>
              <div className="mt-5 text-xs uppercase tracking-wider text-muted-foreground">2014 – 2018</div>
              <h3 className="mt-1 text-xl font-semibold">Bachelor of Mechanical Engineering</h3>
              <p className="text-brand font-medium">Park College of Technology</p>
              <p className="mt-4 text-sm text-muted-foreground">
                Foundational training in mechanical systems, manufacturing, and engineering design that underpins my approach to medical device quality and design controls.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative glass rounded-3xl p-8 shadow-card overflow-hidden h-full">
            <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full blur-3xl opacity-30"
                 style={{ background: "var(--gradient-brand)" }} />
            <div className="relative">
              <div className="h-12 w-12 rounded-2xl grid place-items-center gradient-brand text-white shadow-glow">
                <FiGlobe size={20} />
              </div>
              <h3 className="mt-5 text-xl font-semibold">Languages</h3>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {langs.map((l) => (
                  <div key={l.name} className="rounded-2xl p-4 border border-border bg-card/40">
                    <div className="font-semibold text-sm">{l.name}</div>
                    <div className="text-xs text-muted-foreground mt-1">{l.level}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
