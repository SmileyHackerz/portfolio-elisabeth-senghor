import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { portfolio } from "@/src/data/portfolio";
import { SocialIcon } from "@/src/components/ui/SocialIcon";
import { Share2, X } from "lucide-react";
import { cn } from "@/src/lib/utils";

export function FloatingSocials() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show when user scrolls past 500px to not clash with hero intro
      setIsVisible(window.scrollY > 500);
      if (window.scrollY < 500) setIsOpen(false);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          exit={{ opacity: 0, scale: 0.8, x: 20 }}
          className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3"
        >
          {/* Expanded Menu */}
          <AnimatePresence>
            {isOpen && (
              <motion.div 
                initial={{ opacity: 0, height: 0, y: 10 }}
                animate={{ opacity: 1, height: "auto", y: 0 }}
                exit={{ opacity: 0, height: 0, y: 10 }}
                className="flex flex-col gap-3 items-center overflow-hidden"
              >
                {portfolio.personal.socials.map((social, i) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="w-12 h-12 rounded-full bg-white/80 backdrop-blur-md shadow-premium-md border border-white flex items-center justify-center text-dark hover:bg-dark hover:text-white hover:scale-110 transition-all duration-300 group"
                    aria-label={`Visit my ${social.name}`}
                  >
                    <SocialIcon name={social.icon} className="w-5 h-5 transition-transform group-hover:scale-110" />
                  </motion.a>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Master Toggle Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={cn(
              "w-14 h-14 rounded-full flex items-center justify-center shadow-premium-xl transition-all duration-300 z-50",
              isOpen 
                ? "bg-white text-dark border-border" 
                : "bg-dark text-white hover:scale-105"
            )}
            aria-label="Toggle Social Links"
          >
            <motion.div
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={{ duration: 0.4, ease: "anticipate" }}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Share2 className="w-6 h-6" />}
            </motion.div>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
