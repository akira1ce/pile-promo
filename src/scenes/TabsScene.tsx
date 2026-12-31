import { useContext, useEffect, useState } from "react";
import { AnimatePresence, motion, useAnimationControls } from "motion/react";
import { ChapterHeader, Desktop, Hud, WindowCard } from "../components/Chrome";
import { SfxContext, useFlow, useTimers } from "../lib/flow";
import { WIN_TITLES, layoutColumns, type AppKind, type CanvasColumn, type TabBarSpec } from "../lib/layout";

// Starts from the width scene's end state: files 1/2, notes 2/3 (active), browse 1/2.
const FILES: CanvasColumn = { id: "f", keys: ["files"], activeKey: "files", widthRatio: 0.5 };
const NOTES: CanvasColumn = { id: "n", keys: ["notes"], activeKey: "notes", widthRatio: 2 / 3 };
const BROWSE: CanvasColumn = { id: "b", keys: ["browse"], activeKey: "browse", widthRatio: 0.5 };

function columnsFor(step: number): { columns: CanvasColumn[]; activeKey: AppKind } {
  switch (step) {
    case 1:
      return { columns: [FILES, BROWSE, NOTES], activeKey: "notes" };
    case 3:
      return { columns: [FILES, { ...NOTES, keys: ["notes", "browse"], activeKey: "notes" }], activeKey: "notes" };
    case 4:
      return { columns: [FILES, { ...NOTES, keys: ["notes", "browse"], activeKey: "browse" }], activeKey: "browse" };
    case 5:
      return { columns: [FILES, { ...NOTES, keys: ["notes", "browse"], activeKey: "notes" }], activeKey: "notes" };
    default:
      return { columns: [FILES, NOTES, BROWSE], activeKey: "notes" };
  }
}

const HUD: Array<{ keys: string[]; label: string }> = [
  { keys: [], label: "" },
  { keys: ["⌥⇧", "→"], label: "交换位置 · 音乐" },
  { keys: ["⌥⇧", "←"], label: "交换位置 · 音乐" },
  { keys: ["⌥", "T"], label: "已合并为标签组" },
  { keys: ["⌥", "↓"], label: "标签 2/2 · 浏览" },
  { keys: ["⌥", "↑"], label: "标签 1/2 · 音乐" },
  { keys: ["⌥⇧", "←"], label: "移出标签组 · 音乐" },
];

function TabBar({ bar }: { bar: TabBarSpec }) {
  const { sp } = useFlow();
  return (
    <motion.div
      className="tabbar"
      style={{ transformOrigin: "50% 0%" }}
      initial={{ opacity: 0, x: bar.x, y: bar.y - 10, width: bar.w, height: bar.h, scaleY: 0.5 }}
      animate={{ opacity: 1, x: bar.x, y: bar.y, width: bar.w, height: bar.h, scaleY: 1 }}
      exit={{ opacity: 0, scaleY: 0.5, transition: { duration: 0.18 } }}
      transition={sp("bouncy")}
    >
      {bar.keys.map((k) => {
        const active = k === bar.activeKey;
        return (
          <span key={k} className={`tab${active ? " is-active" : ""}`}>
            {active && <motion.span layoutId="tab-active-pill" className="tab-pill" transition={sp("snap")} />}
            <span className="tab-label">{WIN_TITLES[k]}</span>
          </span>
        );
      })}
    </motion.div>
  );
}

export function TabsScene() {
  const { sp, tw, speed } = useFlow();
  const sfx = useContext(SfxContext);
  const [step, setStep] = useState(0);
  const cam = useAnimationControls();

  useTimers(speed, [
    [0.1, () => sfx("whoosh")],
    [0.9, () => {
      setStep(1);
      sfx("key");
    }],
    [1.45, () => {
      setStep(2);
      sfx("key");
    }],
    [2.08, () => sfx("rise")],
    [2.45, () => {
      setStep(3);
      sfx("key");
      sfx("slam");
    }],
    [3.25, () => {
      setStep(4);
      sfx("key");
    }],
    [3.65, () => {
      setStep(5);
      sfx("key");
    }],
    [4.5, () => {
      setStep(6);
      sfx("key");
    }],
  ]);

  useEffect(() => {
    if (step === 0) return;
    if (step === 3) {
      void cam.start({
        scale: [1, 1.014, 1],
        x: [0, -10, 8, -5, 3, 0],
        y: [0, 4, -3, 2, 0, 0],
        transition: { duration: 0.42 / speed, ease: "easeOut" },
      });
      return;
    }
    const amp = step === 6 ? 0.005 : step <= 2 ? 0.004 : 0.002;
    void cam.start({ scale: [1, 1 + amp, 1], transition: { duration: 0.24 / speed, ease: "easeOut" } });
  }, [step, cam, speed]);

  const { columns, activeKey } = columnsFor(step);
  const layout = layoutColumns(columns, activeKey);
  const group = columns.find((c) => c.keys.length > 1);
  const tabbar = layout.tabbars[0];

  const notesFrame = layout.frames.notes;
  const browseFrame = layout.frames.browse;
  const notesKind: AppKind = group ? group.activeKey : "notes";
  const moveSpring = step === 3 ? sp("big") : step === 6 ? sp("bouncy") : sp("soft");

  return (
    <div className="scene">
      <ChapterHeader no="04" title="标签组与整列移动" sub="⌥T 合并成标签组，⌥⇧←/→ 移动列、并入或弹出" />

      <motion.div className="cam" animate={cam}>
        <Desktop>
          <motion.div
            className="win-holder"
            style={{ zIndex: layout.z.files ?? 10 }}
            initial={false}
            animate={{
              x: layout.frames.files.x,
              y: layout.frames.files.y,
              width: layout.frames.files.w,
              height: layout.frames.files.h,
              scale: 1,
              opacity: 0.84,
            }}
            transition={moveSpring}
          >
            <WindowCard kind="files" />
          </motion.div>

          <motion.div
            className="win-holder"
            style={{ zIndex: group ? 40 : layout.z.notes ?? 40 }}
            initial={false}
            animate={{
              x: notesFrame.x,
              y: notesFrame.y,
              width: notesFrame.w,
              height: notesFrame.h,
              scale: activeKey === "notes" || group ? 1.018 : 1,
              opacity: group ? 1 : activeKey === "notes" ? 1 : 0.84,
            }}
            transition={moveSpring}
          >
            <WindowCard kind={notesKind} focused title={WIN_TITLES[notesKind]} />
          </motion.div>

          <motion.div
            className="win-holder"
            style={{ zIndex: group ? 8 : layout.z.browse ?? 14 }}
            initial={false}
            animate={{
              x: browseFrame.x,
              y: browseFrame.y,
              width: browseFrame.w,
              height: browseFrame.h,
              scale: 1,
              opacity: group ? 0 : activeKey === "browse" ? 1 : 0.84,
            }}
            transition={{ default: moveSpring, opacity: tw(0.22) }}
          >
            <WindowCard kind="browse" />
          </motion.div>

          <AnimatePresence>{tabbar && <TabBar key={tabbar.colId} bar={tabbar} />}</AnimatePresence>
        </Desktop>
      </motion.div>

      <Hud show={step > 0} keys={HUD[step].keys} label={HUD[step].label} stamp={step} />
    </div>
  );
}
