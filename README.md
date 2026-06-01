# 小袁写给洋洋的回忆网站

一本慢慢翻开的电子回忆册。React + Vite + Tailwind CSS + framer-motion + lucide-react。

## 本地运行

```bash
npm install
npm run dev
```

终端会显示一个本地地址（默认 http://localhost:5173），用浏览器打开即可。

## 构建 / 预览

```bash
npm run build      # 产物输出到 dist/
npm run preview    # 本地预览构建结果
```

## 部署（Vercel / 腾讯云 EdgeOne Pages）

| 配置项 | 值 |
| --- | --- |
| Framework | Vite |
| Install command | `npm install` |
| Build command | `npm run build` |
| Output directory | `dist` |
| Root directory | `./` |

把项目推到 GitHub，平台上选对应仓库、按上表填写即可。每次 `git push` 会自动重新部署。

## 怎么换照片

1. 把照片放进 `public/images/`，文件名和 `public/images/放照片到这里.txt` 里列的一致。
2. 想加照片 / 改文件名 / 改说明：编辑 `src/data/content.js` 里的 `photoWall.photos`。
3. 缺图不会报错，会显示温柔的渐变占位图。

## 怎么换音乐

1. 把音乐放到 `public/music/background.mp3`。
2. 想换文件名：改 `src/data/content.js` 里的 `music.src`。

## 怎么改文案

几乎所有文字都集中在 **`src/data/content.js`**：首页、信件、时间线、卡片、纸条、长信、页脚……直接改字符串即可，不用动组件。

## 目录结构

```
src/
├── App.jsx              组合所有模块
├── main.jsx             入口
├── index.css            全局样式 / 字体 / 纸张质感
├── data/
│   └── content.js       全部文案（改这里就够了）
└── components/
    ├── Hero.jsx         首页
    ├── LetterModal.jsx  写给洋洋的话（弹窗）
    ├── Timeline.jsx     我们的时间线
    ├── HerLove.jsx      她的温柔
    ├── DailyMemories.jsx 那些没被写进时间线的小事
    ├── MyRegret.jsx     我的愧疚与反思
    ├── PhotoWall.jsx    照片墙
    ├── Promises.jsx     承诺纸条
    ├── LongLetter.jsx   写给洋洋的长信
    ├── Footer.jsx       页脚
    ├── MusicPlayer.jsx  右下角音乐播放器
    └── Reveal.jsx       通用滚动淡入 / 小节标题
```
