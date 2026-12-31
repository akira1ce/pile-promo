import { useContext, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChapterHeader, Desktop, Hud, WindowCard } from "../components/Chrome";
import { SfxContext, useFlow, useTimers } from "../lib/flow";
import { centerFrame, layoutColumns, type AppKind, type CanvasColumn } from "../lib/layout";

const STACK = centerFrame(620, 440);
const COLUMNS: CanvasColumn[] = [
  { id: "files", keys: ["files"], activeKey: "files", widthRatio: 0.5 },
  { id: "notes", keys: ["notes"], activeKey: "notes", widthRatio: 0.5 },
  { id: "browse", keys: ["browse"], activeKey: "browse", widthRatio: 0.5 },
];
const ACTIVE: AppKind[] = ["notes", "notes", "browse", "notes", "files"];
const KINDS: AppKind[] = ["files", "notes", "browse"];

export function CanvasScene() {
  const { sp, tw, speed } = useFlow();
  const sfx = useContext(SfxContext);
  const [step, setStep] = useState(0);

  useTimers(speed, [
    [0.1, () => sfx("whoosh")],
    [0.8, () => {
      setStep(1);
      sfx("key");
      sfx("pop");
    }],
    [2.35, () => {
      setStep(2);
      sfx("key");
    }],
    [4.1, () => {
      setStep(3);
      sfx("key");
    }],
    [5.4, () => {
      setStep(4);
      sfx("key");
    }],
  ]);

  const expanded = step >= 1;
  const activeKey = ACTIVE[step];
  const layout = expanded ? layoutColumns(COLUMNS, activeKey) : null;
  const hudKeys = step === 1 ? ["⌥", "·"] : ["⌥⌘", step === 2 ? "→" : "←"];
  const hudLabel = ["", "滚动列画布 · 当前列居中", "画布 3/3", "画布 2/3", "画布 1/3"][step];
  const indexLabel = expanded && layout ? `${layout.activeIndex + 1}/3` : "";

  return (
    <div className="scene">
      <ChapterHeader no="02" title="滚动列画布" sub="把当前桌面展开成全高列带，当前列始终居中" />

      <div className="cam">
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
                transition={{ default: sp("glide"), opacity: tw(0.3), scale: sp("glide") }}
              >
                <WindowCard kind={kind} focused={isActive} />
              </motion.div>
            );
          })}
        </Desktop>
      </div>

      <div className="canvas-index">
        <AnimatePresence mode="popLayout">
          {indexLabel && (
            <motion.span
              key={indexLabel}
              initial={{ y: 120, opacity: 0, rotate: 5 }}
              animate={{ y: 0, opacity: 1, rotate: 0 }}
              exit={{ y: -120, opacity: 0, rotate: -5, transition: tw(0.22) }}
              transition={sp("snap")}
            >
              {indexLabel}
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      <Hud show={step >= 1} keys={hudKeys} label={hudLabel} stamp={step} />
    </div>
  );
}
