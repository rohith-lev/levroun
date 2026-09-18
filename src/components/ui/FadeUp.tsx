"use client";

import { cn } from "@/lib/utils";
import React from "react";
import { motion } from "framer-motion";

interface FadeUpProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  duration?: number;
  once?: boolean;
}

const directionMap = {
  up:    { y: 24, x: 0 },
  down:  { y: -24, x: 0 },
  left:  { x: 30, y: 0 },
  right: { x: -30, y: 0 },
};

const EASE = [0.25, 0.1, 0.25, 1] as const;

export function FadeUp({
  children,
  className,
  delay = 0,
  direction = 'up',
  duration = 0.5,
  once = true,
}: FadeUpProps) {
  const { x, y } = directionMap[direction];

  return (
    <motion.div
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount: 0.05 }}
      transition={{
        duration,
        delay,
        ease: EASE,
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
