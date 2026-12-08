"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type AlertModalProps = {
  open: boolean;
  variant?: "success" | "error";
  title: string;
  message: string;
  confirmLabel?: string;
  onClose: () => void;
};

const ease = [0.16, 0.84, 0.44, 1] as const;
const noopSubscribe = () => () => {};

/** SweetAlert-style dialog: animated icon, title, message and one confirm button. */
export function AlertModal({
  open,
  variant = "success",
  title,
  message,
  confirmLabel = "Okay",
  onClose,
}: AlertModalProps) {
  const reduceMotion = useReducedMotion();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const isSuccess = variant === "success";
  const color = isSuccess ? "#7fd18f" : "var(--accent)";
  // Portals need document.body, so render only after mount (avoids SSR mismatch).
  const mounted = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    const focusTimer = window.setTimeout(() => buttonRef.current?.focus(), 50);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(focusTimer);
    };
  }, [open, onClose]);

  if (!mounted) return null;

  const draw = (delay: number) =>
    reduceMotion
      ? { initial: false as const }
      : {
          initial: { pathLength: 0 },
          animate: { pathLength: 1 },
          transition: { duration: 0.5, delay, ease },
        };

  const rise = (delay: number) =>
    reduceMotion
      ? { initial: false as const }
      : {
          initial: { opacity: 0, y: 10 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease },
        };

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[300] flex items-center justify-center p-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div
            className="absolute inset-0 bg-[rgba(8,9,12,0.72)] backdrop-blur-[6px]"
            onClick={onClose}
            aria-hidden
          />

          <motion.div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="alert-title"
            aria-describedby="alert-message"
            className="inspector relative w-full max-w-[420px] bg-surface px-8 pt-10 pb-8 text-center shadow-[0_30px_80px_rgba(0,0,0,0.5)]"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.85, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 12 }}
            transition={
              reduceMotion ? { duration: 0.2 } : { type: "spring", stiffness: 320, damping: 24 }
            }
          >
            <span className="inspector-corners" aria-hidden />

            <motion.div
              className="mx-auto mb-6 h-[84px] w-[84px]"
              initial={reduceMotion ? false : { scale: 0.6 }}
              animate={{ scale: [0.6, 1.08, 1] }}
              transition={{ duration: 0.6, delay: 0.1, ease }}
            >
              <svg viewBox="0 0 84 84" fill="none" aria-hidden className="h-full w-full">
                <circle cx="42" cy="42" r="40" fill={color} fillOpacity="0.08" />
                <motion.circle
                  cx="42"
                  cy="42"
                  r="38"
                  stroke={color}
                  strokeWidth="2"
                  strokeLinecap="round"
                  style={{ rotate: -90, transformOrigin: "50% 50%" }}
                  {...draw(0.15)}
                />
                {isSuccess ? (
                  <motion.path
                    d="M27 43.5l10 10 20-21"
                    stroke={color}
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    {...draw(0.55)}
                  />
                ) : (
                  <>
                    <motion.path
                      d="M31 31l22 22"
                      stroke={color}
                      strokeWidth="3"
                      strokeLinecap="round"
                      {...draw(0.55)}
                    />
                    <motion.path
                      d="M53 31L31 53"
                      stroke={color}
                      strokeWidth="3"
                      strokeLinecap="round"
                      {...draw(0.75)}
                    />
                  </>
                )}
              </svg>
            </motion.div>

            <motion.h2
              id="alert-title"
              className="mb-3 font-display text-[28px] leading-[1.2] font-normal text-ink"
              {...rise(0.35)}
            >
              {title}
            </motion.h2>
            <motion.p
              id="alert-message"
              className="mx-auto mb-8 max-w-[320px] text-[15px] leading-[1.5] text-ink-dim"
              {...rise(0.45)}
            >
              {message}
            </motion.p>
            <motion.div {...rise(0.55)}>
              <button
                ref={buttonRef}
                type="button"
                onClick={onClose}
                className="w-full cursor-pointer border border-accent bg-accent px-6 py-3 font-mono text-[12px] tracking-[0.08em] text-bg uppercase transition-[background,color] duration-[250ms] hover:bg-transparent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                {confirmLabel}
              </button>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
