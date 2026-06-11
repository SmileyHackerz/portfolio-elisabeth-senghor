import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "motion/react";
import { IMAGES } from "@/src/data/images";
import { Image } from "@/src/components/ui/Image";
import { MapPin } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function Roots() {
  const sectionRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=4000",
          scrub: 1.2,
          pin: true,
          anticipatePin: 1,
        }
      });

      // --- Initial states
      gsap.set(".text-1", { opacity: 0, y: 50 });
      gsap.set(".text-2", { opacity: 0, y: 50 });
      gsap.set(".text-3", { opacity: 0, y: 50 });
      gsap.set(".img-casamance", { y: "120%", rotation: -8, scale: 1.2 });
      gsap.set(".img-guinee", { y: "120%", rotation: 8, scale: 1.2 });

      // --- Scene 1: Title fades slightly, Text 1 appears, Casamance image slides in
      tl.to(".title-main", { y: -150, opacity: 0.1, scale: 0.95, duration: 2 }, 0);
      tl.to(".img-casamance", { y: "-5%", rotation: -3, scale: 1, duration: 2.5, ease: "power2.out" }, 0.5);
      tl.to(".text-1", { opacity: 1, y: 0, duration: 1.5 }, 1);

      // --- Scene 2: Text 1 out, Text 2 in, Casamance moves back, Guinee slides in
      tl.to(".text-1", { opacity: 0, y: -50, duration: 1.5 }, 4);
      tl.to(".img-casamance", { x: "-25vw", scale: 0.85, filter: "brightness(0.3)", duration: 2.5, ease: "power2.inOut" }, 4);
      tl.to(".img-guinee", { y: "0%", rotation: 3, scale: 1, duration: 2.5, ease: "power2.out" }, 4.5);
      tl.to(".text-2", { opacity: 1, y: 0, duration: 1.5 }, 5.5);

      // --- Scene 3: Text 2 out, Text 3 in, Both images frame the text
      tl.to(".text-2", { opacity: 0, y: -50, duration: 1.5 }, 8);
      tl.to(".img-guinee", { x: "25vw", scale: 0.85, filter: "brightness(0.3)", duration: 2.5, ease: "power2.inOut" }, 8);
      tl.to(".img-casamance", { x: "-30vw", rotation: -6, duration: 2.5, ease: "power2.inOut" }, 8);
      tl.to(".img-guinee", { x: "30vw", rotation: 6, duration: 2.5, ease: "power2.inOut" }, 8);
      tl.to(".text-3", { opacity: 1, y: 0, duration: 1.5 }, 9.5);
      
      // --- Final hold
      tl.to({}, { duration: 2 });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Particles generator
  const particles = Array.from({ length: 40 });

  return (
    <section ref={sectionRef} className="relative h-screen w-full bg-[#1c1412] text-[#f5eedc] overflow-hidden">
      {/* Background Motifs */}
      <div className="absolute inset-0 z-0">
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
          <pattern id="african-pattern" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
            {/* Diamond shape */}
            <path d="M40 0 L80 40 L40 80 L0 40 Z" fill="none" stroke="#e6c27a" strokeWidth="1"/>
            <path d="M40 10 L70 40 L40 70 L10 40 Z" fill="none" stroke="#fadadd" strokeWidth="0.5"/>
            {/* Dots */}
            <circle cx="40" cy="40" r="3" fill="#e6c27a" />
            <circle cx="40" cy="0" r="2" fill="#fadadd" />
            <circle cx="0" cy="40" r="2" fill="#fadadd" />
          </pattern>
          <rect x="0" y="0" width="100%" height="100%" fill="url(#african-pattern)" />
        </svg>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {particles.map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 4 + 1 + "px",
              height: Math.random() * 4 + 1 + "px",
              background: Math.random() > 0.4 ? "#fadadd" : "#e6c27a", // Rose or Gold doux
              top: Math.random() * 100 + "%",
              left: Math.random() * 100 + "%",
              opacity: Math.random() * 0.4 + 0.1,
              filter: "blur(1px)",
            }}
            animate={{
              y: [0, -120, 0],
              x: [0, Math.random() * 60 - 30, 0],
              opacity: [0.1, 0.5, 0.1],
            }}
            transition={{
              duration: Math.random() * 10 + 15,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 10,
            }}
          />
        ))}
      </div>

      {/* Main Container */}
      <div className="relative w-full h-full flex items-center justify-center z-10 container-premium">
        
        {/* Background Parallax Title */}
        <div className="title-main absolute text-center z-10 pointer-events-none w-full flex flex-col items-center justify-center">
          <h2 className="text-[14vw] md:text-[10vw] leading-[0.8] font-serif text-[#e6c27a]/20 mb-2 whitespace-nowrap opacity-80 tracking-tighter mix-blend-screen">
            Mes racines
          </h2>
          <h2 className="text-[12vw] md:text-[9vw] leading-[0.8] font-serif text-[#fadadd]/20 whitespace-nowrap opacity-80 tracking-tighter mix-blend-screen md:ml-32">
            ma force
          </h2>
        </div>

        {/* Images Layer */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20 overflow-hidden">
          
          {/* Casamance Image */}
          <div className="img-casamance absolute w-[85vw] md:w-[40vw] h-[55vh] md:h-[70vh] rounded-2xl md:rounded-3xl overflow-hidden border border-[#e6c27a]/20 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)]">
            <Image 
              src={IMAGES.roots.casamance} 
              alt="Casamance, Sénégal" 
              className="w-full h-full object-cover"
              objectFit="cover"
            />
            <div className="absolute top-6 left-6 flex items-center gap-2 bg-[#1c1412]/50 backdrop-blur-md px-4 py-2 rounded-full border border-[#f5eedc]/20">
              <MapPin className="w-4 h-4 text-[#e6c27a]" />
              <span className="text-xs font-sans uppercase tracking-[0.2em] text-[#f5eedc]">Casamance</span>
            </div>
            {/* Color Overlay for blending */}
            <div className="absolute inset-0 bg-[#3b2b24]/20 mix-blend-multiply" />
          </div>

          {/* Guinée-Bissau Image */}
          <div className="img-guinee absolute w-[85vw] md:w-[40vw] h-[55vh] md:h-[70vh] rounded-2xl md:rounded-3xl overflow-hidden border border-[#fadadd]/20 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)]">
            <Image 
              src={IMAGES.roots.guineeBissau} 
              alt="Guinée-Bissau" 
              className="w-full h-full object-cover"
              objectFit="cover"
            />
            <div className="absolute top-6 right-6 flex items-center gap-2 bg-[#1c1412]/50 backdrop-blur-md px-4 py-2 rounded-full border border-[#f5eedc]/20 flex-row-reverse">
              <MapPin className="w-4 h-4 text-[#fadadd]" />
              <span className="text-xs font-sans uppercase tracking-[0.2em] text-[#f5eedc]">Guinée-Bissau</span>
            </div>
            {/* Color Overlay for blending */}
            <div className="absolute inset-0 bg-[#3b2b24]/20 mix-blend-multiply" />
          </div>

        </div>

        {/* Text Storytelling Layer */}
        <div className="relative z-30 w-full max-w-4xl mx-auto text-center px-6 pointer-events-none">
          
          <div className="text-1 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full">
            <h3 className="text-2xl md:text-4xl lg:text-5xl font-serif leading-tight text-white drop-shadow-2xl">
              La <span className="text-[#e6c27a] italic pr-1">Casamance</span> et la <span className="text-[#fadadd] italic pl-1">Guinée-Bissau</span> <br className="hidden md:block"/> occupent une place particulière dans mon identité.
            </h3>
          </div>

          <div className="text-2 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full">
             <h3 className="text-xl md:text-3xl lg:text-4xl font-serif leading-tight text-white drop-shadow-2xl max-w-2xl mx-auto">
              Elles représentent mes <span className="text-[#e6c27a] font-medium">origines</span>, ma <span className="text-[#fadadd] font-medium">culture</span>, <br className="hidden md:block"/> mes <span className="text-[#e6c27a] font-medium">valeurs</span> et mon ouverture sur le monde.
            </h3>
          </div>

          <div className="text-3 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full">
            <h3 className="text-2xl md:text-4xl lg:text-5xl font-serif leading-tight text-white drop-shadow-[0_4px_30px_rgba(0,0,0,0.8)]">
              Cette <span className="text-[#e6c27a]">richesse culturelle</span> influence <br className="hidden md:block"/> ma manière de penser, de créer <br className="hidden lg:block"/> et de <span className="text-[#fadadd]">voir l'avenir</span>.
            </h3>
          </div>

        </div>

      </div>
    </section>
  );
}
