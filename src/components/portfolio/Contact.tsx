import { useState } from "react";
import { Section } from "./Section";
import { Reveal } from "./Reveal";
import { FiPhone, FiMail, FiLinkedin, FiMapPin, FiSend, FiCheck } from "react-icons/fi";

const info = [
  { Icon: FiMail, label: "Email", value: "harisundar568@gmail.com", href: "mailto:harisundar568@gmail.com" },
  { Icon: FiPhone, label: "Phone", value: "+91 7502011917", href: "tel:+917502011917" },
  { Icon: FiPhone, label: "Alt Phone", value: "+91 8248847638", href: "tel:+918248847638" },
  { Icon: FiLinkedin, label: "LinkedIn", value: "linkedin.com/in/harihara-sundar-p", href: "https://linkedin.com/in/harihara-sundar-p" },
  { Icon: FiMapPin, label: "Location", value: "Chennai, India" },
];

export function Contact() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = encodeURIComponent(String(data.get("name") || ""));
    const company = encodeURIComponent(String(data.get("company") || ""));
    const email = encodeURIComponent(String(data.get("email") || ""));
    const message = encodeURIComponent(String(data.get("message") || ""));
    const body = `Name: ${name}%0ACompany: ${company}%0AEmail: ${email}%0A%0A${message}`;
    window.location.href = `mailto:harisundar568@gmail.com?subject=Portfolio%20Inquiry%20from%20${name}&body=${body}`;
    setSent(true);
  }

  return (
    <Section
      id="contact"
      eyebrow="Get in touch"
      title={<>Let&apos;s build something <span className="gradient-text">compliant</span></>}
      description="Open to QARA leadership roles, consulting engagements, and audit support."
    >
      <div className="grid lg:grid-cols-5 gap-6">
        <Reveal className="lg:col-span-2">
          <div className="relative glass rounded-3xl p-7 shadow-card h-full overflow-hidden">
            <div className="absolute -top-20 -right-20 h-56 w-56 rounded-full blur-3xl opacity-30"
                 style={{ background: "var(--gradient-brand)" }} />
            <div className="relative">
              <h3 className="text-xl font-semibold">Contact Information</h3>
              <p className="mt-2 text-sm text-muted-foreground">Reach out via any channel — replies typically within 24 hours.</p>
              <div className="mt-6 space-y-3">
                {info.map((it, i) => {
                  const content = (
                    <div className="flex items-center gap-3 rounded-2xl p-3 border border-border bg-card/40 hover:bg-card/80 transition">
                      <div className="h-10 w-10 shrink-0 rounded-xl grid place-items-center gradient-brand text-white shadow-glow">
                        <it.Icon size={16} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs text-muted-foreground">{it.label}</div>
                        <div className="text-sm font-medium truncate">{it.value}</div>
                      </div>
                    </div>
                  );
                  return it.href ? (
                    <a key={i} href={it.href} target={it.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                      {content}
                    </a>
                  ) : (
                    <div key={i}>{content}</div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-3">
          <form
            onSubmit={onSubmit}
            className="relative glass rounded-3xl p-7 shadow-card overflow-hidden"
          >
            <div className="absolute -bottom-20 -left-20 h-56 w-56 rounded-full blur-3xl opacity-30"
                 style={{ background: "var(--gradient-brand)" }} />
            <div className="relative grid sm:grid-cols-2 gap-4">
              <Field name="name" label="Name" required />
              <Field name="email" type="email" label="Email" required />
              <Field name="company" label="Company" className="sm:col-span-2" />
              <Field name="message" label="Message" textarea className="sm:col-span-2" required />
            </div>
            <button
              type="submit"
              className="relative mt-5 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-white gradient-brand shadow-glow hover:scale-[1.02] transition"
            >
              {sent ? <><FiCheck /> Opened in mail</> : <><FiSend /> Send Message</>}
            </button>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}

function Field({
  name, label, type = "text", required, textarea, className = "",
}: {
  name: string; label: string; type?: string; required?: boolean; textarea?: boolean; className?: string;
}) {
  const base = "w-full px-4 py-3 rounded-xl border border-border bg-card/60 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand/40 focus:border-brand transition";
  return (
    <label className={`block ${className}`}>
      <span className="text-xs text-muted-foreground font-medium">{label}{required && " *"}</span>
      {textarea ? (
        <textarea name={name} required={required} rows={5} placeholder={`Your ${label.toLowerCase()}...`} className={`mt-1.5 ${base} resize-none`} />
      ) : (
        <input name={name} type={type} required={required} placeholder={`Your ${label.toLowerCase()}...`} className={`mt-1.5 ${base}`} />
      )}
    </label>
  );
}
