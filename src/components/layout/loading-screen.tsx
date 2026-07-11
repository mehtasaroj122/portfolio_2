"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

export function LoadingScreen() {
  const [visible, setVisible] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (window.sessionStorage.getItem("portfolio-loader-shown")) {
      return;
    }

    window.sessionStorage.setItem("portfolio-loader-shown", "true");
    const showTimer = window.setTimeout(() => setVisible(true), 0);
    const hideTimer = window.setTimeout(() => setVisible(false), reduceMotion ? 120 : 560);

    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, [reduceMotion]);

  if (!visible) {
    return null;
  }

  return (
    <motion.div
      className="fixed inset-0 z-[60] grid place-items-center bg-background"
      initial={false}
      exit={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="w-64">
        <div className="flex items-center justify-between">
          <span className="text-lg font-semibold text-primary">Saroj Mehta</span>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent">Portfolio</span>
        </div>
        <div className="mt-5 h-px overflow-hidden bg-border">
          <motion.div
            className="h-full bg-accent"
            initial={{ x: "-100%" }}
            animate={{ x: reduceMotion ? "0%" : "100%" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
        <p className="mt-4 text-sm text-secondary">Preparing interface</p>
      </div>
    </motion.div>
  );
}
