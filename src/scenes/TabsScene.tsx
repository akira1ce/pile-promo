import { useContext, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChapterHeader, Desktop, Hud, WindowCard } from "../components/Chrome";
import { SfxContext, useFlow, useTimers } from "../lib/flow";
import { WIN_TITLES, layoutColumns, type AppKind, type CanvasColumn, type TabBarSpec } from "../lib/layout";

const FILES: CanvasColumn = { id: "f", keys: ["files"], activeKey: "files", widthRatio: 1 / 3 };
const NOTES: CanvasColumn = { id: "n", keys: ["notes"], activeKey: "notes", widthRatio: 0.5 };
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
  { keys: ["⌥⇧", "→"], label: "交换位置 · 音乐" },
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
      transition={sp("snap")}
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

  useTimers(speed, [
    [0.1, () => sfx("whoosh")],
    [0.9, () => {
      setStep(1);
      sfx("key");
    }],
    [2.4, () => {
      setStep(2);
      sfx("key");
    }],
    [3.6, () => {
      setStep(3);
      sfx("key");
      sfx("pop");
    }],
    [4.9, () => {
      setStep(4);
      sfx("key");
    }],
    [6.0, () => {
      setStep(5);
      sfx("key");
    }],
    [7.1, () => {
      setStep(6);
      sfx("key");
    }],
  ]);

  const { columns, activeKey } = columnsFor(step);
  const layout = layoutColumns(columns, activeKey);
  const group = columns.find((c) => c.keys.length > 1);
  const tabbar = layout.tabbars[0];

  const notesFrame = layout.frames.notes;
  const browseFrame = layout.frames.browse;
  const notesKind: AppKind = group ? group.activeKey : "notes";

  return (
    <div className="scene">
      <ChapterHeader no="04" title="标签组与整列移动" sub="⌥T 合并成标签组，⌥⇧←/→ 移动列、并入或弹出" />

      <div className="cam">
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
            transition={sp("glide")}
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
              scale: activeKey === "notes" || group ? 1.015 : 1,
              opacity: group ? 1 : activeKey === "notes" ? 1 : 0.84,
            }}
            transition={sp("glide")}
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
            transition={{ default: sp("glide"), opacity: tw(0.22) }}
          >
            <WindowCard kind="browse" />
          </motion.div>

          <AnimatePresence>{tabbar && <TabBar key={tabbar.colId} bar={tabbar} />}</AnimatePresence>
        </Desktop>
      </div>

      <Hud show={step > 0} keys={HUD[step].keys} label={HUD[step].label} stamp={step} />
    </div>
  );
}
