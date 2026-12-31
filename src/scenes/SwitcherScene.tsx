import { useContext, useEffect, useState } from "react";
import { AnimatePresence, motion, useAnimationControls } from "motion/react";
import { ChapterHeader, Desktop, Hud, WindowCard } from "../components/Chrome";
import { SfxContext, useFlow, useTimers } from "../lib/flow";
import { APP_ICONS, WIN_TITLES, asset, layoutColumns, type AppKind, type CanvasColumn } from "../lib/layout";

// Continues from the tabs scene's end state: files 1/2, notes 2/3 (active), browse 1/2.
const COLUMNS: CanvasColumn[] = [
  { id: "files", keys: ["files"], activeKey: "files", widthRatio: 0.5 },
  { id: "notes", keys: ["notes"], activeKey: "notes", widthRatio: 2 / 3 },
  { id: "browse", keys: ["browse"], activeKey: "browse", widthRatio: 0.5 },
];
const KINDS: AppKind[] = ["files", "notes", "browse"];
const ITEMS: AppKind[] = ["files", "notes", "browse"];
const SELECTION = [1, 1, 2, 0, 2, 2];
const HUD: Array<{ keys: string[]; label: string }> = [
  { keys: [], label: "" },
  { keys: ["⌥", "Tab"], label: "选择窗口 · 音乐" },
  { keys: ["Tab"], label: "选择窗口 · 浏览" },
  { keys: ["Tab"], label: "选择窗口 · 文件" },
  { keys: ["Tab"], label: "选择窗口 · 浏览" },
  { keys: ["↩"], label: "浏览 · 已聚焦" },
];

export function SwitcherScene() {
  const { sp, tw, speed } = useFlow();
  const sfx = useContext(SfxContext);
  const [step, setStep] = useState(0);
  const cam = useAnimationControls();

  useTimers(speed, [
    [0.1, () => sfx("whoosh")],
    [0.6, () => {
      setStep(1);
      sfx("pop");
    }],
    [1.5, () => {
      setStep(2);
      sfx("key");
    }],
    [1.95, () => {
      setStep(3);
      sfx("key");
    }],
    [2.35, () => {
      setStep(4);
      sfx("key");
    }],
    [2.7, () => sfx("rise")],
    [3.05, () => {
      setStep(5);
      sfx("key");
      sfx("slam");
    }],
  ]);

  useEffect(() => {
    if (step === 0) return;
    if (step === 5) {
      void cam.start({
        scale: [1, 1.012, 1],
        x: [0, -8, 6, -3, 0],
        y: [0, 4, -2, 0, 0],
        transition: { duration: 0.4 / speed, ease: "easeOut" },
      });
      return;
    }
    if (step === 1) {
      void cam.start({ scale: [1, 1.004, 1], transition: { duration: 0.24 / speed, ease: "easeOut" } });
    }
  }, [step, cam, speed]);

  const open = step >= 1 && step <= 4;
  const activeKey: AppKind = step >= 5 ? "browse" : "notes";
  const layout = layoutColumns(COLUMNS, activeKey);
  const selection = SELECTION[step];

  return (
    <div className="scene">
      <ChapterHeader no="05" title="窗口切换器" sub="列出当前桌面的全部窗口，画布列按顺序排在前面" />

      <motion.div
        className="cam"
        initial={false}
        animate={{
          filter: open ? "blur(3px) brightness(0.62) saturate(0.75)" : "blur(0px) brightness(1) saturate(1)",
        }}
        transition={tw(0.32)}
      >
        <motion.div className="cam-punch" animate={cam}>
          <Desktop>
            {KINDS.map((kind) => {
              const frame = layout.frames[kind];
              const isActive = kind === activeKey;
              return (
                <motion.div
                  key={kind}
                  className="win-holder"
                  style={{ zIndex: layout.z[kind] ?? 10 }}
                  initial={false}
                  animate={{
                    x: frame.x,
                    y: frame.y,
                    width: frame.w,
                    height: frame.h,
                    scale: isActive ? 1.018 : 1,
                    opacity: isActive ? 1 : 0.84,
                  }}
                  transition={{ default: sp("soft"), opacity: tw(0.3) }}
                >
                  <WindowCard kind={kind} focused={isActive} />
                </motion.div>
              );
            })}
          </Desktop>
        </motion.div>
      </motion.div>

      <motion.div className="dim" initial={false} animate={{ opacity: open ? 1 : 0 }} transition={tw(0.3)} />

      <div className="switcher-anchor">
        <AnimatePresence>
          {open && (
            <motion.div
              key="switcher"
              className="switcher"
              initial={{ opacity: 0, scale: 0.84, y: 26 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 12, transition: tw(0.18) }}
              transition={sp("bouncy")}
            >
              <motion.div
                className="sw-highlight"
                initial={false}
                animate={{ x: selection * 102 }}
                transition={sp("snap")}
              />
              {ITEMS.map((kind, i) => (
                <div className={`sw-item${i === selection ? " is-selected" : ""}`} key={kind}>
                  <motion.img
                    src={asset(APP_ICONS[kind])}
                    alt=""
                    initial={{ scale: 0.3, opacity: 0, y: 12 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    transition={sp("bouncy", 0.08 + i * 0.06)}
                  />
                  <motion.span
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={sp("snap", 0.16 + i * 0.06)}
                  >
                    {WIN_TITLES[kind]}
                  </motion.span>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Hud show={step > 0} keys={HUD[step].keys} label={HUD[step].label} stamp={step} />
    </div>
  );
}
