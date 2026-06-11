import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { cn } from "@/src/lib/utils";

interface AppleTextRevealProps {
  text: string;
  className?: string;
  highlightWords?: string[];
}

export function AppleTextReveal({ text, className, highlightWords = [] }: AppleTextRevealProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 50%"]
  });

  const words = text.split(" ");

  return (
    <p ref={containerRef} className={cn("flex flex-wrap gap-x-[0.25em] gap-y-1", className)}>
      {words.map((word, i) => {
        // We calculate the start and end of this word's animation based on its index
        const start = i / words.length;
        const end = start + (1 / words.length);
        
        // eslint-disable-next-line react-hooks/rules-of-hooks
        const opacity = useTransform(scrollYProgress, [start, end], [0.2, 1]);
        
        const isHighlight = highlightWords.includes(word.replace(/[.,]/g, ''));
        
        return (
          <motion.span 
            key={i} 
            style={{ opacity }}
            className={isHighlight ? "text-primary font-medium" : "text-dark"}
          >
            {word}
          </motion.span>
        );
      })}
    </p>
  );
}
