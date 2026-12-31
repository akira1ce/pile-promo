# pile 宣传动画（Web-Motion）

纯 Web 动画模拟（React + Motion），直接在浏览器里看效果。素材来自 `site/assets`（已复制到 `public/`）。

## 运行

```bash
cd promo
npm install
npm run dev
```

打开 http://127.0.0.1:5199 。`npm run build && npm run preview` 跑构建版。

## 操作

- 自动播放 7 个章节（约 50 秒）：钩子 → 居中预设 → 滚动列画布 → 列宽 → 标签组 → 窗口切换器 → 收尾
- `空格` / `R` 重播，`1–7` 跳章节，`←` / `→` 上一章 / 下一章，`F` 全屏，`M` 开关按键音效
- 底部进度条可点击分段跳转；`0.5× 慢放` 看手感（切换速度会从当前章节开头重播）
- URL 参数：`?scene=3` 从第 3 章开始，`?speed=0.5`

## 文件

- `src/App.tsx`：播放器外壳、章节时间线、底部控制栏
- `src/scenes/*.tsx`：七个场景各自的编排与时间点
- `src/components/Chrome.tsx`：桌面/窗口/键帽/文字拆分/HUD/章节标题/背景等共用组件
- `src/lib/flow.ts`：弹簧与缓动（随播放速度缩放）、定时器 hook
- `src/lib/layout.ts`：画布列布局计算（与官网 demo 同一套公式）
- `src/lib/sfx.ts`：WebAudio 合成的按键/转场音效
