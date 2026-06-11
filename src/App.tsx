import { useState } from "react";
import { useSmoothScroll } from "@/src/hooks/useSmoothScroll";
import { Hero } from "@/src/components/sections/Hero";
import { About } from "@/src/components/sections/About";
import { Passions } from "@/src/components/sections/Passions";
import { Roots } from "@/src/components/sections/Roots";
import { Gallery } from "@/src/components/sections/Gallery";
import { SocialHub } from "@/src/components/sections/SocialHub";
import { Navbar, Footer } from "@/src/components/layout";
import { Loader, CustomCursor, FloatingSocials } from "@/src/components/animations";

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  useSmoothScroll();

  return (
    <>
      <CustomCursor />
      
      {!isLoaded && <Loader onComplete={() => setIsLoaded(true)} />}

      <div className={`min-h-screen bg-background relative selection:bg-primary/40 selection:text-dark transition-opacity duration-1000 ${isLoaded ? "opacity-100" : "opacity-0 h-screen overflow-hidden"}`}>
        <Navbar />
        <main>
          <div id="home">
            <Hero />
          </div>
          <div id="about">
            <About />
          </div>
          <div id="passions">
            <Passions />
          </div>
          <div id="roots">
            <Roots />
          </div>
          <div id="gallery">
            <Gallery />
          </div>
          <div id="social">
            <SocialHub />
          </div>
        </main>
        <Footer />
        <FloatingSocials />
      </div>
    </>
  );
}
