import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolio } from "@/src/data/portfolio";
import { IdentityCard } from "@/src/components/ui/IdentityCard";
import { Badge } from "@/src/components/ui/Badge";
import { User, Sparkle } from "lucide-react";
import { AppleTextReveal } from "@/src/components/animations";

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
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
          },
        },
      );

      // Setup Cards Reveal Animation
      gsap.fromTo(
        gridRef.current?.children ? Array.from(gridRef.current.children) : [],
        { opacity: 0, y: 120, rotationX: -15, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          rotationX: 0,
          scale: 1,
          duration: 1.5,
          stagger: 0.15,
          ease: "expo.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 80%",
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-secondary/40 py-32 md:py-48 overflow-hidden rounded-[2.5rem] mt-[-2rem] z-20 shadow-premium-xl"
    >
      {/* Subtle Background Art */}
      <div className="absolute top-0 right-0 w-[50vw] h-[50vw] rounded-full bg-accent/15 blur-[120px] pointer-events-none mix-blend-multiply" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[40vw] h-[40vw] rounded-full bg-primary/20 blur-[130px] pointer-events-none mix-blend-multiply" />

      <div className="container-premium relative z-10 w-full">
        {/* Section Header */}
        <div
          ref={textRef}
          className="flex flex-col items-start gap-6 max-w-4xl mb-24"
        >
          <Badge className="bg-white/80 shadow-sm border-white/60">
            <User className="w-3 h-3 mr-2 text-dark/70" />
            About Me
          </Badge>

          <h2 className="text-[12vw] md:text-display-lg font-serif leading-[1.05] tracking-tight text-dark flex flex-wrap items-center gap-4">
            Mon Identité
            <Sparkle
              className="w-10 h-10 md:w-16 md:h-16 text-primary animate-pulse"
              strokeWidth={1}
            />
          </h2>

          <div className="md:ml-16 pl-6 lg:pl-10 mt-8 md:mt-12 border-l-4 border-primary/40 leading-[1.4] max-w-3xl">
            <AppleTextReveal
              className="text-2xl md:text-4xl font-sans tracking-tight leading-tight"
              text="Je suis une jeune femme ambitieuse, introvertie et déterminée qui croit profondément au pouvoir de la discipline, du savoir et de la persévérance."
              highlightWords={[
                "ambitieuse,",
                "introvertie",
                "déterminée",
                "discipline,",
                "savoir",
                "persévérance.",
              ]}
            />
            <p className="mt-8 text-lg md:text-xl font-sans text-muted leading-relaxed font-light">
              Entre réflexion et action, je construis progressivement la vie que
              j’imagine pour moi-même. J’aime apprendre, évoluer, relever de
              nouveaux défis et transformer mes rêves en objectifs concrets.
            </p>
            <p className="mt-6 text-lg md:text-xl font-sans text-muted leading-relaxed font-light">
              Passionnée par la créativité, le développement personnel et la
              découverte du monde, je cherche constamment à devenir la meilleure
              version de moi-même tout en restant fidèle à mes racines.
              Étudiante en Licence 3 Finance et Comptabilité, j'allie rigueur
              analytique et sensibilité créative.
            </p>
          </div>
        </div>

        {/* 3D Glassmorphism Cards Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 perspective-1000 mt-24"
          style={{ perspective: "1200px" }}
        >
          {portfolio.identity.map((trait) => (
            <div key={trait.id} className="will-change-transform">
              <IdentityCard trait={trait} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
