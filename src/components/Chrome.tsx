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

const GLYPH: Record<string, string> = {
  clock: "M8 3.2a4.8 4.8 0 1 0 0 9.6 4.8 4.8 0 0 0 0-9.6Zm.55 2.3v2.9l2.1 1.25-.55.92-2.65-1.6V5.5h1.1Z",
  apps: "M2.2 2.2h5.2v5.2H2.2V2.2Zm6.4 0h5.2v5.2H8.6V2.2Zm-6.4 6.4h5.2v5.2H2.2V8.6Zm6.4 0h5.2v5.2H8.6V8.6Z",
  desk: "M1.4 2.4h13.2v8.6H1.4V2.4Zm1.1 1.1v6.4h11V3.5h-11ZM4.4 12.8h7.2v1.1H4.4v-1.1Z",
  doc: "M4 1.4h5.2l3 3V14.6H4V1.4Zm1.1 1.1v11h6V5.1H8.5V2.5H5.1Z",
  down: "M7.45 1.8h1.1v6.3l2.1-2.1.78.78L7.95 10.6 4.47 6.78l.78-.78 2.1 2.1V1.8ZM2.6 12.6h10.8v1.1H2.6v-1.1Z",
  home: "M8 1.8 1.6 7.4l.74.84L8 3.3l5.66 4.94.74-.84L8 1.8ZM3.4 7.6v6.6h3.1V9.8h3v4.4h3.1V7.6H3.4Z",
  search: "M7 2a5 5 0 1 0 2.9 9.1l3 3 .85-.85-3-3A5 5 0 0 0 7 2Zm0 1.2a3.8 3.8 0 1 1 0 7.6 3.8 3.8 0 0 1 0-7.6Z",
  play: "M5 3.4v9.2L13 8 5 3.4Z",
  prev: "M3.2 3.4h1.4v9.2H3.2V3.4Zm2.6 4.6L12.8 3.4v9.2L5.8 8Z",
  next: "M11.4 3.4h1.4v9.2h-1.4V3.4ZM10.2 3.4v9.2L3.2 8l7-4.6Z",
  lock: "M8 1.5a3 3 0 0 0-3 3V6H4.2v8h7.6V6H11V4.5a3 3 0 0 0-3-3Zm-1.8 3a1.8 1.8 0 0 1 3.6 0V6H6.2V4.5Z",
  share: "M11.2 8.2H13V14H3V8.2h1.8V9.4H4.2v3.4h7.6V9.4h-.6V8.2ZM8.6 1.6l3 3-.86.86L8.6 3.32V9H7.4V3.32L5.26 5.46 4.4 4.6l3-3h1.2Z",
  plus: "M7.4 2.6h1.2v4.8h4.8v1.2H8.6v4.8H7.4V8.6H2.6V7.4h4.8V2.6Z",
  grid: "M2.4 2.4h3.2v3.2H2.4V2.4Zm8 0h3.2v3.2h-3.2V2.4ZM2.4 10.4h3.2v3.2H2.4v-3.2Zm8 0h3.2v3.2h-3.2v-3.2Z",
  list: "M2.4 3h11.2v1.2H2.4V3Zm0 3.9h11.2v1.2H2.4V6.9Zm0 3.9h11.2v1.2H2.4v-1.2Z",
  back: "M10.6 2.8 5.4 8l5.2 5.2-1 1L3.4 8l6.2-6.2 1 1Z",
  fwd: "M5.4 2.8 10.6 8l-5.2 5.2-1-1L9.6 8 4.4 3.8l1-1Z",
  sidebar: "M2 2.4h12v11.2H2V2.4Zm1.2 1.2v8.8h3.2V3.6H3.2Zm4.4 0v8.8h5.2V3.6H7.6Z",
};

function Glyph({ d, className = "" }: { d: string; className?: string }) {
  return (
    <svg className={`glyph ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

const FINDER_SIDE = [
  { label: "最近使用", glyph: "clock" },
  { label: "应用程序", glyph: "apps" },
  { label: "桌面", glyph: "desk" },
  { label: "文稿", glyph: "doc", active: true },
  { label: "下载", glyph: "down" },
];
const FINDER_TAGS = [
  { label: "工作", color: "#ff453a" },
  { label: "个人", color: "#ff9f0a" },
  { label: "灵感", color: "#0a84ff" },
];
const FINDER_ITEMS: Array<{ name: string; folder?: boolean; color?: string }> = [
  { name: "项目资料", folder: true },
  { name: "设计稿", folder: true },
  { name: "旅行照片", folder: true },
  { name: "素材库", folder: true },
  { name: "提案.pdf", color: "#ff453a" },
  { name: "预算表.numbers", color: "#30d158" },
  { name: "排期.md", color: "#5e5ce6" },
  { name: "图标.svg", color: "#ff9f0a" },
  { name: "会议记录", folder: true },
  { name: "需求文档.docx", color: "#0a84ff" },
  { name: "截图.png", color: "#64d2ff" },
  { name: "发布清单.txt", color: "#8e8e93" },
];

function FinderBody() {
  return (
    <div className="wb wb-files">
      <div className="f-side">
        <b>个人收藏</b>
        {FINDER_SIDE.map((s) => (
          <span key={s.label} className={s.active ? "on" : undefined}>
            <Glyph d={GLYPH[s.glyph]} />
            {s.label}
          </span>
        ))}
        <b>标签</b>
        {FINDER_TAGS.map((t) => (
          <span key={t.label}>
            <i className="tag-dot" style={{ background: t.color }} />
            {t.label}
          </span>
        ))}
      </div>
      <div className="f-main">
        <div className="f-bar">
          <Glyph d={GLYPH.back} className="dim" />
          <Glyph d={GLYPH.fwd} className="dim" />
          <strong>文稿</strong>
          <span className="f-bar-spacer" />
          <Glyph d={GLYPH.grid} />
          <Glyph d={GLYPH.list} className="dim" />
          <span className="f-search">搜索</span>
        </div>
        <div className="f-grid">
          {FINDER_ITEMS.map((it) => (
            <div className="f-item" key={it.name}>
              {it.folder ? (
                <svg className="f-icon" viewBox="0 0 48 40" aria-hidden="true">
                  <path d="M3 7a4 4 0 0 1 4-4h11.2l3.8 3.8H41a4 4 0 0 1 4 4V33a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7Z" fill="#5aa9f2" />
                  <path d="M3 11.5A4 4 0 0 1 7 7.5h34a4 4 0 0 1 4 4V33a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V11.5Z" fill="#8cc6fb" />
                </svg>
              ) : (
                <svg className="f-icon f-doc" viewBox="0 0 40 48" aria-hidden="true">
                  <path d="M5 2h19.5L34 11.5V46H5V2Z" fill="#fff" stroke="rgba(12,12,14,.16)" />
                  <path d="M24.5 2 34 11.5h-9.5V2Z" fill="#e8e8ec" />
                  <rect x="10" y="20" width="20" height="4" rx="1.4" fill={it.color} />
                  <rect x="10" y="28" width="16" height="3" rx="1.2" fill="rgba(12,12,14,.18)" />
                  <rect x="10" y="35" width="11" height="3" rx="1.2" fill="rgba(12,12,14,.12)" />
                </svg>
              )}
              <span>{it.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const MUSIC_SIDE = [
  { label: "现在就听", glyph: "home", active: true },
  { label: "浏览", glyph: "grid" },
  { label: "广播", glyph: "play" },
  { label: "搜索", glyph: "search" },
];
const MUSIC_PLAYLISTS = ["深夜写歌", "通勤路上", "专注时刻", "跑步节拍", "周末慢摇"];
const ALBUMS = [
  { title: "海岸线", artist: "林间乐队", bg: "radial-gradient(circle at 72% 28%, #ffe08a 0 13%, transparent 14%), linear-gradient(155deg, #0d3b66 0%, #3fa7d6 52%, #f6c28b 100%)" },
  { title: "午夜电台", artist: "陈屿", bg: "radial-gradient(circle at 30% 70%, #ff6b81 0 16%, transparent 17%), linear-gradient(140deg, #1b1b3a, #4b2d7f 60%, #ff9a8b)" },
  { title: "晴天以前", artist: "白昼计划", bg: "radial-gradient(circle at 50% 38%, #fff2b2 0 18%, transparent 19%), linear-gradient(180deg, #63b3ed, #c3f0ff 55%, #f7f2d8)" },
  { title: "低空飞行", artist: "云层", bg: "linear-gradient(200deg, #0f2027, #2c5364 55%, #7dd3fc)" },
  { title: "月色", artist: "苏禾", bg: "radial-gradient(circle at 68% 30%, #f8fafc 0 12%, transparent 13%), linear-gradient(170deg, #141e30, #243b55)" },
  { title: "慢船", artist: "橘子海", bg: "radial-gradient(circle at 28% 30%, #ffb347 0 15%, transparent 16%), linear-gradient(160deg, #8e3b46, #d76d77 50%, #ffaf7b)" },
];

function MusicBody() {
  return (
    <div className="wb wb-music">
      <div className="m-top">
        <div className="m-side">
          <b>Apple Music</b>
          {MUSIC_SIDE.map((s) => (
            <span key={s.label} className={s.active ? "on" : undefined}>
              <Glyph d={GLYPH[s.glyph]} />
              {s.label}
            </span>
          ))}
          <b>播放列表</b>
          {MUSIC_PLAYLISTS.map((p) => (
            <span key={p}>
              <Glyph d={GLYPH.list} />
              {p}
            </span>
          ))}
        </div>
        <div className="m-main">
          <div className="m-head">
            <h4>现在就听</h4>
            <span>最近播放</span>
          </div>
          <div className="m-grid">
            {ALBUMS.map((a) => (
              <div className="m-album" key={a.title}>
                <i style={{ background: a.bg }} />
                <strong>{a.title}</strong>
                <span>{a.artist}</span>
              </div>
            ))}
          </div>
          <div className="m-recent">
            <b>最近播放</b>
            {ALBUMS.slice(0, 4).map((a) => (
              <span key={a.title}>
                <i style={{ background: a.bg }} />
                {a.title}
                <em>{a.artist}</em>
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="m-player">
        <i style={{ background: ALBUMS[0].bg }} />
        <div className="m-now">
          <strong>海岸线</strong>
          <span>林间乐队 — 潮汐</span>
          <div className="m-prog"><i /></div>
        </div>
        <div className="m-ctl">
          <Glyph d={GLYPH.prev} />
          <span className="play"><Glyph d={GLYPH.play} /></span>
          <Glyph d={GLYPH.next} />
        </div>
        <div className="m-vol"><i /></div>
      </div>
    </div>
  );
}

const ARTICLES = [
  { title: "湖畔露营指南", bg: "linear-gradient(150deg, #2f855a, #9ae6b4)" },
  { title: "秋日徒步路线", bg: "linear-gradient(150deg, #c05621, #fbd38d)" },
  { title: "轻装出行清单", bg: "linear-gradient(150deg, #2b6cb0, #90cdf4)" },
];

function SafariBody() {
  return (
    <div className="wb wb-browse">
      <div className="s-bar">
        <Glyph d={GLYPH.sidebar} className="dim" />
        <Glyph d={GLYPH.back} className="dim" />
        <Glyph d={GLYPH.fwd} className="dim" />
        <span className="s-pill">
          <Glyph d={GLYPH.lock} />
          pile.app
        </span>
        <Glyph d={GLYPH.share} className="dim" />
        <Glyph d={GLYPH.plus} className="dim" />
      </div>
      <div className="s-page">
        <div className="s-hero">
          <img src={asset("wall.jpg")} alt="" />
          <div className="s-hero-shade" />
          <div className="s-nav">
            <b>湖畔志</b>
            <span>旅行</span>
            <span>摄影</span>
            <span>路线</span>
          </div>
          <div className="s-hero-copy">
            <h3>去湖边，待一会儿</h3>
            <p>秋日的山野与湖面，附三条周末路线。</p>
            <em>查看路线</em>
          </div>
        </div>
        <div className="s-cards">
          {ARTICLES.map((a) => (
            <div className="s-card" key={a.title}>
              <i className="s-thumb" style={{ background: a.bg }} />
              <strong>{a.title}</strong>
              <span>湖畔志 · 3 分钟阅读</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Body({ kind }: { kind: AppKind }) {
  if (kind === "files") return <FinderBody />;
  if (kind === "notes") return <MusicBody />;
  return <SafariBody />;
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
