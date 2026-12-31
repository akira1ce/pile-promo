import { motion } from "motion/react";
import { Chars, Keycap, WindowCard } from "../components/Chrome";
import { EASE_IN_OUT, EASE_OUT, useFlow } from "../lib/flow";
import { asset, type AppKind } from "../lib/layout";

const MINI: Array<{ kind: AppKind; x: number; y: number; rot: number }> = [
  { kind: "files", x: 240, y: 210, rot: -7 },
  { kind: "notes", x: 1090, y: 170, rot: 6 },
  { kind: "browse", x: 290, y: 560, rot: 5 },
  { kind: "new", x: 1100, y: 550, rot: -6 },
];

const WORD = ["p", "i", "l", "e"];

export function OutroScene() {
  const { sp, tw } = useFlow();

  return (
    <div className="scene outro">
      {MINI.map((m, i) => (
        <motion.div
          key={m.kind}
          className="outro-mini"
          style={{ transformOrigin: "50% 50%" }}
          initial={{ opacity: 0, x: m.x, y: m.y, rotate: m.rot, scale: 1 }}
          animate={{
            opacity: [0, 1, 0],
            x: 800 - 140,
            y: 166,
            rotate: [m.rot, m.rot * 0.4, 0],
            scale: [1, 1, 0.2],
          }}
          transition={{ delay: 0.35 + i * 0.07, duration: 1.2, times: [0, 0.3, 1], ease: EASE_IN_OUT }}
        >
          <WindowCard kind={m.kind} showIcon={false} />
        </motion.div>
      ))}

      <motion.div
        className="outro-stack"
        animate={{ scale: [1, 1.012, 1] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 2.4 }}
      >
        <div className="outro-icon-wrap">
          <motion.span
            className="outro-ring"
            initial={{ opacity: 0.55, scale: 1 }}
            animate={{ opacity: 0, scale: 2.3 }}
            transition={tw(1.1, 1.0, EASE_OUT)}
          />
          <motion.span
            className="outro-ring"
            initial={{ opacity: 0.45, scale: 1 }}
            animate={{ opacity: 0, scale: 2.8 }}
            transition={tw(1.2, 1.16, EASE_OUT)}
          />
          <motion.img
            className="outro-icon"
            src={asset("appicon-256.png")}
            alt=""
            initial={{ opacity: 0, scale: 0.4, y: 26, rotateY: 35 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotateY: 0 }}
            transition={sp("bouncy", 0.95)}
          />
        </div>

        <div className="outro-word">
          {WORD.map((ch, i) => (
            <span key={i} className="outro-letter-mask">
              <motion.span
                className="outro-letter"
                initial={{ y: "110%", opacity: 0, rotate: 8 }}
                animate={{ y: "0%", opacity: 1, rotate: 0 }}
                transition={sp("bouncy", 1.25 + i * 0.055)}
              >
                {ch}
              </motion.span>
            </span>
          ))}
        </div>

        <Chars text="把窗口摆整齐" className="outro-tagline" delay={1.65} stagger={0.05} />

        <motion.div
          className="outro-pill"
          initial={{ opacity: 0, y: 28, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={sp("bouncy", 2.05)}
        >
          <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.4 7.4 0 0 1 2-.27c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
          </svg>
          <span>github.com/akira1ce/pile</span>
        </motion.div>

        <motion.p
          className="outro-fine"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={tw(0.5, 2.4)}
        >
          免费开源 · macOS 26+ · 一颗 ⌥ 键
        </motion.p>
      </motion.div>

      <div className="deco-key deco-key--alt">
        <motion.span
          className="deco-ring"
          animate={{ scale: [0.7, 2.1], opacity: [0.45, 0] }}
          transition={{ duration: 1.1, repeat: Infinity, repeatDelay: 1.5, ease: "easeOut", delay: 2.6 }}
        />
        <motion.div
          animate={{ y: [0, 7, 0], scaleY: [1, 0.86, 1] }}
          transition={{ duration: 0.55, repeat: Infinity, repeatDelay: 2.05, ease: "easeInOut", delay: 2.4 }}
        >
          <Keycap label="⌥" size={78} />
        </motion.div>
      </div>
      <motion.div
        className="deco-key deco-key--a"
        animate={{ y: [0, -14, 0], rotate: [-6, -2, -6] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 2.2 }}
      >
        <Keycap label="⌘" size={56} />
      </motion.div>
      <motion.div
        className="deco-key deco-key--b"
        animate={{ y: [0, 12, 0], rotate: [5, 1, 5] }}
        transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut", delay: 2.4 }}
      >
        <Keycap label="T" size={56} />
      </motion.div>
      <motion.div
        className="deco-key deco-key--c"
        animate={{ y: [0, -10, 0], rotate: [4, -3, 4] }}
        transition={{ duration: 6.8, repeat: Infinity, ease: "easeInOut", delay: 2.6 }}
      >
        <Keycap label="⇧F" size={56} />
      </motion.div>
    </div>
  );
}
