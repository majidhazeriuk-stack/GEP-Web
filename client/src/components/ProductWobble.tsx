import {
  type FocusEvent as ReactFocusEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  type WheelEvent as ReactWheelEvent,
  useEffect,
  useRef,
} from "react";
import { motion, useAnimationControls } from "framer-motion";
import "./ProductWobble.css";

type ProductWobbleProps = {
  children: ReactNode;
  reduced: boolean;
};

const identity = { y: 0, rotate: 0 };
const clamp = (value: number, minimum: number, maximum: number) =>
  Math.min(Math.max(value, minimum), maximum);

function normalizeWheelDelta(event: ReactWheelEvent<HTMLDivElement>) {
  const rawDelta = event.deltaY || event.deltaX;
  if (!rawDelta) return 0;

  const modeMultiplier =
    event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 96 : 1;

  return clamp(rawDelta * modeMultiplier, -120, 120);
}

export default function ProductWobble({
  children,
  reduced,
}: ProductWobbleProps) {
  const controls = useAnimationControls();
  const hovered = useRef(false);
  const mounted = useRef(true);
  const sequence = useRef(0);

  const startHoverFloat = () => {
    void controls.start({
      y: [0, -10, 0, 7, 0],
      rotate: [0, 3.5, 0, -3.5, 0],
      transition: {
        duration: 2.8,
        ease: "easeInOut",
        repeat: Infinity,
      },
    });
  };

  const settleIdentity = () => {
    hovered.current = false;
    sequence.current += 1;
    controls.stop();
    void controls.start({
      ...identity,
      transition: { type: "spring", stiffness: 220, damping: 24, mass: 0.7 },
    });
  };

  useEffect(() => {
    mounted.current = true;

    return () => {
      mounted.current = false;
      sequence.current += 1;
      controls.stop();
    };
  }, [controls]);

  useEffect(() => {
    if (!reduced) return;

    hovered.current = false;
    sequence.current += 1;
    controls.stop();
    controls.set(identity);
  }, [controls, reduced]);

  const handlePointerEnter = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (reduced || event.pointerType !== "mouse") return;

    hovered.current = true;
    sequence.current += 1;
    controls.stop();
    startHoverFloat();
  };

  const handlePointerLeave = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;

    settleIdentity();
  };

  const handleBlur = (event: ReactFocusEvent<HTMLDivElement>) => {
    if (event.currentTarget.contains(event.relatedTarget as Node | null))
      return;

    settleIdentity();
  };

  const handleWheel = (event: ReactWheelEvent<HTMLDivElement>) => {
    if (reduced || !hovered.current || event.ctrlKey || event.metaKey) return;

    const delta = normalizeWheelDelta(event);
    if (!delta) return;

    const strength = Math.min(Math.abs(delta) / 80, 1);
    const direction = Math.sign(delta);
    const rotation = direction * (2 + strength * 5);
    const lift = 3 + strength * 9;
    const currentSequence = ++sequence.current;

    controls.stop();
    void controls
      .start({
        y: [0, -lift, lift * 0.45, -lift * 0.2, 0],
        rotate: [0, rotation, -rotation * 0.65, rotation * 0.25, 0],
        transition: { duration: 0.9, ease: "easeInOut" },
      })
      .then(() => {
        if (
          !mounted.current ||
          reduced ||
          !hovered.current ||
          sequence.current !== currentSequence
        ) {
          return;
        }

        startHoverFloat();
      });
  };

  return (
    <motion.div
      className="product-showcase__wobble-layer"
      animate={controls}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onBlur={handleBlur}
      onWheel={handleWheel}
    >
      {children}
    </motion.div>
  );
}
