"use client";

import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLightbox } from "@/components/landing/lightbox";

interface ScreenshotFrameProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Show a browser chrome bar with three dots and a URL. */
  chrome?: boolean;
  url?: string;
  priority?: boolean;
  /** Allow click to open a full-size preview. Defaults to true. */
  expandable?: boolean;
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
  expandable = true,
  className,
  imageClassName,
  sizes,
}: ScreenshotFrameProps) {
  const lightbox = useLightbox();
  const canExpand = expandable && Boolean(lightbox);

  const frame = (
    <>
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
      <div className="relative">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          sizes={sizes}
          className={cn("h-auto w-full", imageClassName)}
        />
        {canExpand && (
          <span className="pointer-events-none absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-lg bg-ink/60 text-white opacity-0 backdrop-blur-sm transition-opacity duration-150 group-hover/frame:opacity-100 group-focus-visible/frame:opacity-100">
            <Maximize2 className="h-4 w-4" />
          </span>
        )}
      </div>
    </>
  );

  const frameClass = cn(
    "block w-full overflow-hidden rounded-xl border border-border bg-card text-left shadow-[0_1px_0_rgba(255,255,255,0.6)_inset,0_20px_48px_-20px_rgba(11,18,32,0.28)]",
    className
  );

  if (canExpand) {
    return (
      <button
        type="button"
        onClick={() => lightbox?.open({ src, alt, width, height })}
        aria-label={`Expand image: ${alt}`}
        className={cn(
          frameClass,
          "group/frame cursor-zoom-in transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        )}
      >
        {frame}
      </button>
    );
  }

  return <div className={frameClass}>{frame}</div>;
}
