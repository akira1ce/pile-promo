import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Background } from "./components/Chrome";
import { EASE_OUT, SpeedContext, SfxContext } from "./lib/flow";
import { createSfx, type SfxName } from "./lib/sfx";
import { HookScene } from "./scenes/HookScene";
import { PresetScene } from "./scenes/PresetScene";
import { CanvasScene } from "./scenes/CanvasScene";
import { WidthScene } from "./scenes/WidthScene";
import { TabsScene } from "./scenes/TabsScene";
import { SwitcherScene } from "./scenes/SwitcherScene";
import { OutroScene } from "./scenes/OutroScene";

const W = 1600;
const H = 900;

// 每个章节自己的进场/退场：钩子穿进预设，画布→列宽→标签组近乎无缝，切换器压暗后戏剧化转入收尾。
const ENTER = [
  { initial: { opacity: 0, scale: 1.04 }, animate: { opacity: 1, scale: 1, transition: { duration: 0.45, ease: EASE_OUT } } },
  { initial: { opacity: 0, scale: 0.9 }, animate: { opacity: 1, scale: 1, transition: { duration: 0.45, ease: EASE_OUT } } },
  { initial: { opacity: 0 }, animate: { opacity: 1, transition: { duration: 0.2 } } },
  { initial: { opacity: 0 }, animate: { opacity: 1, transition: { duration: 0.12, ease: "linear" as const } } },
  { initial: { opacity: 0 }, animate: { opacity: 1, transition: { duration: 0.12, ease: "linear" as const } } },
  { initial: { opacity: 0, scale: 1.02 }, animate: { opacity: 1, scale: 1, transition: { duration: 0.28, ease: EASE_OUT } } },
  { initial: { opacity: 0, scale: 1.06, filter: "blur(10px)" }, animate: { opacity: 1, scale: 1, filter: "blur(0px)", transition: { duration: 0.55, ease: EASE_OUT } } },
];
const EXIT = [
  { opacity: 0, scale: 1.5, filter: "blur(6px)", transition: { duration: 0.34, ease: [0.5, 0, 0.75, 0] as const } },
  { opacity: 0, scale: 0.94, transition: { duration: 0.22, ease: "easeIn" as const } },
  { opacity: 0, transition: { duration: 0.1, ease: "linear" as const } },
  { opacity: 0, transition: { duration: 0.1, ease: "linear" as const } },
  { opacity: 0, scale: 0.97, filter: "blur(6px)", transition: { duration: 0.28, ease: "easeIn" as const } },
  { opacity: 0, scale: 0.9, filter: "blur(12px)", transition: { duration: 0.32, ease: "easeIn" as const } },
  { opacity: 0, transition: { duration: 0.2 } },
];

const SCENES = [
  { id: "hook", title: "钩子", duration: 6.4, C: HookScene },
  { id: "preset", title: "居中预设", duration: 7.2, C: PresetScene },
  { id: "canvas", title: "滚动列画布", duration: 7.8, C: CanvasScene },
  { id: "width", title: "列宽与整屏宽", duration: 6.0, C: WidthScene },
  { id: "tabs", title: "标签组与整列移动", duration: 9.4, C: TabsScene },
  { id: "switcher", title: "窗口切换器", duration: 6.2, C: SwitcherScene },
  { id: "outro", title: "收尾", duration: 8.0, C: OutroScene },
];

const params = new URLSearchParams(window.location.search);
const startScene = Math.max(0, Math.min(SCENES.length - 1, (Number(params.get("scene")) || 1) - 1));
const startSpeed = params.get("speed") === "0.5" ? 0.5 : 1;

export default function App() {
  const [index, setIndex] = useState(startScene);
  const [runId, setRunId] = useState(0);
  const [speed, setSpeed] = useState<number>(startSpeed);
  const [soundOn, setSoundOn] = useState(false);
  const [progress, setProgress] = useState(0);
  const [scale, setScale] = useState(1);

  const sfx = useMemo(() => createSfx(), []);
  const sfxPlay = useCallback((name: SfxName) => sfx.play(name), [sfx]);
  const wrapRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef(index);
  indexRef.current = index;

  useEffect(() => {
    sfx.setEnabled(soundOn);
  }, [soundOn, sfx]);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const update = () => {
      const r = el.getBoundingClientRect();
      setScale(Math.min(r.width / W, r.height / H));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const jump = useCallback((i: number, whoosh = true) => {
    const clamped = Math.max(0, Math.min(SCENES.length - 1, i));
    if (whoosh) sfxPlay("whoosh");
    setIndex(clamped);
    setRunId((r) => r + 1);
    setProgress(0);
  }, [sfxPlay]);

  useEffect(() => {
    if (index >= SCENES.length - 1) return;
    const t = window.setTimeout(() => {
      sfxPlay("whoosh");
      setIndex((i) => Math.min(i + 1, SCENES.length - 1));
      setRunId((r) => r + 1);
      setProgress(0);
    }, (SCENES[index].duration / speed) * 1000);
    return () => window.clearTimeout(t);
  }, [index, runId, speed, sfxPlay]);

  useEffect(() => {
    const duration = SCENES[index].duration;
    const start = performance.now();
    let raf = 0;
    let last = 0;
    const tick = (now: number) => {
      if (now - last > 70) {
        last = now;
        const elapsed = ((now - start) / 1000) * speed;
        setProgress(Math.max(0, Math.min(1, elapsed / duration)));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [index, runId, speed]);

  const changeSpeed = useCallback((next: number) => {
    setSpeed(next);
    setRunId((r) => r + 1);
    setProgress(0);
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) void document.documentElement.requestFullscreen?.();
    else void document.exitFullscreen?.();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === " " || e.key === "r" || e.key === "R") {
        e.preventDefault();
        jump(0, false);
      } else if (e.key >= "1" && e.key <= "7") {
        jump(Number(e.key) - 1);
      } else if (e.key === "ArrowRight") {
        jump(indexRef.current + 1);
      } else if (e.key === "ArrowLeft") {
        jump(indexRef.current - 1);
      } else if (e.key === "f" || e.key === "F") {
        toggleFullscreen();
      } else if (e.key === "m" || e.key === "M") {
        setSoundOn((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [jump, toggleFullscreen]);

  const Scene = SCENES[index].C;

  return (
    <div className="app">
      <div className="stage-wrap" ref={wrapRef}>
        <div className="stage-scaler" style={{ width: W * scale, height: H * scale }}>
          <div className="stage" style={{ transform: `scale(${scale})` }}>
            <Background />
            <SpeedContext.Provider value={speed}>
              <SfxContext.Provider value={sfxPlay}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={`${index}-${runId}`}
                    className="scene-wrap"
                    initial={ENTER[index].initial}
                    animate={ENTER[index].animate}
                    exit={EXIT[index]}
                  >
                    <Scene />
                  </motion.div>
                </AnimatePresence>
              </SfxContext.Provider>
            </SpeedContext.Provider>
          </div>
        </div>
      </div>

      <footer className="footer">
        <div className="progress-row">
          {SCENES.map((s, i) => (
            <button
              key={s.id}
              className="seg"
              onClick={() => jump(i)}
              title={`${i + 1} · ${s.title}`}
              aria-label={`跳到第 ${i + 1} 章：${s.title}`}
            >
              <span
                className="seg-fill"
                style={{ transform: `scaleX(${i < index ? 1 : i === index ? progress : 0})` }}
              />
            </button>
          ))}
        </div>
        <div className="controls-row">
          <button className="ctl" onClick={() => jump(0, false)}>↻ 重播</button>
          <button className="ctl" onClick={() => jump(index - 1)}>← 上一章</button>
          <button className="ctl" onClick={() => jump(index + 1)}>下一章 →</button>
          <span className="now">
            {String(index + 1).padStart(2, "0")} / {String(SCENES.length).padStart(2, "0")} · {SCENES[index].title}
          </span>
          <button className={`ctl${speed === 0.5 ? " is-on" : ""}`} onClick={() => changeSpeed(speed === 1 ? 0.5 : 1)}>
            {speed === 1 ? "1× 速度" : "0.5× 慢放"}
          </button>
          <button className={`ctl${soundOn ? " is-on" : ""}`} onClick={() => setSoundOn((v) => !v)}>
            {soundOn ? "声音 开" : "声音 关"}
          </button>
          <button className="ctl" onClick={toggleFullscreen}>全屏</button>
          <span className="hint">空格/R 重播 · 1–7 跳章节 · ←→ 切换 · M 声音 · F 全屏</span>
        </div>
      </footer>
    </div>
  );
}
