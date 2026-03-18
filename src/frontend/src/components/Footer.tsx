import { Github, Heart, Linkedin, Mail, Twitter } from "lucide-react";
import { motion } from "motion/react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  { icon: Github, href: "https://github.com/kanishkachourey", label: "GitHub" },
  {
    icon: Linkedin,
    href: "https://linkedin.com/in/kanishkachourey",
    label: "LinkedIn",
  },
  { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
  { icon: Mail, href: "mailto:kanishkachourey5@gmail.com", label: "Email" },
];

export default function Footer() {
  const scrollTo = (href: string) => {
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative py-10 mt-0">
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, rgba(11,15,20,0.8) 100%)",
          borderTop: "1px solid rgba(58,71,86,0.3)",
        }}
      />
      <div className="relative container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-1">
            <span className="font-bold text-sm tracking-wider text-cyan-glow uppercase">
              Kanishka Chourey
            </span>
            <span className="text-xs" style={{ color: "#8E98A6" }}>
              AI Software Developer
            </span>
          </div>

          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.href}
                data-ocid={`footer.${link.label.toLowerCase()}.link`}
                onClick={() => scrollTo(link.href)}
                className="text-xs transition-colors hover:text-cyan-glow"
                style={{ color: "#8E98A6" }}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {socials.map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                whileHover={{ scale: 1.15, y: -2 }}
                className="w-8 h-8 rounded-full flex items-center justify-center transition-colors"
                style={{
                  background: "rgba(28,38,52,0.8)",
                  border: "1px solid rgba(58,71,86,0.5)",
                  color: "#8E98A6",
                }}
              >
                <s.icon size={15} />
              </motion.a>
            ))}
          </div>
        </div>

        <div
          className="mt-6 pt-6 text-center text-xs flex flex-col sm:flex-row items-center justify-center gap-2"
          style={{
            color: "#8E98A6",
            borderTop: "1px solid rgba(58,71,86,0.2)",
          }}
        >
          <span>
            © {new Date().getFullYear()} Kanishka Chourey. All rights reserved.
          </span>
          <span className="hidden sm:inline">·</span>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-cyan-glow transition-colors"
          >
            Built with <Heart size={11} className="text-red-400" /> using
            caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
