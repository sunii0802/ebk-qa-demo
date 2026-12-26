# ebk-qa-demo

设计质检报告 Demo。页面可直接用本地静态服务、`file://` 双击打开，或发布到 GitHub Pages，不依赖构建工具。

## 目录分工

| 文件 | 职责 |
| --- | --- |
| `index.html` | 固定报告壳：布局、配色、字体、交互和渲染逻辑 |
| `report-data.js` | 纯数据：页面质检结果、飞书推送记录、规则与 Skill 元数据 |

`index.html` 通过 `<script src="./report-data.js"></script>` 加载数据，并从 `window.REPORT_DATA` 读取。不要改成 `fetch` 本地 JSON，否则 `file://` 无法直接打开。

## 更新规则

- 日常试跑、填充或更新质检数据时，只改 `report-data.js`，不要改 `index.html`。
- 修改报告视觉样式、交互或布局时，只改 `index.html`，并保持对 `window.REPORT_DATA` 现有字段和缺失字段的向后兼容。
- 数组字段缺失时按空数组处理，例如 `Array.isArray(...) ? ... : []`。
- 每次改动后都要保证：不依赖构建工具，不依赖 `fetch` 本地 JSON，`file://` 双击和 GitHub Pages 都能直接运行。

## `window.REPORT_DATA` 顶层字段

当前壳按 `index.html` 实际变量名读取这些字段：

| 字段 | 说明 |
| --- | --- |
| `PAGES` | 页面质检结果列表。每项含页面信息，以及 `findings`、`runEnv`、`unverified`、`envLimits` 等 |
| `FEISHU_LOGS` | 飞书通知推送记录 |
| `REPO_SUB_SKILLS` | 本报告使用的 Skill 清单 |
| `PILOT_RULES` | 一期质检规则元数据 |
| `SCENE_SCOPES` | 页面启用范围 |

任务说明里的 `RULE_PACKS`、`OSS_SKILLS`、`EXT_CAPABILITIES` 与当前 Demo 变量名不一致，以本仓库实际字段为准：`PILOT_RULES` 对应规则包，`SCENE_SCOPES` 对应启用范围。当前报告没有单独的 `OSS_SKILLS` 字段。

`PAGES` 为空，或缺少 `report-data.js` 时，页面会提示：未加载到质检数据，请确认同目录下存在 report-data.js。
