"use client";
import { useEffect } from "react";
import { useSearchParams } from "next/navigation";

const ScrollToTarget = () => {
  const searchParams = useSearchParams();
  const target = searchParams.get("target");

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (target) {
        const targetElement = document.getElementById(target);
        if (targetElement) {
          console.log("Target:", target, targetElement);
          targetElement.scrollIntoView({ behavior: "smooth" });
        }
      }
    }, 200);

    return () => clearTimeout(timeoutId);
  }, [target, searchParams]);

  return null;
};

export default ScrollToTarget;
