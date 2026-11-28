"use client";
import React, { ReactNode } from "react";
import { motion } from "motion/react";

interface HoverCardProps {
  className?: string;
  children: ReactNode;
}

/** Spring hover-scale card used in the Will Formation Muslim/Non-Muslim comparison. */
const HoverCard = ({ className, children }: HoverCardProps) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.8, type: "spring" }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default HoverCard;
