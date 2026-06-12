import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDownRight, Sparkles, Download } from "lucide-react";
import { IMAGES } from "@/src/data/images";
import { Image } from "@/src/components/ui/Image";
import { Badge } from "@/src/components/ui/Badge";
import { Button } from "@/src/components/ui/Button";
import { MagneticButton } from "@/src/components/animations";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const subtitleText =
    "Étudiante en DUT2 GESTION\nà l'Ecole Supérieure Polytechnique de DAKAR (ESP) ";

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background"
    >
      {/* Dynamic Background / Pink Halo */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div
          className="absolute top-[10%] left-[5%] w-[50vw] h-[50vw] rounded-full bg-primary/30 blur-[120px] mix-blend-multiply opacity-60 animate-pulse"
          style={{ animationDuration: "8s" }}
        />
        <div
          className="absolute bottom-[10%] right-[5%] w-[40vw] h-[40vw] rounded-full bg-accent/20 blur-[100px] mix-blend-multiply opacity-50 animate-pulse"
          style={{ animationDuration: "12s" }}
        />
      </div>

      <div className="container-premium relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center pt-24 pb-12 min-h-screen">
        {/* Left: Image (Col 1-5) */}
        <motion.div
          className="lg:col-span-5 relative w-full aspect-[4/5] lg:aspect-[3/4] max-w-md mx-auto lg:mx-0"
          initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          style={{ y }}
        >
          {/* Glassmorphism subtle frame behind */}
          <div className="absolute -inset-4 bg-white/40 backdrop-blur-2xl rounded-3xl border border-white/60 shadow-glass transform -rotate-3 transition-transform duration-700 hover:rotate-0" />

          <motion.div
            className="w-full h-full relative rounded-2xl overflow-hidden border border-white shadow-premium-xl z-10"
            animate={{
              y: [0, -15, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 7,
              ease: "easeInOut",
            }}
          >
            <Image
              src={IMAGES.hero.profile}
              alt="Djiindji Elisabeth Ndew Senghor"
              className="w-full h-full object-cover"
              priority
            />
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-dark/30 to-transparent mix-blend-overlay" />
          </motion.div>
        </motion.div>

        {/* Right: Text (Col 7-12) */}
        <motion.div
          className="lg:col-start-7 lg:col-span-6 flex flex-col items-start z-20"
          style={{ opacity }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Badge className="mb-6 bg-white/60 backdrop-blur-md shadow-sm border-white/40">
              <Sparkles className="w-3 h-3 mr-2 text-dark/70" />
              Portfolio 2026
            </Badge>
          </motion.div>

          <motion.h1
            className="text-display-md lg:text-display-lg font-serif mb-6 leading-[1.05] tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            DJIINDJI <br />
            ELISABETH <br />
            NDEW SENGHOR
          </motion.h1>

          <motion.div
            className="text-body-lg lg:text-xl text-muted font-sans max-w-lg mb-10 whitespace-pre-line"
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.02,
                  delayChildren: 0.8,
                },
              },
            }}
          >
            {subtitleText.split("").map((char, i) => (
              <motion.span
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  visible: { opacity: 1, y: 0 },
                }}
              >
                {char}
              </motion.span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            className="flex flex-wrap items-center gap-6"
          >
            <MagneticButton>
              <Button
                variant="primary"
                className="group shadow-premium-md relative overflow-hidden backdrop-blur-md"
              >
                <span className="relative z-10 flex items-center">
                  Découvrir mon univers
                  <ArrowDownRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:rotate-[-45deg]" />
                </span>
              </Button>
            </MagneticButton>

            <MagneticButton>
              <a
                href="/cv.pdf"
                download
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full font-sans font-medium text-sm tracking-wide bg-white/30 text-dark border border-white/50 shadow-sm hover:shadow-[0_0_20px_rgba(250,218,221,0.8)] hover:bg-white/50 hover:border-primary/50 transition-all duration-500 backdrop-blur-md group"
              >
                <span className="relative z-10 flex items-center group-hover:text-primary transition-colors">
                  Télécharger mon CV
                  <Download className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:-translate-y-0.5" />
                </span>
              </a>
            </MagneticButton>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <span className="text-[10px] uppercase tracking-[0.2em] text-muted font-medium">
          Scroll
        </span>
        <div className="w-[1px] h-12 md:h-16 bg-border relative overflow-hidden">
          <motion.div
            className="w-full h-1/2 bg-dark absolute top-0"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
