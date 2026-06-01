# 小袁写给洋洋的回忆网站（已修复项目结构）

## 本地运行

```bash
npm install
npm run dev
```

## 打包

```bash
npm run build
```

## Vercel 部署

直接把整个项目上传到 GitHub，然后在 Vercel 中导入该仓库即可。

Vercel 设置：
- Framework Preset: Vite
- Build Command: npm run build
- Output Directory: dist

## 替换照片

把照片放入：

```text
public/images/
```

文件名对应：

```text
first-meeting.jpg    — 第一次见面
tianjin-trip.jpg     — 天津旅行
one-hundred-days.jpg — 100天纪念日
graduation-photo.jpg — 洋洋毕业照
stitch-gifts.jpg     — 史迪仔和礼物
pingan-kou.jpg       — 平安扣
chat-memory.jpg      — 聊天里的温柔
exam-success.jpg     — 考研上岸
```

## 替换音乐

把音乐文件放入：

```text
public/music/background.mp3
```

没有音乐文件也不会影响网站运行。
