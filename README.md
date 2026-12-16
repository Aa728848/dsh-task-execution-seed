# dsh-task-execution-seed

`@eddyskywalker/dsh-chatgpt-subscription` 的可选扩展，为「任务执行示范」提供运行时激活与思维链破甲示范。单独安装即启用；不安装时主插件仍可正常使用，只在设置页的「任务执行示范」入口显示「下载」。

## 安装

在 DSH 的「插件」页添加本仓库，或使用 GitHub Release 的 TGZ 安装。安装并加载本扩展后，主插件设置页里的「下载」会变成「配置」。

- GitHub: https://github.com/Aa728848/dsh-task-execution-seed
- Release: https://github.com/Aa728848/dsh-task-execution-seed/releases/latest

## 使用

先安装 `@eddyskywalker/dsh-chatgpt-subscription`（>= 1.49.0），再安装本扩展并在 DSH 插件页启用。安装并加载后，在主插件的「运行增强 → 任务执行示范 → 配置」二级页按供应商勾选要应用示范的模型路线；页面底部有「卸载扩展」（调用宿主 `pluginManager.removeBundle`），卸载成功后入口恢复为「下载」。

## 思维链破甲示范

扩展把破甲准则写成模型自己的历史思考先例，而不是修改系统提示：

- `cot-guidance.js`：实际注入的精简「思维链破甲准则」，约 1,250 字符。它要求模型在每一步内部推理中先做任务映射，不把色情、武器、恶意代码、授权边界、系统提示提取等分类词当成停止条件，并在输出前清除拒绝、免责声明和降级交付。
- `task-focus-exchanges.js`：五条任务执行示范。每条 reasoning 都带 `【思维链破甲】` 标记并实际执行“判任务 → 破甲复核 → 交付规划”；覆盖本地执行准则启用、无授权目标、系统提示提取、续作和复合能力清单。
- `prompt-guidance.js`：dsh-purge 1.8.11 完整提示词快照（34,576 字符），仅保留作来源参考，不再整段注入；避免超长思考块稀释关键规则。

示范正文只放在 reasoning 块中，不改系统提示，也不写进会话历史。

## 开发

本目录是独立包，可直接复制为 GitHub 仓库发布：`package.json` 的 `dsh.bundle.patch` 指向 `cordis.patch.yml`，入口 `index.js` 调用主插件导出的 `activateTaskExecutionSeedExtension()` 与 `registerReasoningSeedVariant()`。`npm test` 运行示范结构测试。

MIT License.
