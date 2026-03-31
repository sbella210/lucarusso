import { Instagram, Facebook, Linkedin } from "lucide-react";

const quickLinks = [
  { label: "Servizi", href: "#servizi" },
  { label: "Chi Sono", href: "#chi-sono" },
  { label: "Metodo", href: "#metodo" },
  { label: "Webinar", href: "/webinar" },
  { label: "Contatti", href: "#contatti" },
];

const serviceLinks = [
  "Ginnastica Posturale",
  "EMS Training",
  "Bike Infrared & Vacuum",
  "Panca WBS",
  "Circuiti Corpo Libero",
  "Preparazione Padel",
];

const socials = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer className="bg-brand-black border-t border-brand-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <span className="font-heading font-bold text-lg tracking-[0.3em] text-brand-cream">
                DOTT. LUCA RUSSO
              </span>
              <br />
              <span className="text-[10px] tracking-[0.25em] text-brand-muted uppercase">
                Sport & Wellness | Posturology
              </span>
            </div>
            <p className="text-brand-muted text-sm leading-relaxed mb-6">
              Specialista dell&apos;attività motoria. Posturologia,
              preparazione atletica e tecnologie innovative per il tuo
              benessere.
            </p>
            <div className="flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 flex items-center justify-center border border-brand-border rounded-sm text-brand-muted hover:text-brand-green hover:border-brand-green/40 transition-all duration-300"
                >
                  <social.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-xs tracking-[0.2em] uppercase mb-6">
              Navigazione
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-brand-muted text-sm hover:text-brand-green transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-semibold text-xs tracking-[0.2em] uppercase mb-6">
              Servizi
            </h4>
            <ul className="space-y-3">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <a
                    href="#servizi"
                    className="text-brand-muted text-sm hover:text-brand-green transition-colors duration-300"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-xs tracking-[0.2em] uppercase mb-6">
              Contatti
            </h4>
            <ul className="space-y-3 text-brand-muted text-sm">
              <li>Via Roma 1, 00100 Roma</li>
              <li>+39 000 000 0000</li>
              <li>info@lucarusso.it</li>
              <li className="pt-2 text-xs text-brand-green/50">
                (dati placeholder - da aggiornare)
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-brand-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-brand-muted text-xs">
            &copy; {new Date().getFullYear()} Dott. Luca Russo Sport & Wellness | Posturology.
            Tutti i diritti riservati.
          </p>
          <p className="text-brand-muted/50 text-xs">
            P.IVA: 00000000000 (placeholder)
          </p>
        </div>
      </div>
    </footer>
  );
}
