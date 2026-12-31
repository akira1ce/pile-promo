import { useContext, useEffect, useState } from "react";
import { AnimatePresence, motion, useAnimationControls } from "motion/react";
import { ChapterHeader, Desktop, Hud, WindowCard } from "../components/Chrome";
import { SfxContext, useFlow, useTimers } from "../lib/flow";
import { centerFrame, layoutColumns, type AppKind, type CanvasColumn } from "../lib/layout";

const STACK = centerFrame(620, 440);
const COLUMNS: CanvasColumn[] = [
  { id: "files", keys: ["files"], activeKey: "files", widthRatio: 0.5 },
  { id: "notes", keys: ["notes"], activeKey: "notes", widthRatio: 0.5 },
  { id: "browse", keys: ["browse"], activeKey: "browse", widthRatio: 0.5 },
];
// 0 stacked, 1 expand(notes), 2 →browse, 3 ←notes, 4 ←files, 5 →notes
const ACTIVE: AppKind[] = ["notes", "notes", "browse", "notes", "files", "notes"];
const KINDS: AppKind[] = ["files", "notes", "browse"];
const HUD_KEYS: string[][] = [[], ["⌥", "·"], ["⌥⌘", "→"], ["⌥⌘", "←"], ["⌥⌘", "←"], ["⌥⌘", "→"]];
const HUD_LABEL = ["", "滚动列画布 · 当前列居中", "画布 3/3", "画布 2/3", "画布 1/3", "画布 2/3"];

export function CanvasScene() {
  const { sp, tw, speed } = useFlow();
  const sfx = useContext(SfxContext);
  const [step, setStep] = useState(0);
  const cam = useAnimationControls();

  useTimers(speed, [
    [0.1, () => sfx("whoosh")],
    [1.0, () => {
      setStep(1);
      sfx("key");
      sfx("pop");
    }],
    [2.4, () => {
      setStep(2);
      sfx("key");
    }],
    [3.0, () => {
      setStep(3);
      sfx("key");
    }],
    [3.9, () => {
      setStep(4);
      sfx("key");
    }],
    [4.45, () => {
      setStep(5);
      sfx("key");
    }],
  ]);

  useEffect(() => {
    if (step === 0) return;
    if (step === 1) {
      void cam.start({ scale: [1, 1.007, 1], transition: { duration: 0.3 / speed, ease: "easeOut" } });
      return;
    }
    const direction = step === 2 || step === 5 ? -8 : 8;
    void cam.start({
      x: [0, direction, 0],
      scale: [1, 1.004, 1],
      transition: { duration: 0.26 / speed, ease: "easeOut" },
    });
  }, [step, cam, speed]);

  const expanded = step >= 1;
  const activeKey = ACTIVE[step];
  const layout = expanded ? layoutColumns(COLUMNS, activeKey) : null;
  const indexLabel = expanded && layout ? `${layout.activeIndex + 1}/3` : "";
  const moveSpring = step <= 1 ? sp("glide") : sp("soft");

  return (
    <div className="scene">
      <ChapterHeader no="02" title="滚动列画布" sub="把当前桌面展开成全高列带，当前列始终居中" />

      <motion.div className="cam" animate={cam}>
        <Desktop>
          {KINDS.map((kind, i) => {
            const frame = expanded && layout ? layout.frames[kind] : STACK;
            const isActive = (expanded ? activeKey : "notes") === kind;
            const z = expanded && layout ? layout.z[kind] : kind === "notes" ? 40 : 10 + i;
            return (
              <motion.div
                key={kind}
                className="win-holder"
                style={{ zIndex: z }}
                initial={false}
                animate={{
                  x: frame.x,
                  y: frame.y,
                  width: frame.w,
                  height: frame.h,
                  scale: isActive ? 1.018 : 1,
                  opacity: isActive ? 1 : 0.84,
                }}
                transition={{ default: moveSpring, opacity: tw(0.3) }}
              >
                <WindowCard kind={kind} focused={isActive} />
              </motion.div>
            );
          })}
        </Desktop>
      </motion.div>

      <div className="canvas-index">
        <AnimatePresence mode="popLayout">
          {indexLabel && (
            <motion.span
              key={indexLabel}
              initial={{ y: 120, opacity: 0, rotate: 5 }}
              animate={{ y: 0, opacity: 1, rotate: 0 }}
              exit={{ y: -120, opacity: 0, rotate: -5, transition: tw(0.18) }}
              transition={sp("snap")}
            >
              {indexLabel}
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      <Hud show={step >= 1} keys={HUD_KEYS[step]} label={HUD_LABEL[step]} stamp={step} />
    </div>
  );
}
