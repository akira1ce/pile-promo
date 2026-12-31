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
  cloud: "M5 12.5h6.6a2.5 2.5 0 0 0 .5-4.95A3.6 3.6 0 0 0 5.1 7.2 2.65 2.65 0 0 0 5 12.5Z",
  home: "M8 1.8 1.6 7.4l.74.84L8 3.3l5.66 4.94.74-.84L8 1.8ZM3.4 7.6v6.6h3.1V9.8h3v4.4h3.1V7.6H3.4Z",
  search: "M7 2a5 5 0 1 0 2.9 9.1l3 3 .85-.85-3-3A5 5 0 0 0 7 2Zm0 1.2a3.8 3.8 0 1 1 0 7.6 3.8 3.8 0 0 1 0-7.6Z",
  play: "M5.2 3.6v8.8L12.6 8 5.2 3.6Z",
  prev: "M3.4 3.6h1.3v8.8H3.4V3.6Zm2.4 4.4L12.6 3.6v8.8L5.8 8Z",
  next: "M11.3 3.6h1.3v8.8h-1.3V3.6ZM10 3.6v8.8L3.4 8 10 3.6Z",
  lock: "M8 1.5a3 3 0 0 0-3 3V6H4.2v8h7.6V6H11V4.5a3 3 0 0 0-3-3Zm-1.8 3a1.8 1.8 0 0 1 3.6 0V6H6.2V4.5Z",
  share: "M11.2 8.2H13V14H3V8.2h1.8V9.4H4.2v3.4h7.6V9.4h-.6V8.2ZM8.6 1.6l3 3-.86.86L8.6 3.32V9H7.4V3.32L5.26 5.46 4.4 4.6l3-3h1.2Z",
  plus: "M7.4 2.6h1.2v4.8h4.8v1.2H8.6v4.8H7.4V8.6H2.6V7.4h4.8V2.6Z",
  grid: "M2.4 2.4h3.2v3.2H2.4V2.4Zm8 0h3.2v3.2h-3.2V2.4ZM2.4 10.4h3.2v3.2H2.4v-3.2Zm8 0h3.2v3.2h-3.2v-3.2Z",
  list: "M2.4 3h11.2v1.2H2.4V3Zm0 3.9h11.2v1.2H2.4V6.9Zm0 3.9h11.2v1.2H2.4v-1.2Z",
  cols: "M2.2 2.4h11.6v11.2H2.2V2.4Zm1.2 1.2v8.8h2.8V3.6H3.4Zm4 0v8.8h2.8V3.6H7.4Zm4 0v8.8h1.2V3.6h-1.2Z",
  back: "M10.6 2.8 5.4 8l5.2 5.2-1 1L3.4 8l6.2-6.2 1 1Z",
  fwd: "M5.4 2.8 10.6 8l-5.2 5.2-1-1L9.6 8 4.4 3.8l1-1Z",
  sidebar: "M2 2.4h12v11.2H2V2.4Zm1.2 1.2v8.8h3.2V3.6H3.2Zm4.4 0v8.8h5.2V3.6H7.6Z",
  albums: "M2 4.6h8.4v8.4H2V4.6Zm1.1 1.1v6.2h6.2V5.7H3.1ZM12 3h1.3v9.5H4.6v-1.3H12V3Z",
  music: "M12.6 2v8.3a2 2 0 1 1-1.1-1.8V3.7L6.1 5v6.2a2 2 0 1 1-1.1-1.8V4L12.6 2Z",
  volume: "M2.5 6h2.4L8 3.6v8.8L4.9 10H2.5V6Zm7.2 1a2.5 2.5 0 0 1 0 2l.9.45a3.6 3.6 0 0 0 0-2.9l-.9.45Z",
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
const FINDER_ITEMS: Array<{ name: string; folder?: boolean; color?: string; selected?: boolean }> = [
  { name: "项目资料", folder: true },
  { name: "设计稿", folder: true, selected: true },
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
        <b>位置</b>
        <span>
          <Glyph d={GLYPH.cloud} />
          iCloud 云盘
        </span>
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
          <span className="f-seg">
            <Glyph d={GLYPH.grid} className="on" />
            <Glyph d={GLYPH.list} />
            <Glyph d={GLYPH.cols} />
          </span>
          <span className="f-search">
            <Glyph d={GLYPH.search} />
            搜索
          </span>
        </div>
        <div className="f-grid">
          {FINDER_ITEMS.map((it) => (
            <div className={`f-item${it.selected ? " is-selected" : ""}`} key={it.name}>
              {it.folder ? (
                <svg className="f-icon" viewBox="0 0 48 40" aria-hidden="true">
                  <path d="M3 7a4 4 0 0 1 4-4h11.2l3.8 3.8H41a4 4 0 0 1 4 4V33a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7Z" fill="#58a6f0" />
                  <path d="M3 11.5A4 4 0 0 1 7 7.5h34a4 4 0 0 1 4 4V33a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V11.5Z" fill="#8fc9fb" />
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
];
const MUSIC_LIBRARY = [
  { label: "最近添加", glyph: "clock" },
  { label: "专辑", glyph: "albums" },
  { label: "歌曲", glyph: "music" },
];
const MUSIC_PLAYLISTS = ["深夜写歌", "通勤路上", "专注时刻", "周末慢摇"];
const ALBUMS: Array<{ title: string; artist: string; photo?: string; ink?: string }> = [
  { title: "海岸线", artist: "林间乐队", photo: "50% 76%", ink: "#ffffff" },
  { title: "午夜电台", artist: "陈屿", ink: "#ffd9b8" },
  { title: "晴天以前", artist: "白昼计划", photo: "50% 12%", ink: "#2a2a26" },
  { title: "低空飞行", artist: "云层", photo: "50% 48%", ink: "#ffffff" },
  { title: "月色", artist: "苏禾", ink: "#ebe6d8" },
  { title: "慢船", artist: "橘子海", ink: "#f6e7d3" },
];

function AlbumArt({ i, compact = false }: { i: number; compact?: boolean }) {
  const a = ALBUMS[i];
  return (
    <div className={`m-art m-art--${i}`}>
      {a.photo && <img src={asset("wall.jpg")} alt="" style={{ objectPosition: a.photo }} />}
      {!compact && (
        <span className="m-art-title" style={{ color: a.ink }}>
          {a.title}
        </span>
      )}
    </div>
  );
}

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
          <b>资料库</b>
          {MUSIC_LIBRARY.map((s) => (
            <span key={s.label}>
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
            {ALBUMS.map((a, i) => (
              <div className="m-album" key={a.title}>
                <AlbumArt i={i} />
                <strong>{a.title}</strong>
                <span>{a.artist}</span>
              </div>
            ))}
          </div>
          <div className="m-recent">
            <b>最近添加</b>
            {ALBUMS.slice(0, 4).map((a, i) => (
              <span key={a.title}>
                <AlbumArt i={i} compact />
                <strong>{a.title}</strong>
                <em>{a.artist}</em>
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="m-player">
        <AlbumArt i={0} compact />
        <div className="m-now">
          <strong>海岸线</strong>
          <span>林间乐队</span>
        </div>
        <div className="m-ctl">
          <div className="m-ctl-btns">
            <Glyph d={GLYPH.prev} />
            <span className="play">
              <Glyph d={GLYPH.play} />
            </span>
            <Glyph d={GLYPH.next} />
          </div>
          <div className="m-progress">
            <span>2:14</span>
            <div className="m-prog"><i /></div>
            <span>-3:48</span>
          </div>
        </div>
        <div className="m-vol">
          <Glyph d={GLYPH.volume} />
          <div className="m-volbar"><i /></div>
        </div>
      </div>
    </div>
  );
}

const ARTICLES = ["湖边的三种写法", "一壶茶的工夫", "路线与营地清单"];

function SafariBody() {
  return (
    <div className="wb wb-browse">
      <div className="s-bar">
        <Glyph d={GLYPH.sidebar} className="dim" />
        <Glyph d={GLYPH.back} className="dim" />
        <Glyph d={GLYPH.fwd} className="dim" />
        <span className="s-pill">
          <Glyph d={GLYPH.lock} />
          shanye.cn/essay/autumn-lake
        </span>
        <Glyph d={GLYPH.share} className="dim" />
        <Glyph d={GLYPH.plus} className="dim" />
      </div>
      <div className="s-page">
        <div className="s-masthead">
          <b>山野志</b>
          <span>专栏</span>
          <span>摄影</span>
          <span>路线</span>
          <span>订阅</span>
        </div>
        <article className="s-article">
          <div className="s-copy">
            <span className="s-kicker">秋日特辑 · 第 12 期</span>
            <h3>去湖边，<br />待一会儿</h3>
            <p className="s-meta">文 / 林晚　摄影 / 周野　2024 年 10 月 12 日</p>
            <p>十月中旬，山里的叶子还没落尽。清晨六点，湖面起了一层薄雾，远处的雪线一点一点亮起来。我们在岸边支起炉子，烧水，等一壶茶慢慢开了，才觉得这一趟值得。</p>
            <p>这条路线从镇上出发大约四十分钟车程，最后一段土路不太好走，但底盘不低的车都能上去。湖边的营地不多，最好提前一周预约。</p>
            <em className="s-more">继续阅读 →</em>
          </div>
          <figure className="s-figure">
            <img src={asset("wall.jpg")} alt="" />
            <figcaption>十月的清晨，湖面还没有完全醒来。　摄影 / 周野</figcaption>
          </figure>
        </article>
        <div className="s-more-row">
          {ARTICLES.map((t) => (
            <span key={t}>
              {t}
              <i>→</i>
            </span>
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
