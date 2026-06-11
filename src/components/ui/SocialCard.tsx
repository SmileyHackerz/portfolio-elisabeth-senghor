import { useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "motion/react";
import { cn } from "@/src/lib/utils";
import { SocialLink } from "@/src/types";
import { SocialIcon } from "./SocialIcon";

interface SocialCardProps {
  social: SocialLink;
  className?: string;
}

export function SocialCard({ social, className }: SocialCardProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 300, mass: 0.5 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], ["15deg", "-15deg"]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], ["-15deg", "15deg"]), springConfig);

  const [isHovered, setIsHovered] = useState(false);

  function handleMouseMove(event: React.MouseEvent<HTMLAnchorElement>) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    
    const width = rect.width;
    const height = rect.height;
    const localX = event.clientX - rect.left;
    const localY = event.clientY - rect.top;

    x.set(localX / width - 0.5);
    y.set(localY / height - 0.5);
    
    mouseX.set(localX);
    mouseY.set(localY);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  }

  return (
    <motion.a
      href={social.url}
      target="_blank"
      rel="noopener noreferrer"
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
        "relative block w-full p-8 rounded-3xl border border-white/60 overflow-hidden",
        "bg-white/40 backdrop-blur-2xl shadow-glass transition-shadow duration-500",
        isHovered && "shadow-premium-xl",
        className
      )}
    >
      <motion.div
        className="absolute inset-0 z-0 pointer-events-none opacity-0 transition-opacity duration-500"
        animate={{ opacity: isHovered ? 1 : 0 }}
        style={{
          background: useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, var(--color-accent) 0%, transparent 60%)`,
          opacity: 0.2
        }}
      />

      <div 
        style={{ transform: "translateZ(50px)", transformStyle: "preserve-3d" }} 
        className="relative z-10 flex flex-col justify-between h-full pointer-events-none min-h-[140px]"
      >
        <div className="flex justify-between items-start">
          <div className="w-12 h-12 rounded-full bg-white/60 backdrop-blur-md flex items-center justify-center border border-white shadow-sm">
            <SocialIcon name={social.icon} className="w-6 h-6 text-dark" />
          </div>
          
          {social.followers && (
            <div className="text-right">
              <span className="block text-xl font-serif font-medium tracking-tight text-dark">
                {social.followers}
              </span>
              <span className="text-[10px] uppercase font-sans tracking-widest text-muted">
                Followers
              </span>
            </div>
          )}
        </div>

        <div className="mt-8">
          <h3 className="text-xl font-serif text-dark tracking-tight">
            {social.name}
          </h3>
          {social.handle && (
            <p className="text-sm font-sans text-muted mt-1">
              {social.handle}
            </p>
          )}
        </div>
      </div>
      
      <div className="absolute inset-0 rounded-3xl pointer-events-none border border-white mix-blend-overlay z-20" />
    </motion.a>
  );
}
