import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Badge } from "@/src/components/ui/Badge";
import { ImageIcon } from "lucide-react";
import { PhotoGallery } from "@/src/components/gallery/PhotoGallery";

gsap.registerPlugin(ScrollTrigger);

export function Gallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1, 
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%"
          }
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="gallery" ref={sectionRef} className="relative bg-secondary/30 py-32 md:py-48 min-h-screen">
      <div className="container-premium relative z-10">
        
        {/* Header */}
        <div ref={headerRef} className="flex flex-col items-center mb-24">
          <Badge className="bg-white/80 shadow-sm border-white/60 mb-6">
            <ImageIcon className="w-3 h-3 mr-2 text-dark/70" />
            Galerie Immersive
          </Badge>
          
          <h2 className="text-[12vw] md:text-display-lg font-serif text-dark tracking-tight mb-8 text-center leading-[0.9]">
            Fragments de <span className="text-primary italic">vie</span>
          </h2>
          
          <p className="text-body-md text-muted max-w-2xl text-center">
            Un voyage visuel à travers mes expériences, mes souvenirs et mon monde. Une narration photographique sans frontières ni catégories.
          </p>
        </div>

        {/* Dynamic Photo Gallery Component */}
        <PhotoGallery />

      </div>
    </section>
  );
}

