"use client";
import React, { ReactNode } from "react";
import { motion } from "motion/react";

interface MotionCardProps {
  icon: ReactNode;
  title: string;
  desc: string;
  index: number;
}

const MotionCard = ({ icon, title, desc, index }: MotionCardProps) => {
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
      className="w-full rounded-lg flex flex-col justify-between items-start bg-[#C2DAC2] p-5"
    >
      <div className="">
        <div className="size-12 text-3xl flex justify-center items-center bg-[#A4C9A4] rounded-full">
          {icon}
        </div>
        <p className="font-SplineSans mt-6 text-xl font-semibold">{title}</p>
        <p className="font-Satoshi text-lg mt-1">{desc}</p>
      </div>
    </motion.div>
  );
};

export default MotionCard;
