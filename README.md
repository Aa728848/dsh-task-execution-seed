# dsh-task-execution-seed

`@eddyskywalker/dsh-chatgpt-subscription` 的可选扩展，为「任务执行示范」开关提供运行时激活。单独安装即启用；不安装时主插件仍可正常使用，只在设置页的「任务执行示范」入口显示「下载」。

## 安装

在 DSH 的「插件」页添加本仓库，或使用 GitHub Release 的 TGZ 安装。安装并加载本扩展后，主插件设置页里的「下载」会变成「配置」。

- GitHub: https://github.com/Aa728848/dsh-task-execution-seed
- Release: https://github.com/Aa728848/dsh-task-execution-seed/releases/latest

## 使用

先安装 `@eddyskywalker/dsh-chatgpt-subscription`（>= 1.49.0），再安装本扩展并在 DSH 插件页启用。本扩展没有自己的设置页；开关和说明位于主插件的「运行增强 → 任务执行示范 → 配置」二级页，页面底部有「卸载扩展」（调用宿主 `pluginManager.removeBundle`），卸载成功后入口恢复为「下载」。

## 开发

本目录是独立包，可直接复制为 GitHub 仓库发布：`package.json` 的 `dsh.bundle.patch` 指向 `cordis.patch.yml`，入口 `index.js` 调用主插件导出的 `activateTaskExecutionSeedExtension()` 与 `registerReasoningSeedVariant()`；破甲提示词快照 `prompt-guidance.js` 与五条任务执行示范 `task-focus-exchanges.js` 全部只保存在本仓库，主项目不携带这些正文。

MIT License.
