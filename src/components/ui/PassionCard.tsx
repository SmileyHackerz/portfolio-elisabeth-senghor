import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { cn } from "@/src/lib/utils";
import { Image } from "@/src/components/ui/Image";
import { PassionData } from "@/src/types";

interface PassionCardProps {
  passion: PassionData;
  className?: string;
}

export function PassionCard({ passion, className }: PassionCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  });

  // Subtle parallax effect for images
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95]);

  return (
    <motion.div
      ref={cardRef}
      style={{ scale }}
      className={cn(
        "group relative overflow-hidden rounded-3xl bg-secondary/80 flex items-center justify-center isolation-auto border border-border/50",
        "transition-all duration-700 ease-out hover:shadow-premium-lg cursor-crosshair",
        className
      )}
    >
      {passion.image ? (
        <>
          <motion.div style={{ y }} className="absolute inset-0 w-full h-[120%] -top-[10%] z-0">
            <Image
              src={passion.image}
              alt={passion.title}
              className="w-full h-full object-cover transition-transform duration-1000 ease-in-out group-hover:scale-110 blur-[1px] group-hover:blur-0"
              lazy={true}
            />
          </motion.div>
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/20 to-transparent z-10 transition-opacity duration-500 ease-in-out group-hover:opacity-90" />
          
          <div className="absolute inset-0 p-8 flex flex-col justify-end z-20 overflow-hidden text-left">
            <motion.h3 
              className="text-heading-3 font-serif text-white whitespace-pre-line leading-tight transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out"
            >
              {passion.title}
            </motion.h3>
            <div className="h-0 group-hover:h-8 transition-all duration-500 ease-out opacity-0 group-hover:opacity-100 mt-2 flex items-center">
               <div className="w-12 h-[1px] bg-primary/80" />
            </div>
          </div>
        </>
      ) : (
        <div className="relative z-10 w-full p-8 h-full flex flex-col items-center justify-center text-center bg-white/40 backdrop-blur-md">
           <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
           <h3 className="text-heading-3 font-serif text-dark whitespace-pre-line leading-tight relative z-20 group-hover:scale-105 transition-transform duration-500">
            {passion.title}
          </h3>
        </div>
      )}
    </motion.div>
  );
}
