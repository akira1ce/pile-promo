import type { CSSProperties, ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EASE_OUT, useFlow } from "../lib/flow";
import { APP_ICONS, WIN_TITLES, asset, type AppKind } from "../lib/layout";

export function Desktop({ children, style }: { children?: ReactNode; style?: CSSProperties }) {
  return (
    <div className="desktop" style={style}>
      <div className="desk-wall" />
      <div className="menubar">
        <span className="mb-brand">
          <img src={asset("appicon-256.png")} alt="" />
          <b>pile</b>
        </span>
        <span className="mb-item">文件</span>
        <span className="mb-item">编辑</span>
        <span className="mb-item">窗口</span>
        <span className="mb-item">标签</span>
        <span className="mb-item">视图</span>
        <span className="mb-grow" />
        <span className="mb-status">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M4 10a12 12 0 0 1 16 0M7 13.5a7.5 7.5 0 0 1 10 0M10 17a3 3 0 0 1 4 0" />
          </svg>
          <span className="mb-battery" />
          <span>周三 9:41</span>
        </span>
      </div>
      {children}
    </div>
  );
}

function Body({ kind }: { kind: AppKind }) {
  if (kind === "files") {
    return (
      <div className="wb wb-files">
        <div className="wb-side">
          <span className="on" />
          <span />
          <span />
          <span />
        </div>
        <div className="wb-list">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i}>
              <i />
              <b />
            </span>
          ))}
        </div>
      </div>
    );
  }
  if (kind === "browse") {
    return (
      <div className="wb wb-browse">
        <div className="wb-tools">
          <i />
          <i />
          <span className="wb-addr" />
        </div>
        <div className="wb-hero" />
        <div className="wb-cards">
          <span />
          <span />
          <span />
        </div>
      </div>
    );
  }
  return (
    <div className="wb wb-notes">
      <span className="wb-nt" />
      <span className="wb-line" style={{ width: "92%" }} />
      <span className="wb-line" style={{ width: "84%" }} />
      <span className="wb-line" style={{ width: "88%" }} />
      <span className="wb-line" style={{ width: "64%" }} />
      <span className="wb-line" style={{ width: "90%" }} />
      <span className="wb-line" style={{ width: "76%" }} />
      <span className="wb-line" style={{ width: "86%" }} />
    </div>
  );
}

export function WindowCard({
  kind,
  title,
  focused = false,
  showIcon = true,
}: {
  kind: AppKind;
  title?: string;
  focused?: boolean;
  showIcon?: boolean;
}) {
  return (
    <div className={`win win--${kind}${focused ? " is-focused" : ""}`}>
      <div className="win-bar">
        <span className="lights">
          <i />
          <i />
          <i />
        </span>
        {showIcon && <img className="win-appicon" src={asset(APP_ICONS[kind])} alt="" />}
        <span className="win-title">{title ?? WIN_TITLES[kind]}</span>
      </div>
      <div className="win-body-area">
        <AnimatePresence initial={false}>
          <motion.div
            key={kind}
            className="win-body-motion"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.24, ease: EASE_OUT }}
          >
            <Body kind={kind} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export function Keycap({
  label,
  size = 40,
  pressed = false,
  className = "",
  style,
}: {
  label: string;
  size?: number;
  pressed?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const { sp } = useFlow();
  return (
    <motion.span
      className={`keycap ${className}`}
      style={{
        fontSize: Math.round(size * 0.46),
        minWidth: Math.round(size * 1.5),
        height: size,
        borderRadius: Math.max(9, Math.round(size * 0.26)),
        padding: `0 ${Math.round(size * 0.2)}px`,
        ...style,
      }}
      animate={{ y: pressed ? size * 0.09 : 0, scaleY: pressed ? 0.86 : 1 }}
      transition={sp("snap")}
    >
      {label}
    </motion.span>
  );
}

export function Chars({
  text,
  className = "",
  delay = 0,
  stagger = 0.045,
  style,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  style?: CSSProperties;
}) {
  const { sp } = useFlow();
  return (
    <span className={`chars ${className}`} style={style} aria-label={text}>
      {[...text].map((ch, i) => (
        <span className="char-mask" key={i} aria-hidden="true">
          <motion.span
            className="char"
            initial={{ y: "118%", rotate: 6, opacity: 0 }}
            animate={{ y: "0%", rotate: 0, opacity: 1 }}
            transition={sp("snap", delay + i * stagger)}
          >
            {ch === " " ? " " : ch}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function Hud({
  keys,
  label,
  show,
  stamp,
  bottom = 6,
}: {
  keys: string[];
  label: string;
  show: boolean;
  stamp: number | string;
  bottom?: number;
}) {
  const { sp, speed } = useFlow();
  return (
    <div className="hud-anchor" style={{ bottom }}>
      <AnimatePresence mode="wait">
        {show && (
          <motion.div
            key={stamp}
            className="hud"
            initial={{ opacity: 0, y: 24, scale: 0.86 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.94, transition: { duration: 0.12 / speed } }}
            transition={sp("bouncy")}
          >
            {keys.map((k, i) => (
              <span className="hud-keywrap" key={i}>
                {i > 0 && <span className="hud-plus">+</span>}
                <motion.kbd
                  className="hud-key"
                  animate={{ scaleY: [1, 0.78, 1], y: [0, 5, 0] }}
                  transition={{ duration: 0.3 / speed, times: [0, 0.35, 1], ease: "easeOut", delay: (0.05 + i * 0.04) / speed }}
                >
                  {k}
                </motion.kbd>
              </span>
            ))}
            <span className="hud-label">{label}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ChapterHeader({ no, title, sub }: { no: string; title: string; sub: string }) {
  const { sp, tw } = useFlow();
  return (
    <div className="chapter">
      <div className="chapter-left">
        <motion.div
          className="chapter-no"
          initial={{ opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={sp("snap", 0.05)}
        >
          {no}
        </motion.div>
        <Chars text={title} className="chapter-title" delay={0.08} stagger={0.04} />
      </div>
      <motion.div
        className="chapter-sub"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={tw(0.5, 0.3)}
      >
        {sub}
      </motion.div>
    </div>
  );
}

export function Background() {
  return (
    <div className="bg">
      <motion.div
        className="bg-dots"
        animate={{ backgroundPosition: ["0px 0px", "28px 56px"] }}
        transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="bg-glow bg-glow--a"
        animate={{ x: [0, 90, -30, 0], y: [0, -50, 30, 0], scale: [1, 1.18, 0.94, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="bg-glow bg-glow--b"
        animate={{ x: [0, -80, 40, 0], y: [0, 50, -30, 0], scale: [1, 0.9, 1.15, 1] }}
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="bg-vignette" />
    </div>
  );
}
