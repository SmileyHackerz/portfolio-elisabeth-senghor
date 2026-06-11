import { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Lightbox } from "@/src/components/gallery/Lightbox";
import { Image } from "@/src/components/ui/Image";
import { cn } from "@/src/lib/utils";
import { GalleryItem as GalleryItemType } from "@/src/types";

// Detect all photos in public/gallery dynamically.
const globbedImages = import.meta.glob(
  "/public/gallery/*.{jpg,jpeg,png,webp}",
  { eager: true, query: "?url", import: "default" },
);
const IMAGES_PATHS = Object.values(globbedImages) as string[];

// Fallback if public/gallery is empty or gitignored initially
const FALLBACK_IMAGES = [
  "/gallery/gallery-1.jpeg",
  "/gallery/gallery-2.jpeg",
  "/gallery/gallery-3.jpeg",
  "/gallery/gallery-4.jpeg",
  "/gallery/gallery-5.jpeg",
];

const finalImages = IMAGES_PATHS.length > 0 ? IMAGES_PATHS : FALLBACK_IMAGES;

interface PhotoGalleryProps {
  className?: string;
}

export function PhotoGallery({ className }: PhotoGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // We convert bare image paths to objects expected by the Lightbox
  const galleryItems: GalleryItemType[] = finalImages.map((src, idx) => ({
    id: `gallery-item-${idx}`,
    src,
    alt: `Djiindji Elisabeth Ndew Senghor Gallery Photo ${idx + 1}`,
    title: `Souvenir ${idx + 1}`,
    category: ["All"],
    aspectRatio:
      idx % 3 === 0 ? "tall" : idx % 2 === 0 ? "portrait" : "landscape", // Simulated aspect ratios
  }));

  // Parallax setup for general gallery container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <div ref={containerRef} className={cn("relative w-full", className)}>
      <motion.div
        style={{ y }}
        className="columns-1 sm:columns-2 md:columns-3 gap-6 md:gap-8 space-y-6 md:space-y-8"
      >
        {galleryItems.map((item, index) => (
          <GalleryItem
            key={item.id}
            item={item}
            index={index}
            onClick={() => setLightboxIndex(index)}
          />
        ))}
      </motion.div>

      {/* Lightbox Component */}
      <Lightbox
        images={galleryItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </div>
  );
}

function GalleryItem({
  item,
  index,
  onClick,
}: {
  item: GalleryItemType;
  index: number;
  onClick: () => void;
}) {
  const [loaded, setLoaded] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 95%", "end 5%"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [30, -30]);

  return (
    <motion.div
      ref={ref}
      style={{ y }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 1.2,
        delay: (index % 3) * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      onClick={onClick}
      className={cn(
        "relative break-inside-avoid rounded-[2vw] overflow-hidden group cursor-zoom-in",
        "shadow-premium-md hover:shadow-[0_20px_40px_rgba(0,0,0,0.15)] transition-all duration-700 ease-out",
        "bg-white/5 border border-white/20",
      )}
    >
      <div
        className={cn(
          "relative w-full overflow-hidden",
          item.aspectRatio === "tall"
            ? "aspect-[3/4]"
            : item.aspectRatio === "portrait"
              ? "aspect-[4/5]"
              : "aspect-[4/3]",
        )}
      >
        <Image
          src={item.src}
          alt={item.alt}
          lazy={true}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
        />

        {/* Subtle glassmorphism overlay on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-t from-dark/70 via-dark/10 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8 translate-y-8 group-hover:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]">
            <p className="font-serif text-white/90 text-2xl tracking-wide drop-shadow-lg">
              {item.title}
            </p>
            <div className="w-8 h-[1px] bg-primary/80 mt-4 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700 delay-100 ease-out" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
