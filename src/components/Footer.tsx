import { Link } from "react-router-dom";
import { ArrowUpRight, Instagram, Twitter, Youtube, Phone, MapPin } from "lucide-react";
import logo from "@/assets/ricobanks-logo.png";

const footerLinks = {
  explore: [
    { name: "Artists", path: "/artists" },
    { name: "Studio", path: "/studio" },
    { name: "Projects", path: "/projects" },
    { name: "Films & Visuals", path: "/films" },
  ],
  company: [
    { name: "About", path: "/#about" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" },
    { name: "Book a Session", path: "/book" },
  ],
};

const socials = [
  { icon: Instagram, href: "https://instagram.com/ricobanks", label: "Instagram" },
  { icon: Twitter, href: "https://twitter.com/ricobanks", label: "Twitter" },
  { icon: Youtube, href: "https://youtube.com/ricobanks", label: "YouTube" },
];

export const Footer = () => {
  return (
    <footer className="bg-rico-charcoal border-t border-border relative grain-overlay">
      {/* CTA Banner */}
      <div className="border-b border-border">
        <div className="container mx-auto px-6 lg:px-12 py-16 lg:py-24">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-foreground leading-none">
                READY TO CREATE<span className="text-primary">?</span>
              </h2>
              <p className="font-body text-lg text-foreground/60 mt-4 max-w-xl">
                Let's build something that moves people. Your vision, our
                expertise — amplified.
              </p>
            </div>
            <Link
              to="/book"
              className="group inline-flex items-center gap-3 bg-primary text-primary-foreground px-10 py-5 font-display text-2xl tracking-wider uppercase hover:shadow-glow-amber transition-all duration-300 self-start lg:self-auto"
            >
              Start a Project
              <ArrowUpRight className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-6 lg:px-12 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <img src={logo} alt="RicoBanks" className="h-16 w-auto mb-6" />
            <p className="font-body text-foreground/60 text-sm leading-relaxed mb-6">
              Nairobi's creative powerhouse. Music production, visual arts, and
              cultural movement.
            </p>
            <div className="flex gap-4">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-all"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Explore Links */}
          <div>
            <h4 className="font-display text-lg text-foreground mb-6">
              EXPLORE
            </h4>
            <ul className="space-y-4">
              {footerLinks.explore.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="font-body text-foreground/60 hover:text-primary transition-colors link-underline"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-display text-lg text-foreground mb-6">
              COMPANY
            </h4>
            <ul className="space-y-4">
              {footerLinks.company.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="font-body text-foreground/60 hover:text-primary transition-colors link-underline"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg text-foreground mb-6">
              CONTACT
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+254704851026"
                  className="flex items-center gap-3 font-body text-foreground/60 hover:text-primary transition-colors"
                >
                  <Phone size={16} />
                  0704 851 026
                </a>
              </li>
              <li>
                <span className="flex items-start gap-3 font-body text-foreground/60">
                  <MapPin size={16} className="mt-1 flex-shrink-0" />
                  Westlands, Nairobi, Kenya
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="font-body text-sm text-foreground/40">
            © {new Date().getFullYear()} RicoBanks Production Limited. All
            rights reserved.
          </p>
          <p className="font-body text-sm text-foreground/40">
            Built in Nairobi<span className="text-primary">.</span> Heard
            everywhere<span className="text-primary">.</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
