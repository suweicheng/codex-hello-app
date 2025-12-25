# Codex Hello App

一个简单的欢迎页面，输入名字即可获得问候，并自动记住你的名字。

## 功能
- 输入名字后点击“开始”，展示“你好，{名字}！现在时间：{本地时间}”。
- 名字会保存到 `localStorage`，下次打开自动填入并展示欢迎语。
- 为空时在页面内给出友好提示，无需弹窗。
- 简洁居中的布局，移动端也好看。

## 本地运行
1. 在项目根目录启动静态服务器：
   ```bash
   python -m http.server 8000
   ```
2. 浏览器访问 `http://localhost:8000`，即可看到页面。

> 提示：如需指定网卡，可添加 `--bind 127.0.0.1`。

## 部署到 GitHub Pages
1. 将仓库推送到 GitHub，并在仓库的 **Settings → Pages** 打开 Pages。
2. 在 **Source** 选择 `Deploy from a branch`，分支选择 `main`（或你的默认分支），目录选择 `/(root)`。
3. 保存设置后等待 GitHub 构建，随后即可通过给出的 Pages 链接访问 `index.html`。

## 文件结构
- `index.html`：页面结构。
- `styles.css`：样式。
- `app.js`：交互逻辑。
