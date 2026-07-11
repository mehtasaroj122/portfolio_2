"use client";

import Image from "next/image";
import { useState } from "react";
import { FallbackVisual } from "./fallback-visual";
import { cx } from "@/lib/utils";

export function AssetImage({
  src,
  alt,
  title,
  priority = false,
  className,
  imageClassName,
  sizes = "(min-width: 1024px) 50vw, 100vw",
}: {
  src: string | null;
  alt: string;
  title: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
  sizes?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return <FallbackVisual title={title} className={className} />;
  }

  return (
    <div className={cx("relative overflow-hidden rounded-xl border border-border bg-surface", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={cx("pointer-events-none object-cover", imageClassName)}
        onError={() => setFailed(true)}
      />
    </div>
  );
}
