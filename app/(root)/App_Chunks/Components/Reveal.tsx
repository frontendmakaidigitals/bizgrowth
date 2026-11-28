"use client";
import React, { ReactNode } from "react";
import { motion } from "motion/react";

interface RevealProps {
  className?: string;
  children: ReactNode;
}

interface RevealUpRotateProps extends RevealProps {
  index?: number;
}

/** Fade-up-and-untilt reveal used for icon/title/desc cards (delay staggered by index). */
export const RevealUpRotate = ({
  index = 0,
  className,
  children,
}: RevealUpRotateProps) => {
  return (
    <motion.div
      initial={{ y: 200, rotate: "10deg" }}
      whileInView={{ y: 0, rotate: 0 }}
      transition={{
        duration: 0.8,
        ease: [0.08, 0.82, 0.17, 1],
        delay: index * 0.02,
      }}
      viewport={{ once: true }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/** Plain fade-up reveal (no rotation/delay) used for point-list cards. */
export const RevealUp = ({ className, children }: RevealProps) => {
  return (
    <motion.div
      initial={{ y: 200 }}
      whileInView={{ y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/** Hover-scale card used in the About page's history/legacy section. */
export const HoverScaleCard = ({ className, children }: RevealProps) => {
  return (
    <motion.div
      whileHover={{ scale: 1.03, background: "#c1daa5" }}
      transition={{ type: "spring", duration: 0.6, bounce: 0.5 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
