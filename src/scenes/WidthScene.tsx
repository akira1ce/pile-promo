import { useContext, useEffect, useState } from "react";
import { AnimatePresence, motion, useAnimationControls } from "motion/react";
import { ChapterHeader, Desktop, Hud, WindowCard } from "../components/Chrome";
import { SfxContext, useFlow, useTimers } from "../lib/flow";
import { layoutColumns, type AppKind, type CanvasColumn } from "../lib/layout";

const KINDS: AppKind[] = ["files", "notes", "browse"];

function columnsFor(step: number): CanvasColumn[] {
  const notesWidth = step === 0 ? 0.5 : step === 2 ? 0.95 : 2 / 3;
  return [
    { id: "files", keys: ["files"], activeKey: "files", widthRatio: 0.5 },
    { id: "notes", keys: ["notes"], activeKey: "notes", widthRatio: notesWidth },
    { id: "browse", keys: ["browse"], activeKey: "browse", widthRatio: 0.5 },
  ];
}

export function WidthScene() {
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
    [2.35, () => sfx("rise")],
    [2.75, () => {
      setStep(2);
      sfx("key");
      sfx("slam");
    }],
    [3.3, () => {
      setStep(3);
      sfx("key");
    }],
  ]);

  useEffect(() => {
    if (step === 0) return;
    if (step === 2) {
      void cam.start({
        scale: [1, 1.014, 1],
        y: [0, 4, -2, 1, 0],
        transition: { duration: 0.36 / speed, ease: "easeOut" },
      });
    } else {
      const amp = step === 3 ? 0.004 : 0.006;
      void cam.start({ scale: [1, 1 + amp, 1], transition: { duration: 0.24 / speed, ease: "easeOut" } });
    }
  }, [step, cam, speed]);

  const layout = layoutColumns(columnsFor(step), "notes");
  const notesFrame = layout.frames.notes;
  const badge = step === 0 ? "" : step === 2 ? "95%" : "67%";
  const hudKeys = step === 1 ? ["⌥", "."] : ["⌥⇧", "F"];
  const hudLabel = ["", "列宽 67%", "整屏宽 95%", "已恢复列宽"][step];
  const spring = step === 2 ? sp("big") : step === 3 ? sp("snap") : sp("bouncy");

  return (
    <div className="scene">
      <ChapterHeader no="03" title="列宽随心调" sub="1/3、1/2、2/3 循环切换，⌥⇧F 一键整屏宽" />

      <motion.div className="cam" animate={cam}>
        <Desktop>
          {KINDS.map((kind, i) => {
            const frame = layout.frames[kind];
            const isActive = kind === "notes";
            return (
              <motion.div
                key={kind}
                className="win-holder"
                style={{ zIndex: layout.z[kind] ?? 10 + i }}
                initial={false}
                animate={{
                  x: frame.x,
                  y: frame.y,
                  width: frame.w,
                  height: frame.h,
                  scale: isActive ? 1.018 : 1,
                  opacity: isActive ? 1 : 0.84,
                }}
                transition={{ default: spring, opacity: tw(0.3) }}
              >
                <WindowCard kind={kind} focused={isActive} />
              </motion.div>
            );
          })}
          <motion.div
            className="percent-badge-anchor"
            initial={false}
            animate={{ x: notesFrame.x + notesFrame.w - 100, y: notesFrame.y + 7 }}
            transition={spring}
          >
            <AnimatePresence mode="wait">
              {badge && (
                <motion.span
                  key={step}
                  className="percent-badge"
                  initial={{ opacity: 0, y: -8, scale: 0.75 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.9, transition: tw(0.1) }}
                  transition={step === 2 ? sp("big") : sp("bouncy")}
                >
                  {badge}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.div>
        </Desktop>
      </motion.div>

      <Hud show={step > 0} keys={hudKeys} label={hudLabel} stamp={step} />
    </div>
  );
}
