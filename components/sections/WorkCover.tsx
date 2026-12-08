"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Inspector } from "@/components/ui/Inspector";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type WorkCoverProps = {
  src: string;
  alt: string;
  label: string;
};

export function WorkCover({ src, alt, label }: WorkCoverProps) {
  const reduceMotion = useReducedMotion();
  // Observe the unclipped frame: a fully clipped element never reports as
  // intersecting in Chrome, so watching the canvas itself never fires.
  const frameRef = useRef<HTMLDivElement>(null);
  const inView = useInView(frameRef, { once: true, amount: 0.3 });

  return (
    <Inspector ref={frameRef} label={label} className="relative aspect-[3/2] p-[18px]">
      <motion.div
        className="work-canvas relative h-full overflow-hidden border border-line"
        initial={reduceMotion ? false : { clipPath: "inset(0 100% 0 0)" }}
        animate={inView || reduceMotion ? { clipPath: "inset(0 0% 0 0)" } : undefined}
        transition={{ duration: 0.9, ease: [0.16, 0.84, 0.44, 1] }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 1240px) 600px, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          style={{ transitionTimingFunction: "var(--ease-portfolio)" }}
        />
      </motion.div>
    </Inspector>
  );
}
