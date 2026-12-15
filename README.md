# 卡比兽的湖畔慢游 · Snorlax #0143

> 慢一点，也没关系。吃饱 400 公斤树果，睡够一下午，骑上小红车去湖边吹吹风。

![卡比兽的湖畔慢游主视觉](assets/images/hero-cycling.jpg)

[![GitHub Pages](https://img.shields.io/badge/Live-iblackrabbit.github.io-2a5d76?style=flat-square&logo=githubpages)](https://iblackrabbit.github.io/)
[![Static Site](https://img.shields.io/badge/Build-Zero%20Dependency-589f61?style=flat-square)](index.html)

**线上访问：[https://iblackrabbit.github.io/](https://iblackrabbit.github.io/)**

---

## 项目简介

本项目是 `iblackrabbit.github.io` 的个人主题主页，以 **卡比兽（Snorlax #0143）的晴空湖畔慢生活** 为灵感，使用纯静态 HTML / CSS / JavaScript 构建，无前端框架与构建工具依赖，所有插画与矢量素材均自托管于仓库内，开箱即用支持 GitHub Pages 直出部署。

---

## 主要功能与板块

### 1. 晴空湖畔主视觉与导航体验
- **双模式主题切换**：支持 **晴空模式（Day）** 与 **晚风模式（Dusk）**，基于 CSS Custom Properties 切换配色并将偏好持久化至 `localStorage`。
- **小红车阅读进度条**：页面顶部随滚动进度移动的红色小单车（🚲）进度指示器，搭配毛玻璃吸顶导航栏与基于 `IntersectionObserver` 的当前章节高亮。
- **全局音效开关**：一键开启或静音全部 Web Audio 互动音效。

### 2. 投喂互动小屋（Interactive Sanctuary）
- **手绘可交互 SVG 卡比兽**：支持呼吸动画、点击或键盘触发揉肚皮的弹性回弹（squish）、漂浮粒子与食物飞入动效，以及 5 种情绪状态（`sleeping` / `awake` / `munching` / `happy` / `full`）与多套表情切换。
- **400 kg 每日美食进度与亲密度**：可投喂橙橙果（+40 kg）、湖畔红苹果（+60 kg）、文柚果（+80 kg）、特大饭团（+120 kg），支持一键重置今日食量，进度与亲密度均自动保存至本地存储。
- **Web Audio API 实时音频合成**：无需额外音频文件，纯代码合成 **宝可梦之笛旋律**、咀嚼音效、揉肚皮弹跳音效、400 kg 达标庆祝和弦与午睡摇篮曲。

### 3. `#0143` 图鉴档案（Pokédex Bento Dossier）
- **基础体征与特性切换**：展示全国图鉴 `#0143` 档案，支持交互切换「免疫」「厚脂肪」「贪吃鬼（隐藏特性）」说明。
- **种族值可视化**：滚动进入视口后自动播放 HP 160 / ATK 110 / DEF 65 / SPA 65 / SPD 110 / SPE 30（总和 BST 540）进度条动画。
- **进化脉络与冷知识翻页卡**：支持切换查看小卡比兽（`#0446`）、卡比兽（`#0143`）与超极巨卡比兽档案，以及 8 条卡比兽冷知识顺序/随机浏览。

### 4. 慢生活画廊（Slow-Life Gallery）
- 收录 4 幅统一风格的原创湖畔场景插画（晴空骑行、树荫午睡、树果野餐、木栈桥日落）。
- 内置全屏 **Lightbox** 大图浏览器，支持点击遮罩关闭及键盘 `←`、`→`、`Esc` 快捷操作。

### 5. 24 小时湖畔作息（Live 24-Hour Routine）
- 根据访问者本地时间划分 6 个日常时段，实时显示当前时间并每分钟自动刷新高亮当前活动。
- 支持点击任意时段卡片，预览该时段卡比兽的湖畔日常与心情状态。

---

## 技术特点

- **纯静态零构建依赖**：原生 HTML5 + CSS3 + ES6 JavaScript，无需 Node.js、打包器或外部前端框架即可运行。
- **自托管视觉资产**：全部场景插画与 SVG 图标均位于 `assets/` 目录，避免外部图床失效；字体采用 Google Fonts（`Fredoka`、`Noto Sans SC`、`JetBrains Mono`）并提供系统字体降级方案。
- **无障碍与响应式**：桌面端与移动端自适应布局，包含语义化标签、ARIA 状态标注、键盘交互及全屏对话框支持。

---

## 目录结构

```text
.
├── index.html                           # 页面主结构（含内联可交互 SVG 卡比兽）
├── README.md                            # 项目说明文档
├── .nojekyll                            # 禁用 GitHub Pages 的 Jekyll 构建，直接输出静态资源
├── _config.yml                          # 历史遗留 Jekyll 配置文件（已被 .nojekyll 跳过）
└── assets/
    ├── favicon.svg                      # 站点与导航栏矢量图标
    ├── css/
    │   └── styles.css                   # 双主题设计令牌、响应式布局与动画样式
    ├── js/
    │   └── app.js                       # 互动状态机、Web Audio 合成、图鉴/画廊/作息逻辑
    └── images/
        ├── hero-cycling.jpg             # 晴空湖畔骑小红车主视觉插画
        ├── scene-nap.jpg                # 三叶草草地树荫午睡插画
        ├── scene-feast.jpg              # 400 kg 湖畔树果野餐会插画
        ├── scene-sunset-flute.jpg       # 木栈桥日落与宝可梦之笛插画
        └── snorlax-avatar.jpg           # 图鉴档案卡比兽头像
```

---

## 本地预览

克隆仓库后，可使用任意静态文件服务器启动本地预览：

```bash
git clone https://github.com/iblackrabbit/iblackrabbit.github.io.git
cd iblackrabbit.github.io

# 方式一：使用 Python 3 内置 HTTP 服务
python3 -m http.server 8080
```

随后在浏览器打开 `http://localhost:8080` 即可预览（也可使用 `npx serve .` 或直接用浏览器打开 `index.html`）。

---

## 部署说明

本仓库已启用 **GitHub Pages**，默认监听 `master` 分支根目录并配合 `.nojekyll` 直接发布静态文件。推送或合并至 `master` 分支后，站点将自动更新至：

- [https://iblackrabbit.github.io/](https://iblackrabbit.github.io/)

---

## 版权声明

Pokémon / Snorlax 相关角色与设定版权归原版权方（The Pokémon Company / Nintendo / Game Freak / Creatures）所有。本项目仅作为个人主题展示与前端互动体验使用。
