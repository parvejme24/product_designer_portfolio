"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type CountUpProps = {
  /** A display value such as "27", "60%", "4.2min" or "3x". */
  value: string;
  duration?: number;
  delay?: number;
  className?: string;
};

const ease = [0.16, 0.84, 0.44, 1] as const;

function parse(value: string) {
  const match = value.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const [, prefix, num, suffix] = match;
  const decimals = num.includes(".") ? num.split(".")[1].length : 0;
  return { prefix, target: Number(num), suffix, decimals };
}

/** Counts a number up from 0 the first time it scrolls into view. */
export function CountUp({ value, duration = 1.6, delay = 0, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduceMotion = useReducedMotion();
  const parsed = parse(value);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!parsed || !inView || reduceMotion) return;
    const controls = animate(0, parsed.target, {
      duration,
      delay,
      ease,
      onUpdate: setCurrent,
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduceMotion, value, duration, delay]);

  if (!parsed) return <span className={className}>{value}</span>;

  return (
    <span ref={ref} className={`tabular-nums ${className ?? ""}`} aria-label={value}>
      <span aria-hidden>
        {parsed.prefix}
        {(reduceMotion ? parsed.target : current).toFixed(parsed.decimals)}
        {parsed.suffix}
      </span>
    </span>
  );
}
