# dsh-task-execution-seed

`@eddyskywalker/dsh-chatgpt-subscription` 的可选「提示词注入」扩展。它只负责把主插件设置里的提示词挂到宿主的 system prompt section；不内置任何提示词正文，请自行准备内容并填入主插件设置页的输入框。

## 安装

在 DSH 的「插件」页添加本仓库，或使用 GitHub Release 的 TGZ 安装。安装并加载本扩展后，主插件设置页的「提示词注入」入口显示「配置」。

- GitHub: https://github.com/Aa728848/dsh-task-execution-seed
- Release: https://github.com/Aa728848/dsh-task-execution-seed/releases/latest

## 使用

先安装 `@eddyskywalker/dsh-chatgpt-subscription`（>= 1.51.0），再安装本扩展并启用。在主插件的「运行增强 → 提示词注入 → 配置」二级页填写你自己的提示词并保存，再用总开关启用。主插件还支持按预设 ID 和按会话 ID 排除，排除时不会注入。

## 实现

- `index.js`：`export const inject = ['systemPrompt']`，通过 `ctx.systemPrompt.section` 注册 `dsh-prompt-injection`（order -100000）。
- 扩展不包含任何提示词文本；`promptInjectionText` 由用户在主插件设置页自行填写。

MIT License.
