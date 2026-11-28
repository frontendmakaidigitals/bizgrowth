"use client";
import React, { useEffect, useRef, useState } from "react";

interface StepItem {
  title: string;
  desc: string;
}

interface StepsTrackerProps {
  items: StepItem[];
}

const StepsTracker = ({ items }: StepsTrackerProps) => {
  const [currentStep, setCurrentStep] = useState(0);
  const stepsRefs = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const stepOffsets = stepsRefs.current.map((ref) => ref.offsetTop);
      for (let i = 0; i < stepOffsets.length; i++) {
        if (scrollPosition >= stepOffsets[i] - 200) {
          setCurrentStep(i);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="mt-10 grid grid-cols-1 gap-5">
      {items.map((item, index) => (
        <div
          key={index}
          ref={(el) => {
            if (el) {
              stepsRefs.current[index] = el;
            }
          }}
          className={`w-full p-5 border rounded-2xl ${
            index <= currentStep ? "bg-[#dcedc8]" : "bg-slate-200"
          }`}
        >
          <p className="text-xl font-SplineSans">Step {index + 1}</p>
          <p className="font-SplineSans font-medium mt-3 text-xl">
            {item.title}
          </p>
          <p className="font-Satoshi text-lg">{item.desc}</p>
        </div>
      ))}
    </div>
  );
};

export default StepsTracker;
