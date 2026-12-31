import { useContext, useEffect, useState } from "react";
import { AnimatePresence, motion, useAnimationControls } from "motion/react";
import { ChapterHeader, Desktop, Hud, WindowCard } from "../components/Chrome";
import { SfxContext, useFlow, useTimers } from "../lib/flow";
import { centerFrame } from "../lib/layout";

const PRESETS = [
  { w: 660, h: 442, label: "55% × 70%" },
  { w: 840, h: 506, label: "70% × 80%" },
  { w: 1140, h: 600, label: "95% × 95%" },
];
const INITIAL = centerFrame(560, 380);

export function PresetScene() {
  const { sp, tw, speed } = useFlow();
  const sfx = useContext(SfxContext);
  const [step, setStep] = useState(0);
  const cam = useAnimationControls();

  useTimers(speed, [
    [0.1, () => sfx("whoosh")],
    [1.0, () => {
      setStep(1);
      sfx("key");
    }],
    [2.35, () => {
      setStep(2);
      sfx("key");
    }],
    [2.72, () => sfx("rise")],
    [3.15, () => {
      setStep(3);
      sfx("key");
      sfx("slam");
    }],
  ]);

  useEffect(() => {
    if (step === 0) return;
    const amp = step === 3 ? 0.014 : step === 2 ? 0.007 : 0.005;
    if (step === 3) {
      void cam.start({
        scale: [1, 1 + amp, 1],
        y: [0, 5, -2, 1, 0],
        transition: { duration: 0.36 / speed, ease: "easeOut" },
      });
    } else {
      void cam.start({
        scale: [1, 1 + amp, 1],
        transition: { duration: 0.24 / speed, ease: "easeOut" },
      });
    }
  }, [step, cam, speed]);

  const preset = PRESETS[Math.max(0, step - 1)];
  const frame = step === 0 ? INITIAL : centerFrame(preset.w, preset.h);
  const spring = step === 3 ? sp("big") : step === 2 ? sp("snap") : sp("bouncy");

  return (
    <div className="scene">
      <ChapterHeader no="01" title="居中预设" sub="按屏幕比例把当前窗口居中，五种尺寸随手切换" />

      <motion.div
        className="cam"
        initial={{ scale: 1.05, opacity: 0 }}
        animate={{ scale: step === 3 ? 0.972 : 1, opacity: 1 }}
        transition={sp("glide")}
      >
        <motion.div className="cam-punch" animate={cam}>
          <Desktop>
            {PRESETS.map((p, i) => {
              const f = centerFrame(p.w, p.h);
              return (
                <motion.div
                  key={i}
                  className={`guide${step === i + 1 ? " is-active" : ""}`}
                  style={{ position: "absolute", left: 0, top: 0 }}
                  initial={false}
                  animate={{ x: f.x, y: f.y, width: f.w, height: f.h }}
                  transition={sp("soft")}
                />
              );
            })}
            <motion.div
              className="win-holder"
              style={{ zIndex: 40 }}
              initial={{ opacity: 0, x: INITIAL.x, y: INITIAL.y, width: INITIAL.w, height: INITIAL.h, scale: 0.94 }}
              animate={{ opacity: 1, x: frame.x, y: frame.y, width: frame.w, height: frame.h, scale: 1 }}
              transition={spring}
            >
              <WindowCard kind="notes" focused />
              <div className="size-badge-wrap">
                <AnimatePresence mode="wait">
                  {step > 0 && (
                    <motion.div
                      key={step}
                      className="size-badge"
                      initial={{ opacity: 0, y: -8, scale: 0.8 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.9, transition: tw(0.1) }}
                      transition={step === 3 ? sp("big") : sp("bouncy")}
                    >
                      {preset.label}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </Desktop>
        </motion.div>
      </motion.div>

      <Hud
        show={step > 0}
        keys={["⌥", String(step)]}
        label={`居中到预设 ${step} · ${preset.label}`}
        stamp={step}
      />
    </div>
  );
}
