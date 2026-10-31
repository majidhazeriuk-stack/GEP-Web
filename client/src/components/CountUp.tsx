import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

type CountUpProps = {
  value: number;
  prefix?: string;
  suffix?: string;
  /** Animation length in milliseconds. */
  duration?: number;
};

/**
 * Counts from zero to `value` the first time it scrolls into view. Falls back to
 * the final value for reduced-motion users and when JavaScript timing is off.
 */
export default function CountUp({
  value,
  prefix = "",
  suffix = "",
  duration = 1100,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView || reduced) {
      setDisplay(value);
      return;
    }

    const controls = animate(0, value, {
      duration: duration / 1000,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: latest => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, reduced, value, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {display.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}
