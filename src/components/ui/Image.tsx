import { useState, ImgHTMLAttributes } from "react";
import { cn } from "@/src/lib/utils";

export interface ImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  lazy?: boolean;
  priority?: boolean;
  objectFit?: "cover" | "contain" | "fill" | "none" | "scale-down";
}

export function Image({
  src,
  alt,
  className,
  lazy = true,
  priority = false,
  objectFit = "cover",
  ...props
}: ImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  // Fallback map for when actual files aren't uploaded yet in /public
  // This ensures the preview looks premium instead of broken image icons.
  // Using high-res unsplash parameters: q=100 and w=2000 for Retina crispness
  const getFallback = (path: string) => {
    const fallbacks: Record<string, string> = {
      "/hero/profile.jpeg":
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=100&w=2000&auto=format&fit=crop",
      "/passions/taekwondo.jpeg":
        "https://images.unsplash.com/photo-1555597673-b21d5c935865?q=100&w=2000&auto=format&fit=crop",
      "/passions/cuisine.jpeg":
        "https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=100&w=2000&auto=format&fit=crop",
      "/passions/voyage.jpeg":
        "https://images.unsplash.com/photo-1436491865332-7a61a309af1c?q=100&w=2000&auto=format&fit=crop",
      "/passions/lecture-ecriture.jpeg":
        "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=100&w=2000&auto=format&fit=crop",
      "/passions/anime.jpeg":
        "https://images.unsplash.com/photo-1578632612301-419b4cf0a850?q=100&w=2000&auto=format&fit=crop",
      "/roots/casamance.jpeg":
        "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=100&w=2000&auto=format&fit=crop",
      "/roots/guinee-bissau.jpeg":
        "https://images.unsplash.com/photo-1534067783941-51c9c23ecefd?q=100&w=2000&auto=format&fit=crop",
    };

    // Default abstract aesthetic fallback for gallery or unknown paths
    return (
      fallbacks[path] ||
      "https://images.unsplash.com/photo-1616628188550-808682f3fd4b?q=100&w=2000&auto=format&fit=crop"
    );
  };

  const currentSrc = hasError ? getFallback(src) : src;

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-secondary border border-border/10",
        !isLoaded && "animate-pulse",
        className,
      )}
    >
      <img
        src={currentSrc}
        alt={alt}
        loading={priority ? "eager" : lazy ? "lazy" : "eager"}
        fetchPriority={priority ? "high" : "auto"}
        decoding={priority ? "sync" : "async"}
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        style={{
          aspectRatio:
            props.width && props.height
              ? `${props.width}/${props.height}`
              : undefined,
          // Subtle color grade for extra premium feel
          filter: isLoaded ? "contrast(1.02) saturate(1.05)" : "none",
        }}
        className={cn(
          "w-full h-full transition-all duration-[1s] ease-[cubic-bezier(0.16,1,0.3,1)]",
          objectFit === "cover" && "object-cover",
          objectFit === "contain" && "object-contain",
          // Scale down smoothly as it fades in
          isLoaded
            ? "opacity-100 scale-100 blur-0"
            : "opacity-0 scale-[1.03] blur-md",
        )}
        {...props}
      />
    </div>
  );
}
