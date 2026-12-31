export const asset = (name: string) => `${import.meta.env.BASE_URL}${name}`;

export const DESK = { w: 1200, h: 660 };
export const MENUBAR_H = 28;
export const COL_GAP = 12;
export const COL_TOP = 44;
export const COL_H = 600;
export const TABBAR_H = 34;

export type AppKind = "files" | "notes" | "browse" | "new";

export const WIN_TITLES: Record<AppKind, string> = {
  files: "文件",
  notes: "音乐",
  browse: "浏览",
  new: "新窗口",
};

export const APP_ICONS: Record<AppKind, string> = {
  files: "finder.png",
  notes: "music.png",
  browse: "safari.png",
  new: "chrome.png",
};

export interface Frame {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface CanvasColumn {
  id: string;
  keys: AppKind[];
  activeKey: AppKind;
  widthRatio: number;
}

export interface TabBarSpec {
  colId: string;
  x: number;
  y: number;
  w: number;
  h: number;
  keys: AppKind[];
  activeKey: AppKind;
}

export function centerFrame(w: number, h: number): Frame {
  return {
    x: Math.round((DESK.w - w) / 2),
    y: Math.round(MENUBAR_H + (DESK.h - MENUBAR_H - h) / 2),
    w,
    h,
  };
}

export function layoutColumns(columns: CanvasColumn[], activeKey: AppKind) {
  const widths = columns.map((c) => Math.round(DESK.w * c.widthRatio));
  const slots: number[] = [];
  let cursor = 0;
  columns.forEach((c, i) => {
    slots[i] = cursor;
    cursor += widths[i] + COL_GAP;
  });
  let activeIndex = columns.findIndex((c) => c.keys.includes(activeKey));
  if (activeIndex < 0) activeIndex = 0;
  const cameraX = slots[activeIndex] + widths[activeIndex] / 2 - DESK.w / 2;
  const frames = {} as Record<AppKind, Frame>;
  const z = {} as Record<AppKind, number>;
  const tabbars: TabBarSpec[] = [];
  columns.forEach((c, i) => {
    const x = Math.round(slots[i] - cameraX);
    const isGroup = c.keys.length > 1;
    const inset = isGroup ? TABBAR_H : 0;
    const frame: Frame = { x, y: COL_TOP + inset, w: widths[i], h: COL_H - inset };
    c.keys.forEach((k) => {
      frames[k] = frame;
      z[k] = k === activeKey ? 40 : k === c.activeKey ? 12 + i * 4 + 2 : 10 + i * 4;
    });
    if (isGroup) {
      tabbars.push({
        colId: c.id,
        x: x + 2,
        y: COL_TOP + 2,
        w: widths[i] - 4,
        h: TABBAR_H - 4,
        keys: c.keys,
        activeKey: c.activeKey,
      });
    }
  });
  return { frames, z, tabbars, activeIndex, widths, cameraX };
}
