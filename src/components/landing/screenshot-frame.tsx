import Image from "next/image";
import { cn } from "@/lib/utils";

interface ScreenshotFrameProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Show a browser chrome bar with three dots and a URL. */
  chrome?: boolean;
  url?: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
  sizes?: string;
}

export function ScreenshotFrame({
  src,
  alt,
  width,
  height,
  chrome = false,
  url,
  priority = false,
  className,
  imageClassName,
  sizes,
}: ScreenshotFrameProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-border bg-card shadow-[0_1px_0_rgba(255,255,255,0.6)_inset,0_20px_48px_-20px_rgba(11,18,32,0.28)]",
        className
      )}
    >
      {chrome && (
        <div className="flex items-center gap-1.5 border-b border-border bg-muted/40 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-destructive/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-tint-amber/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-accent/60" />
          {url && (
            <span className="ml-3 truncate text-xs text-muted-foreground">{url}</span>
          )}
        </div>
      )}
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        sizes={sizes}
        className={cn("h-auto w-full", imageClassName)}
      />
    </div>
  );
}
