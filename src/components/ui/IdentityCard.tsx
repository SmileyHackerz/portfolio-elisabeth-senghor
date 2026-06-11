import { useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "motion/react";
import { cn } from "@/src/lib/utils";
import { IdentityTrait } from "@/src/types";

interface IdentityCardProps {
  trait: IdentityTrait;
  className?: string;
}

export function IdentityCard({ trait, className }: IdentityCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  
  // Motion values to track mouse position relatively (-0.5 to 0.5)
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  // Motion values to track absolute mouse position for the glow effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth out the rotation values
  const springConfig = { damping: 20, stiffness: 300, mass: 0.5 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], ["12deg", "-12deg"]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], ["-12deg", "12deg"]), springConfig);

  const [isHovered, setIsHovered] = useState(false);

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    
    // Tilt tracking values
    const width = rect.width;
    const height = rect.height;
    const localX = event.clientX - rect.left;
    const localY = event.clientY - rect.top;

    x.set(localX / width - 0.5);
    y.set(localY / height - 0.5);
    
    // Glow tracking values
    mouseX.set(localX);
    mouseY.set(localY);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d"
      }}
      className={cn(
        "relative w-full h-[360px] p-8 md:p-10 rounded-3xl border border-white/60 flex flex-col justify-between overflow-hidden cursor-pointer",
        "bg-white/40 backdrop-blur-2xl shadow-glass transition-shadow duration-500",
        isHovered && "shadow-premium-xl",
        className
      )}
    >
      {/* Dynamic Pink Glow following mouse */}
      <motion.div
        className="absolute inset-0 z-0 pointer-events-none opacity-0 transition-opacity duration-500 will-change-transform"
        animate={{ opacity: isHovered ? 1 : 0 }}
        style={{
          background: useMotionTemplate`radial-gradient(350px circle at ${mouseX}px ${mouseY}px, var(--color-accent) 0%, transparent 70%)`,
          opacity: 0.15
        }}
      />

      {/* 3D Content Wrapper */}
      <div 
        style={{ transform: "translateZ(60px)", transformStyle: "preserve-3d" }} 
        className="relative z-10 flex flex-col h-full justify-between pointer-events-none"
      >
        <span className="text-display-md text-primary font-serif font-medium mix-blend-multiply tracking-tighter opacity-80">
          {trait.number}
        </span>

        <div>
          <h3 className="text-heading-3 font-serif mb-3 leading-tight text-dark">
            {trait.title}
          </h3>
          <p className="text-body-sm text-muted/90 max-w-[95%] leading-relaxed">
            {trait.description}
          </p>
        </div>
      </div>
      
      {/* Shine effect over everything */}
      <div className="absolute inset-0 rounded-3xl pointer-events-none border border-white mix-blend-overlay z-20" />
    </motion.div>
  );
}
