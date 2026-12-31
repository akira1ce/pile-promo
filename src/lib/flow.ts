import { createContext, useContext, useEffect, useRef } from "react";
import type { Transition } from "motion/react";
import type { SfxName } from "./sfx";

export type Bezier = [number, number, number, number];
export const EASE_OUT: Bezier = [0.22, 1, 0.36, 1];
export const EASE_IN_OUT: Bezier = [0.65, 0, 0.35, 1];
export const EASE_WHOOSH: Bezier = [0.16, 1, 0.3, 1];

export const SpeedContext = createContext(1);
export const SfxContext = createContext<(name: SfxName) => void>(() => {});

const SPRINGS = {
  snap: { stiffness: 520, damping: 34, mass: 0.8 },
  bouncy: { stiffness: 330, damping: 16, mass: 0.9 },
  soft: { stiffness: 170, damping: 22, mass: 1 },
  glide: { stiffness: 110, damping: 20, mass: 1 },
  big: { stiffness: 270, damping: 12, mass: 1.05 },
} as const;

export type SpringKind = keyof typeof SPRINGS;

export function useFlow() {
  const speed = useContext(SpeedContext);
  const sp = (kind: SpringKind, delay = 0): Transition => {
    const b = SPRINGS[kind];
    return {
      type: "spring",
      stiffness: b.stiffness * speed * speed,
      damping: b.damping * speed,
      mass: b.mass,
      delay: delay / speed,
    };
  };
  const tw = (duration: number, delay = 0, ease: Bezier = EASE_OUT): Transition => ({
    type: "tween",
    duration: duration / speed,
    ease,
    delay: delay / speed,
  });
  return { speed, sp, tw };
}

export function useTimers(speed: number, items: Array<[number, () => void]>) {
  const ref = useRef(items);
  ref.current = items;
  useEffect(() => {
    const ids = ref.current.map(([at, fn]) => window.setTimeout(fn, (at / speed) * 1000));
    return () => ids.forEach((id) => window.clearTimeout(id));
  }, [speed]);
}
