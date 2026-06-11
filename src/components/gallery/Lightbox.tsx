import { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { GalleryItem } from "@/src/types";
import { Image } from "@/src/components/ui/Image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface LightboxProps {
  images: GalleryItem[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

export function Lightbox({
  images,
  currentIndex,
  onClose,
  onNavigate,
}: LightboxProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (currentIndex === null) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft")
        onNavigate((currentIndex - 1 + images.length) % images.length);
      if (e.key === "ArrowRight")
        onNavigate((currentIndex + 1) % images.length);
    };

    if (currentIndex !== null) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [currentIndex, images.length, onClose, onNavigate]);

  if (currentIndex === null) return null;

  const currentImage = images[currentIndex];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#111]/95 backdrop-blur-xl"
        onClick={onClose}
      >
        <button
          className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-50 backdrop-blur-md"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
        >
          <X className="w-6 h-6" />
        </button>

        <button
          className="absolute left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-50 backdrop-blur-md"
          onClick={(e) => {
            e.stopPropagation();
            onNavigate((currentIndex - 1 + images.length) % images.length);
          }}
        >
          <ChevronLeft className="w-8 h-8" />
        </button>

        <button
          className="absolute right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-50 backdrop-blur-md"
          onClick={(e) => {
            e.stopPropagation();
            onNavigate((currentIndex + 1) % images.length);
          }}
        >
          <ChevronRight className="w-8 h-8" />
        </button>

        <div
          className="relative w-full max-w-5xl h-[80vh] flex items-center justify-center pointer-events-none px-16"
          onClick={(e) => e.stopPropagation()}
        >
          <motion.div
            key={currentImage.id}
            initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full h-full flex flex-col items-center justify-center pointer-events-auto"
          >
            <div className="relative w-full max-h-[75vh] h-[75vh] rounded-lg overflow-hidden shadow-2xl flex items-center justify-center bg-transparent">
              <Image
                src={currentImage.src}
                alt={currentImage.alt}
                objectFit="contain"
                className="w-full h-full bg-transparent border-none rounded-lg"
              />
            </div>
            {currentImage.title && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-6 text-center"
              >
                <h3 className="text-white font-serif text-2xl tracking-wide">
                  {currentImage.title}
                </h3>
                <div className="flex gap-2 justify-center mt-3">
                  {currentImage.category.map((cat, i) => (
                    <span
                      key={i}
                      className="text-xs uppercase tracking-widest text-[#fadadd] border border-[#fadadd]/30 px-3 py-1 rounded-full bg-white/5 backdrop-blur-sm"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
