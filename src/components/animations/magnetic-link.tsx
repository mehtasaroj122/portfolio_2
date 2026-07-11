"use client";

import Link from "next/link";
import { ArrowRight, Download, Mail } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { useRef } from "react";
import type { PointerEvent } from "react";
import { cx } from "@/lib/utils";

const icons = {
  arrow: ArrowRight,
  download: Download,
  mail: Mail,
};

export function MagneticLink({
  href,
  children,
  icon,
  variant = "secondary",
  download = false,
}: {
  href: string;
  children: React.ReactNode;
  icon: keyof typeof icons;
  variant?: "primary" | "secondary";
  download?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLAnchorElement | null>(null);
  const Icon = icons[icon];

  function handlePointerMove(event: PointerEvent<HTMLAnchorElement>) {
    if (reduceMotion || event.pointerType !== "mouse" || !ref.current) {
      return;
    }

    const rect = ref.current.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) * 0.12;
    const y = (event.clientY - rect.top - rect.height / 2) * 0.18;
    ref.current.style.transform = `translate(${x}px, ${y}px)`;
  }

  function handlePointerLeave() {
    if (!ref.current) {
      return;
    }
    ref.current.style.transform = "";
  }

  return (
    <Link
      ref={ref}
      href={href}
      download={download}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cx(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent",
        variant === "primary"
          ? "border-accent bg-accent text-white shadow-accent"
          : "border-border bg-surface text-primary hover:border-accent/60",
      )}
    >
      <Icon aria-hidden="true" size={17} />
      <span>{children}</span>
    </Link>
  );
}
