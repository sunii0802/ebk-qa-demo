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
| `PAGES` | 页面质检结果列表。每项含页面信息，以及 `findings`、`runEnv`、`unverified`、`envLimits`、可选 `meta` 等 |
| `FEISHU_LOGS` | 飞书通知推送记录 |
| `REPO_SUB_SKILLS` | 本报告使用的 Skill 清单 |
| `PILOT_RULES` | 一期质检规则元数据 |
| `SCENE_SCOPES` | 页面启用范围 |
| `RULES_VERSION` | 规则版本号。缺失时页面不回退到旧版本号 |
| `meta` | 可选报告元数据。若含 `run_type`（`local` / `final`），运行环境区会温和展示 |

## 发现分类

报告壳只展示两档：

- `Must to do`：`findings[].cat === "blocker"`
- `Nice to do`：`findings[].cat === "suggest"` 或 `"comfort"`

历史数据里的 `cat === "legacy"` 会自动归入 `Nice to do`，统计和筛选都不会丢数据。

## 规则维度展示

`PILOT_RULES[].dim` 仍可沿用旧名称。页面展示时会映射为：

- `组件组合与排布` → `组件及规范`
- `界面缺陷与异常态` → `界面异常`
- `固定业务场景` → `场景规范`
- `交互反馈与无障碍` → `无障碍`

若数据已是新名称，则直接展示新名称。

## 运行类型

若存在 `PAGES[].runEnv.runType` 或 `meta.run_type`（页面级或报告级），运行环境标签区会展示 `local` / `final`。字段缺失时静默忽略，不影响旧数据。

任务说明里的 `RULE_PACKS`、`OSS_SKILLS`、`EXT_CAPABILITIES` 与当前 Demo 变量名不一致，以本仓库实际字段为准：`PILOT_RULES` 对应规则包，`SCENE_SCOPES` 对应启用范围。当前报告没有单独的 `OSS_SKILLS` 字段。

`PAGES` 为空，或缺少 `report-data.js` 时，页面会提示：未加载到质检数据，请确认同目录下存在 report-data.js。
