import { FiLinkedin, FiMail, FiPhone } from "react-icons/fi";
import profile from '../../assets/image.jpeg'
const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="relative mt-16 border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-12 grid md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-2">
            {/* <div className="h-10 w-10 rounded-xl gradient-brand grid place-items-center font-display font-bold text-white shadow-glow">
              HS
            </div> */}
            <div className="h-10 w-10 rounded-xl overflow-hidden shadow-glow">
  <img
    src={profile}
    alt="Profile"
    className="h-full w-full object-cover"
  />
</div>
            <div>
              <div className="font-semibold">Harihara Sundar P</div>
              <div className="text-xs text-muted-foreground">QARA Manager · MedTech</div>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground max-w-sm">
            Building quality-driven medical devices through regulatory excellence.
          </p>
        </div>
        <div>
          <div className="text-xs uppercase tracking-wider text-muted-foreground font-medium">Quick Links</div>
          <ul className="mt-4 grid grid-cols-2 gap-2">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-sm text-muted-foreground hover:text-foreground transition">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-wider text-muted-foreground font-medium">Connect</div>
          <div className="mt-4 flex items-center gap-3">
            <a href="https://linkedin.com/in/harihara-sundar-p" target="_blank" rel="noreferrer"
               aria-label="LinkedIn"
               className="h-10 w-10 grid place-items-center rounded-xl border border-border hover:border-brand hover:text-brand transition">
              <FiLinkedin size={16} />
            </a>
            <a href="mailto:harisundar568@gmail.com" aria-label="Email"
               className="h-10 w-10 grid place-items-center rounded-xl border border-border hover:border-brand hover:text-brand transition">
              <FiMail size={16} />
            </a>
            <a href="tel:+917502011917" aria-label="Phone"
               className="h-10 w-10 grid place-items-center rounded-xl border border-border hover:border-brand hover:text-brand transition">
              <FiPhone size={16} />
            </a>
          </div>
          <div className="mt-4 text-xs text-muted-foreground">Chennai, India</div>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-6xl px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} Harihara Sundar P. All rights reserved.</div>
          <div>Designed &amp; built with care.</div>
        </div>
      </div>
    </footer>
  );
}
