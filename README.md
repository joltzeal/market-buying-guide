# 买菜小助手 (Market Buying Guide)

这是一个基于 Next.js 开发的移动端优先的买菜助手应用。它旨在帮助用户在超市或菜市场挑选最新鲜、最优质的食材。

## 功能特点

- **挑选指南**：提供蔬菜、水果、肉类、海鲜等多种食材的详细挑选建议。
- **图文对照**：通过“推荐购买”和“建议避免”的图片对比，直观展示如何挑选。
- **分类筛选**：支持按类别快速筛选食材。
- **实时搜索**：支持关键词搜索，快速找到目标食材。
- **响应式设计**：完美适配移动端和桌面端，提供流畅的用户体验。
- **现代化 UI**：采用清新的设计风格，支持深色模式。

## 技术栈

- **框架**: [Next.js 15](https://nextjs.org/) (App Router)
- **样式**: [Tailwind CSS v4](https://tailwindcss.com/)
- **图标**: [Lucide React](https://lucide.dev/)
- **语言**: TypeScript

## 本地运行

1. 克隆项目：
   ```bash
   git clone https://github.com/your-username/market-buying-guide.git
   cd market-buying-guide
   ```

2. 安装依赖：
   ```bash
   npm install
   # 或者
   pnpm install
   ```

3. 启动开发服务器：
   ```bash
   npm run dev
   # 或者
   pnpm dev
   ```

4. 打开浏览器访问 [http://localhost:3000](http://localhost:3000)。

## 部署

本项目可以直接部署到 [Vercel](https://vercel.com/)。

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fyour-username%2Fmarket-buying-guide)

## 数据来源

所有挑选建议和图片数据均存储在 `app/data.json` 中，方便维护和更新。

## 贡献

欢迎提交 Issue 或 Pull Request 来改进这个项目！

## 许可证

MIT
