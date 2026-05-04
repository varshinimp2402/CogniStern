import Image from "next/image";

import { cn } from "@/lib/utils";

type DeckImageProps = {
  src: string;
  alt: string;
  className?: string;
  /** Outer wrapper; inner box uses aspect ratio + contain for mixed infographic sizes */
  frameClassName?: string;
  /** Light slides (white background PDF exports) */
  variant?: "dark" | "light";
  /** Override default framing */
  aspect?: "deck" | "video" | "square" | "wide";
  priority?: boolean;
  sizes?: string;
};

const aspectClass = {
  deck: "aspect-[16/10]",
  video: "aspect-video",
  square: "aspect-square max-h-[min(560px,70vh)]",
  wide: "aspect-[21/9]",
} as const;

export function DeckImage({
  src,
  alt,
  className,
  frameClassName,
  variant = "dark",
  aspect = "deck",
  priority,
  sizes,
}: DeckImageProps) {
  return (
    <div className={cn("rounded-2xl ring-1 ring-white/10 shadow-[0_25px_80px_-20px_rgba(0,0,0,0.65)]", frameClassName)}>
      <div
        className={cn(
          "relative w-full overflow-hidden rounded-2xl",
          variant === "light" ? "bg-white" : "bg-slate-950/40",
          aspectClass[aspect],
          className,
        )}
      >
        <Image
          src={src}
          alt={alt}
          fill
          className="object-contain object-center"
          sizes={sizes ?? "(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1200px"}
          priority={priority}
        />
      </div>
    </div>
  );
}
