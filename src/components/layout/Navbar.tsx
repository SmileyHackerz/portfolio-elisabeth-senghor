import { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { portfolio } from "@/src/data/portfolio";
import { Menu, X } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { MagneticButton } from "@/src/components/animations";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  const navLinks = [
    { name: "Identité", href: "#about" },
    { name: "Passions", href: "#passions" },
    { name: "Racines", href: "#roots" },
    { name: "Galerie", href: "#gallery" },
    { name: "Social Hub", href: "#social" },
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, href: string) => {
    e.preventDefault();
    setIsMenuOpen(false);
    
    // Smooth scroll via lenis will handle the actual sliding if set up, 
    // or fallback to native smooth scroll
    const targetId = href.replace("#", "");
    const elem = document.getElementById(targetId);
    if (elem) {
      elem.scrollIntoView({ behavior: "smooth" });
    } else {
       window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          isScrolled ? "py-4" : "py-6 md:py-8"
        )}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <div className="container-premium">
          <div className={cn(
            "flex items-center justify-between px-6 py-4 rounded-full transition-all duration-500",
            isScrolled ? "glass-nav shadow-sm border border-border/50" : "bg-transparent"
          )}>
            
            {/* Logo */}
            <MagneticButton>
              <a href="#" onClick={(e) => handleScroll(e, "#")} className="font-serif text-lg tracking-widest text-dark z-50 relative">
                {portfolio.personal.firstName[0]}.{portfolio.personal.lastName[0]}.
              </a>
            </MagneticButton>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <MagneticButton key={link.name}>
                  <a 
                    href={link.href}
                    onClick={(e) => handleScroll(e, link.href)}
                    className="font-sans text-sm font-medium tracking-wide text-dark/80 hover:text-primary transition-colors duration-300 relative group"
                  >
                    {link.name}
                    <span className="absolute -bottom-1 left-1/2 w-0 h-[1px] bg-primary transition-all duration-300 group-hover:w-full group-hover:left-0" />
                  </a>
                </MagneticButton>
              ))}
            </div>

            {/* Contact Button */}
            <div className="hidden md:block">
              <MagneticButton>
                <a 
                  href={`mailto:${portfolio.personal.email}`}
                  className="text-xs font-sans uppercase tracking-[0.1em] px-6 py-3 rounded-full border border-dark/20 hover:border-dark text-dark transition-all duration-300 hover:bg-dark hover:text-white"
                >
                  Let's Talk
                </a>
              </MagneticButton>
            </div>

            {/* Mobile Menu Toggle */}
            <button 
              className="md:hidden p-2 text-dark relative z-50 mix-blend-difference hover:opacity-70 transition-opacity"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <motion.div
        className="fixed inset-0 bg-dark z-40 flex flex-col items-center justify-center"
        initial={{ opacity: 0, y: "-100%" }}
        animate={{ 
          opacity: isMenuOpen ? 1 : 0,
          y: isMenuOpen ? "0%" : "-100%" 
        }}
        transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        style={{ pointerEvents: isMenuOpen ? "auto" : "none" }}
      >
        <div className="flex flex-col items-center gap-8">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              onClick={(e) => handleScroll(e, link.href)}
              className="font-serif text-4xl text-white hover:text-primary transition-colors"
              initial={{ opacity: 0, y: 20 }}
              animate={isMenuOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
            >
              {link.name}
            </motion.a>
          ))}
          <motion.a 
            href={`mailto:${portfolio.personal.email}`}
            className="mt-8 text-sm font-sans uppercase tracking-widest text-[#fadadd] border-b border-[#fadadd]/30 pb-2"
            initial={{ opacity: 0, y: 20 }}
            animate={isMenuOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.4, delay: 0.6 }}
          >
            {portfolio.personal.email}
          </motion.a>
        </div>
      </motion.div>
    </>
  );
}
