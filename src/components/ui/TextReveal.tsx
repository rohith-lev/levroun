'use client';

import React from 'react';
import { motion } from 'framer-motion';

const EASE = [0.25, 0.1, 0.25, 1] as const;

interface TextRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  stagger?: number;
  once?: boolean;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';
}

export default function TextReveal({
  children,
  className = '',
  delay = 0,
  stagger = 0.035,
  once = true,
  as: Tag = 'span',
}: TextRevealProps) {
  // If children is not a simple string (e.g. contains JSX elements), animate whole block cleanly
  if (typeof children !== 'string') {
    return (
      <Tag className={`inline-block ${className}`}>
        <motion.span
          className="inline-block"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once, amount: 0.05 }}
          transition={{
            duration: 0.5,
            delay,
            ease: EASE,
          }}
        >
          {children}
        </motion.span>
      </Tag>
    );
  }

  const words = children.split(' ').filter(Boolean);

  return (
    <Tag className={`inline-block ${className}`}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          className="inline-block mr-[0.25em]"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once, amount: 0.05 }}
          transition={{
            duration: 0.45,
            delay: delay + i * stagger,
            ease: EASE,
          }}
        >
          {word}
        </motion.span>
      ))}
    </Tag>
  );
}
