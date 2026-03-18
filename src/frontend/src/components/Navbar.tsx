import { Menu } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("#home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = navLinks.map((l) => l.href.replace("#", ""));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(`#${sections[i]}`);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNav = (href: string) => {
    setActive(href);
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-3xl px-4"
    >
      <div
        className={`glass rounded-pill px-4 py-2.5 flex items-center justify-between transition-all duration-300 ${
          scrolled ? "shadow-glass" : ""
        }`}
      >
        <span className="font-bold text-sm tracking-wider text-cyan-glow uppercase">
          Kanishka Chourey
        </span>
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                type="button"
                data-ocid={`nav.${link.label.toLowerCase()}.link`}
                onClick={() => handleNav(link.href)}
                className={`relative px-4 py-1.5 rounded-pill text-sm font-medium transition-all duration-300 ${
                  active === link.href
                    ? "text-[#0B0F14]"
                    : "text-[#B7C0CB] hover:text-[#F2F5F8]"
                }`}
              >
                {active === link.href && (
                  <span
                    className="absolute inset-0 rounded-pill"
                    style={{
                      background: "linear-gradient(135deg, #4CC3FF, #2F8DFF)",
                      boxShadow: "0 0 15px rgba(76,195,255,0.5)",
                    }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          aria-label="Menu"
          className="md:hidden text-[#B7C0CB] p-1"
        >
          <Menu size={20} />
        </button>
      </div>
    </motion.nav>
  );
}
