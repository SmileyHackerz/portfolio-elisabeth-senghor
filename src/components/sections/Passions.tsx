import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolio } from "@/src/data/portfolio";
import { PassionCard } from "@/src/components/ui/PassionCard";
import { Badge } from "@/src/components/ui/Badge";
import { Heart, Sparkles } from "lucide-react";
import { cn } from "@/src/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export function Passions() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Setup Text Reveal Animation
      gsap.fromTo(
        textRef.current?.children ? Array.from(textRef.current.children) : [],
        { opacity: 0, y: 40 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1.2, 
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 85%",
          }
        }
      );

      // Setup Cards Reveal Animation
      gsap.fromTo(
        gridRef.current?.children ? Array.from(gridRef.current.children) : [],
        { opacity: 0, y: 100, scale: 0.9 },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1,
          duration: 1.5, 
          stagger: 0.1,
          ease: "back.out(1.2)",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 80%",
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Masonry grid configuration
  const getSizeClasses = (size?: string) => {
    switch (size) {
      case "large":
        return "col-span-2 row-span-2 h-[400px] md:h-[500px]";
      case "medium":
        return "col-span-2 md:col-span-1 row-span-1 h-[240px] md:h-[280px]";
      case "small":
      default:
        return "col-span-1 row-span-1 h-[200px] md:h-[240px]";
    }
  };

  return (
    <section ref={sectionRef} className="relative bg-white py-32 md:py-48 overflow-hidden border-t border-border/30">
      <div className="container-premium relative z-10">
        
        {/* Section Header */}
        <div ref={textRef} className="flex flex-col items-center text-center gap-6 max-w-3xl mx-auto mb-20 md:mb-32">
          <Badge className="bg-secondary shadow-sm">
            <Heart className="w-3 h-3 mr-2 text-primary" />
            Mes Passions
          </Badge>
          
          <h2 className="text-display-md font-serif leading-tight tracking-tight text-dark flex items-center justify-center gap-4 flex-wrap">
            Ce qui m'anime
            <Sparkles className="w-8 h-8 text-accent transform -rotate-12" />
          </h2>
          
          <p className="text-body-lg text-muted leading-relaxed">
            Au-delà du code, je nourris mon imagination et mon équilibre à travers une diversité d'intérêts qui façonnent ma vision du monde et enrichissent ma démarche créative.
          </p>
        </div>

        {/* Masonry Grid Layout */}
        <div 
          ref={gridRef}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 auto-rows-[minmax(0,auto)]"
        >
          {portfolio.passions.map((passion, i) => (
            <div 
              key={passion.id} 
              className={cn(getSizeClasses(passion.size))}
            >
              <PassionCard passion={passion} className="w-full h-full" />
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
