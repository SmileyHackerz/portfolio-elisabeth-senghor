import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { portfolio } from "@/src/data/portfolio";

export function Loader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate loading
    const duration = 2500; // 2.5 seconds
    const interval = 50;
    const steps = duration / interval;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const newProgress = Math.min(Math.round((currentStep / steps) * 100), 100);
      setProgress(newProgress);

      if (currentStep >= steps) {
        clearInterval(timer);
        setTimeout(() => onComplete(), 400); // Wait a bit before triggering the exit animation
      }
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        key="loader"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, y: "-100%" }}
        transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
        className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-background text-dark overflow-hidden"
      >
        {/* Decorative ambient glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vh] h-[60vh] bg-primary/20 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center">
          <motion.h1 
            className="font-serif text-3xl md:text-5xl tracking-widest uppercase text-dark mb-8 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {portfolio.personal.firstName}
            <br />
            <span className="text-muted text-xl md:text-3xl mt-2 block">{portfolio.personal.lastName}</span>
          </motion.h1>

          <div className="flex flex-col items-center w-64">
            <div className="flex justify-between w-full text-xs font-mono text-muted mb-3 uppercase tracking-widest">
              <span>Loading</span>
              <span>{progress}%</span>
            </div>
            
            <div className="w-full h-[1px] bg-border relative overflow-hidden">
              <motion.div 
                className="absolute top-0 left-0 h-full bg-dark"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.1, ease: "linear" }}
              />
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
