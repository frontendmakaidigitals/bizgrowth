"use client";
import React, { useEffect, useRef, useState } from "react";

interface VisaProStepItem {
  step: string;
  description: string;
  details?: string[];
}

interface VisaProStepsTrackerProps {
  items: VisaProStepItem[];
}

/** Scroll-tracked "Step N" list used by the PRO & Visa Services sub-page. */
export const VisaProStepsTracker = ({ items }: VisaProStepsTrackerProps) => {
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
          <p className="font-SplineSans font-medium text-xl mt-5">
            {item.step}
          </p>
          <p className="font-Satoshi text-lg">{item.description}</p>
          {item.details && (
            <div>
              {item.details.map((detail, index) => (
                <div
                  key={index}
                  className="flex mt-2 font-Satoshi font-medium items-start gap-2"
                >
                  <div>
                    <div className="size-2 bg-lime-700 rounded-full mt-2" />
                  </div>
                  <div>{detail}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

interface TitledStepItem {
  title: string;
  description: string;
}

interface AttestationStepsTrackerProps {
  items: TitledStepItem[];
}

/** Scroll-tracked "Step N" list used by the Attestation & Legalisation sub-page. */
export const AttestationStepsTracker = ({
  items,
}: AttestationStepsTrackerProps) => {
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
          <p className="font-Satoshi text-lg mt-1">{item.description}</p>
        </div>
      ))}
    </div>
  );
};

interface SteppedStepItem {
  step: string;
  description: string;
}

interface ProductRegistrationStepsTrackerProps {
  items: SteppedStepItem[];
}

/** Scroll-tracked "Step N" list used by the Product Registration sub-page. */
export const ProductRegistrationStepsTracker = ({
  items,
}: ProductRegistrationStepsTrackerProps) => {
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
            {item.step}
          </p>
          <p className="font-Satoshi text-lg mt-1">{item.description}</p>
        </div>
      ))}
    </div>
  );
};
