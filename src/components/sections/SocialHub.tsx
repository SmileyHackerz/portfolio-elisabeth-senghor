import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolio } from "@/src/data/portfolio";
import { SocialCard } from "@/src/components/ui/SocialCard";
import { Badge } from "@/src/components/ui/Badge";
import { Users, Sparkle } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function SocialHub() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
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

      gsap.fromTo(
        gridRef.current?.children ? Array.from(gridRef.current.children) : [],
        { opacity: 0, y: 80, scale: 0.95 },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1,
          duration: 1.2, 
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

  return (
    <section id="social" ref={sectionRef} className="relative bg-secondary/20 py-32 md:py-48 overflow-hidden">
      {/* Decorative Glows */}
      <div className="absolute top-10 left-10 w-[40vw] h-[40vw] rounded-full bg-accent/20 blur-[130px] pointer-events-none mix-blend-multiply" />
      <div className="absolute bottom-10 right-10 w-[30vw] h-[30vw] rounded-full bg-primary/20 blur-[100px] pointer-events-none mix-blend-multiply" />

      <div className="container-premium relative z-10">
        
        {/* Header */}
        <div ref={textRef} className="flex flex-col items-center text-center gap-6 max-w-3xl mx-auto mb-20">
          <Badge className="bg-white/80 shadow-sm border-white/60">
            <Users className="w-3 h-3 mr-2 text-dark/70" />
            Social Hub
          </Badge>
          
          <h2 className="text-display-md md:text-display-lg font-serif leading-[1.05] tracking-tight text-dark flex items-center justify-center gap-2 flex-wrap">
            Rejoignez ma 
            <span className="italic font-light italic-light mx-2">communauté</span>
            <Sparkle className="w-10 h-10 text-primary animate-pulse" strokeWidth={1} />
          </h2>
          
          <p className="text-body-lg text-muted leading-relaxed">
            Suivez mes aventures, mes réflexions et mon évolution à travers différents univers créatifs. Un écosystème numérique où l'on grandit ensemble.
          </p>
        </div>

        {/* 3D Glassmorphism Cards Grid */}
        <div 
          ref={gridRef} 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 perspective-1000 max-w-6xl mx-auto"
          style={{ perspective: "1200px" }}
        >
          {portfolio.personal.socials.map((social) => (
            <div key={social.name} className="will-change-transform">
              <SocialCard social={social} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
