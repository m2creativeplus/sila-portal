"use client";

import { motion, useInView, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface StatsCounterProps {
  value: number;
  decimals?: number;
}

export function StatsCounter({ value, decimals = 0 }: StatsCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [hasAnimated, setHasAnimated] = useState(false);
  
  const springValue = useSpring(0, {
    bounce: 0,
    duration: 2500,
  });

  useEffect(() => {
    if (isInView && !hasAnimated) {
      springValue.set(value);
      setHasAnimated(true);
    }
  }, [isInView, springValue, value, hasAnimated]);

  const displayValue = useTransform(springValue, (current) => 
    current.toFixed(decimals)
  );

  return <motion.span ref={ref}>{displayValue}</motion.span>;
}
