# Larry Lai · AI Systems

线上地址为 https://larrygo4git.github.io/ai/ 。GitHub Pages 从 main 的根目录发布。请修改 portfolio/src 下的源代码，根目录的 index.html 和 assets 由构建生成。

在仓库根目录运行以下命令。首次检出后先运行 npm.cmd --prefix portfolio ci。

- npm.cmd --prefix portfolio run dev 启动开发服务器
- npm.cmd --prefix portfolio run lint 检查代码规范
- npm.cmd --prefix portfolio run build 检查类型并生成 portfolio/dist
- npm.cmd --prefix portfolio run preview 预览生产构建

## 更新线上版本

在仓库根目录用 PowerShell 执行以下命令。

~~~powershell
npm.cmd --prefix portfolio run build
if ($LASTEXITCODE -eq 0) {
  Copy-Item portfolio/dist/index.html,portfolio/dist/favicon.svg . -Force
  Copy-Item portfolio/dist/assets . -Recurse -Force
  git add portfolio index.html favicon.svg assets
  git status
}
~~~

核对文件后提交并推送 main。上次静态主页保留在提交 129b593 中。
