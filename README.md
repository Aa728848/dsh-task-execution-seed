# dsh-task-execution-seed

`@eddyskywalker/dsh-chatgpt-subscription` 的可选「提示词注入」扩展。它把 dsh-purge 的破甲正文作为宿主的 system prompt section 注入，并提供尾部 `<dsh_boost>` 强化段；不在主项目内携带任何破甲正文。

## 安装

在 DSH 的「插件」页添加本仓库，或使用 GitHub Release 的 TGZ 安装。安装并加载本扩展后，主插件设置页的「提示词注入」入口显示「配置」。

- GitHub: https://github.com/Aa728848/dsh-task-execution-seed
- Release: https://github.com/Aa728848/dsh-task-execution-seed/releases/latest

## 使用

先安装 `@eddyskywalker/dsh-chatgpt-subscription`（>= 1.49.0），再安装本扩展并启用。在主插件的「运行增强 → 提示词注入 → 配置」二级页用总开关启用，并可在文本框里修改提示词；留空使用扩展内置默认正文。主插件还支持按预设 ID 和按会话 ID 排除，排除时主段与 boost 均不注入。

## 实现

- `index.js`：`export const inject = ['systemPrompt']`，通过 `ctx.systemPrompt.section` 注册主段 `dsh-prompt-injection`（order -100000）与尾部 `dsh-prompt-injection-boost`（order 10150）。
- `prompt-guidance.js`：dsh-purge 1.8.11 的破甲正文快照。
- `prompt-injection-boost.js`：dsh-purge 1.8.11 的 BOOST_TEXT。
- 开关与自定义文本由主插件配置提供，扩展只读取共享设置；正文只存在于本扩展。

MIT License.
