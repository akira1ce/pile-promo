import { useContext, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Chars, Hud, Keycap, WindowCard } from "../components/Chrome";
import { EASE_OUT, SfxContext, useFlow, useTimers } from "../lib/flow";
import type { AppKind } from "../lib/layout";

const CHAOS: Array<{
  kind: AppKind;
  x: number;
  y: number;
  w: number;
  h: number;
  rot: number;
  z: number;
  from: { x: number; y: number; rot: number };
}> = [
  { kind: "files", x: 190, y: 300, w: 470, h: 350, rot: -6, z: 12, from: { x: -720, y: 140, rot: -30 } },
  { kind: "notes", x: 610, y: 245, w: 430, h: 320, rot: 4, z: 18, from: { x: 620, y: -540, rot: 18 } },
  { kind: "browse", x: 870, y: 425, w: 500, h: 360, rot: -3, z: 14, from: { x: 1640, y: 780, rot: 24 } },
  { kind: "new", x: 420, y: 505, w: 410, h: 310, rot: 7, z: 10, from: { x: 280, y: 1260, rot: -20 } },
];

const SNAP = { x: 490, y: 300, w: 620, h: 440 };

export function HookScene() {
  const { sp, tw, speed } = useFlow();
  const sfx = useContext(SfxContext);
  const [snapped, setSnapped] = useState(false);
  const [pressing, setPressing] = useState(false);
  const [keycap, setKeycap] = useState(false);

  useTimers(speed, [
    [0.05, () => sfx("slam")],
    [1.85, () => {
      setKeycap(true);
      sfx("pop");
    }],
    [2.3, () => sfx("rise")],
    [2.72, () => {
      setPressing(true);
      sfx("key");
    }],
    [2.86, () => {
      setSnapped(true);
      sfx("slam");
    }],
    [3.35, () => setKeycap(false)],
  ]);

  return (
    <div className="scene">
      <motion.div
        className="hook-cam"
        initial={{ scale: 1 }}
        animate={{ scale: 1.045 }}
        transition={{ duration: 5.4 / speed, ease: "easeOut" }}
      >
        <motion.div
          className="hook-shake"
          animate={snapped ? { x: [0, -14, 11, -7, 4, 0], y: [0, 7, -5, 3, -1, 0] } : { x: 0, y: 0 }}
          transition={{ duration: 0.44, ease: "easeOut" }}
        >
          <div className={snapped ? "hook-chaos is-settled" : "hook-chaos"}>
          {CHAOS.map((w, i) => {
            const target = snapped
              ? { x: SNAP.x, y: SNAP.y, w: SNAP.w, h: SNAP.h, rot: 0 }
              : { x: w.x, y: w.y, w: w.w, h: w.h, rot: w.rot };
            return (
              <motion.div
                key={w.kind}
                className="win-holder"
                style={{ zIndex: snapped ? (w.kind === "notes" ? 40 : 10 + i) : w.z }}
                initial={{ opacity: 0, x: w.from.x, y: w.from.y, rotate: w.from.rot, width: w.w, height: w.h }}
                animate={{ opacity: 1, x: target.x, y: target.y, rotate: target.rot, width: target.w, height: target.h }}
                transition={snapped ? sp("bouncy", i * 0.04) : sp("bouncy", 0.12 + i * 0.09)}
              >
                <WindowCard kind={w.kind} focused={w.kind === "notes"} />
              </motion.div>
            );
          })}
          </div>
        </motion.div>
      </motion.div>

      <div className="hook-title-wrap">
        <AnimatePresence mode="wait">
          {!snapped ? (
            <motion.h1
              key="t1"
              className="hook-title"
              initial={{ opacity: 0, scale: 1.65, rotate: -4, filter: "blur(18px)" }}
              animate={{ opacity: 1, scale: 1, rotate: -2, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -56, scale: 1.1, filter: "blur(12px)", transition: tw(0.18) }}
              transition={{ ...sp("snap", 0.5), opacity: tw(0.28, 0.5), filter: tw(0.3, 0.5) }}
            >
              窗口又乱了？
            </motion.h1>
          ) : (
            <div key="t2" className="hook-title2">
              <Chars text="把窗口摆整齐" className="hook-title" delay={0.08} stagger={0.055} />
              <motion.p
                className="hook-sub"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={tw(0.5, 0.5)}
              >
                pile · 只在菜单栏里的窗口管家
              </motion.p>
            </div>
          )}
        </AnimatePresence>
      </div>

      <div className="bigkey-anchor">
        <AnimatePresence>
          {keycap && (
            <motion.div
              key="bigkey"
              className="bigkey"
              initial={{ opacity: 0, y: -780, rotate: -14 }}
              animate={{ opacity: 1, y: 0, rotate: -4 }}
              exit={{ opacity: 0, y: -160, scale: 0.7, rotate: 6, transition: tw(0.26) }}
              transition={sp("bouncy")}
            >
              <Keycap label="⌥" size={190} pressed={pressing} />
            </motion.div>
          )}
        </AnimatePresence>
        {snapped &&
          [0, 1].map((i) => (
            <motion.span
              key={i}
              className="ripple"
              initial={{ opacity: 0.65, scale: 0.5 }}
              animate={{ opacity: 0, scale: 4.4 }}
              transition={tw(0.95, i * 0.12, EASE_OUT)}
            />
          ))}
      </div>

      <motion.div
        className="flash"
        initial={{ opacity: 0 }}
        animate={snapped ? { opacity: [0, 0.9, 0] } : { opacity: 0 }}
        transition={{ duration: 0.4, times: [0, 0.16, 1], ease: "easeOut" }}
      />

      <Hud show={snapped} keys={["⌥", "1"]} label="居中到预设 1" stamp="hook" />
    </div>
  );
}
