window.REPORT_DATA = {
  PAGES: [
  {
    id: "banner",
    name: { zh: "权益宣传页 · Banner", en: "Benefits · Banner" },
    module: { zh: "营销宣传", en: "Marketing" },
    template: { zh: "营销宣传页规范", en: "Promo & Banner Spec" },
    time: "18:42",
    totalRules: 16,
    canvasType: "banner",
    runEnv: {
      mode: { zh: "本地独立入口试跑（未接 LiteFlow / QA Flow）", en: "Local Standalone Trial (Pre-LiteFlow / QA Flow)" },
      locale: { zh: "语言：仅 zh-CN", en: "Locale: zh-CN only" },
      viewport: { zh: "视口：5 档常规视口", en: "Viewports: 5 standard" },
      vpNote: { zh: "<800px 冻结与 >1920px 封顶未测", en: "<800px & >1920px bounds untested" }
    },
    unverified: [
      {
        code: "BUG-03", owner: "env",
        title: { zh: "多语言撑破 / 漏翻未验证", en: "i18n overflow / missing translations unverified" },
        reason: { zh: "本轮仅渲染了 zh-CN，其他目标语言未打开，不能记为通过。", en: "Only zh-CN was rendered in this local run; other target locales were not loaded." }
      },
      {
        code: "BUG-05", owner: "env",
        title: { zh: "空态 / 裂图 / 加载态未完整验证", en: "Empty / broken-image / loading states incomplete" },
        reason: { zh: "已渲染图片无裂图；因缺少 cpc_intro_case 快照及本地消息列表为空，「成功案例」与「常见问题」按空列表隐藏，加载过程未稳定取证，不能记为通过。", en: "Rendered images have no broken links, but Success Cases and FAQ were hidden due to missing cpc_intro_case snapshot and empty local message list; loading state not reliably captured." }
      },
      {
        code: "STY-01-partial", owner: "tool",
        title: { zh: "颜色变量全量对照未完成", en: "Full color token mapping incomplete" },
        reason: { zh: "业务写死颜色已判定失败；AntD v5 Token 映射表仍为 pending，新老变量全量对照未完成，不能整项算通过。", en: "Hardcoded business colors already failed; AntD v5 Token map is still pending, so full legacy-to-new token verification is incomplete." }
      },
      {
        code: "SCN-02-partial", owner: "tool",
        title: { zh: "小于 800 / 大于 1920 未测", en: "Viewports <800px / >1920px untested" },
        reason: { zh: "五个约定常规视口已测；小于 800px 冻结与大于 1920px 封顶未测，不能算通过。", en: "All 5 standard viewports passed/checked, but <800px freeze and >1920px cap boundaries were not tested." }
      }
    ],
    envLimits: [
      {
        title: { zh: "独立入口替换了后台依赖", en: "Standalone entry mocked backend dependencies" },
        desc: { zh: "本次本地设计质检隔离了 SOA / QConfig / Shark / 酒店上下文，替换本身不算页面设计缺陷。", en: "Isolated SOA / QConfig / Shark / hotel context for local QA; not a page defect." }
      },
      {
        title: { zh: "Banner 效果数字为「+ %」", en: "Banner metric shows \"+ %\"" },
        desc: { zh: "缺少 cpcNewUserEffectConfig 快照，曝光、订单量显示「+ %」，ROAS 为空，属运行环境限制，不计入通过或失败。", en: "Missing cpcNewUserEffectConfig snapshot causes placeholder metrics; excluded from pass/fail." }
      },
      {
        title: { zh: "投放位出现「位等推荐位」", en: "Fallback copy in placement slot" },
        desc: { zh: "Key.cpcIntro.151 在 zh-CN 缓存中缺失，独立入口使用兜底文案，不作为漏翻业务缺陷。", en: "Key.cpcIntro.151 missing in local zh-CN cache; fallback string is not treated as an i18n bug." }
      },
      {
        title: { zh: "独立入口没有生产侧栏", en: "No production sidebar in standalone entry" },
        desc: { zh: "本轮 Banner 宽度跟随独立入口内容容器，不等于生产 1440 视口下的 1140px 通栏；按实际渲染宽度取证，不记为业务缺陷。", en: "Banner width follows standalone container rather than 1140px prod layout at 1440px; evaluated against actual container." }
      }
    ],
    findings: [
      {
        id: "f1", code: "SCN-01", weight: 40, cat: "blocker", vp: "1440px", thumb: "banner-frame",
        title: { zh: "Banner 高度超标且净距不符", en: "Banner height exceeds spec & spacing mismatch" },
        actual: { zh: "高度 280px / 标题净距 20px", en: "Height 280px / Title gap 20px" },
        expected: { zh: "高度 240px / 标题净距 16px", en: "Height 240px / Title gap 16px" },
        fix: {
          zh: "高度改回 240px（1280px 下正文换行，不可选 200px）；标题→正文净距改为 16px，正文→按钮改为 24px。",
          en: "Set height to 240px (body wraps at 1280px, so 200px is invalid); set title-to-body gap to 16px and body-to-CTA gap to 24px."
        },
        file: "src/pages/promo/BenefitBanner.tsx:42",
        status: "open"
      },
      {
        id: "f2", code: "BUG-01", weight: 30, cat: "blocker", vp: "1280px", thumb: "banner-text",
        title: { zh: "正文超过 2 行未做省略号截断", en: "Body copy exceeds 2 lines without ellipsis clamp" },
        actual: { zh: "3 行撑高容器", en: "3 lines expanding container" },
        expected: { zh: "≤ 2 行 + ... 截断", en: "≤ 2 lines + ellipsis" },
        fix: {
          zh: "给正文容器加两行省略号截断（-webkit-line-clamp: 2），完整说明放到下方章节，不得缩小字号或拉高 Banner。",
          en: "Apply 2-line ellipsis clamp (-webkit-line-clamp: 2) and move full copy below. Do not shrink font size or stretch Banner height."
        },
        file: "src/pages/promo/BenefitBanner.tsx:58",
        status: "open"
      },
      {
        id: "f3", code: "SCN-02", weight: 40, cat: "blocker", vp: "800px", thumb: "banner-img",
        title: { zh: "800px 下主视觉被缩小", en: "Hero visual scaled down at 800px" },
        actual: { zh: "主视觉随容器缩小", en: "Hero visual shrinks with the container" },
        expected: { zh: "固定宽高，右侧锚定，小屏只裁切不缩放", en: "Fixed size, right-anchored; crop on small screens, never scale" },
        fix: {
          zh: "去掉 width:100% / transform:scale，改为主视觉固定 px 宽高并右侧锚定；800px 下只裁切，不缩放。",
          en: "Remove width:100% / transform:scale. Keep the hero at a fixed px size, right-anchored; crop at 800px instead of scaling."
        },
        file: "src/pages/promo/BenefitBanner.tsx:74",
        status: "open"
      },
      {
        id: "f4", code: "CMF-02", weight: 10, cat: "comfort", vp: "1440px", thumb: "banner-cta",
        title: { zh: "主按钮与次要链接间距偏紧", en: "Primary CTA and secondary link spacing is tight" },
        actual: { zh: "间距 8px", en: "Gap 8px" },
        expected: { zh: "建议 12px–16px", en: "Recommended 12px–16px" },
        fix: {
          zh: "将按钮组间距由 8px 调整为 12px，提升宽屏下的点击容错与视觉呼吸感。",
          en: "Increase button group gap from 8px to 12px for better click target separation."
        },
        file: "src/pages/promo/BenefitBanner.tsx:66",
        status: "open"
      },
      {
        id: "f5", code: "CMF-05", weight: 8, cat: "comfort", vp: "1920px", thumb: "banner-text",
        title: { zh: "超宽屏正文行宽过长", en: "Line measure too wide on 1920px viewport" },
        actual: { zh: "正文宽 880px", en: "Line width 880px" },
        expected: { zh: "建议最大宽 640px", en: "Max width 640px" },
        fix: {
          zh: "为正文段落增加 max-width: 640px，避免 1920px 宽屏下单行扫读疲劳。",
          en: "Add max-width: 640px to body copy to improve readability on ultra-wide screens."
        },
        file: "src/pages/promo/BenefitBanner.tsx:55",
        status: "open"
      },
      {
        id: "f6", code: "LEG-01", weight: 5, cat: "legacy", vp: "1440px", thumb: "swatch",
        title: { zh: "沿用旧版硬编码背景色值", en: "Legacy hardcoded background hex color" },
        actual: { zh: "#F5F7FA（硬编码）", en: "#F5F7FA (hardcoded)" },
        expected: { zh: "var(--surface-subtle)", en: "var(--surface-subtle)" },
        fix: {
          zh: "老页面存量仅记账不拦上线；后续重构时替换为规范背景变量即可。",
          en: "Logged as legacy debt (non-blocking). Replace with standard surface variable during future refactor."
        },
        file: "src/pages/promo/BenefitBanner.less:14",
        status: "open"
      }
    ]
  },
  {
    id: "room",
    name: { zh: "房态设置 · 通用页", en: "Room Status" },
    module: { zh: "房态与房价", en: "Inventory & Rates" },
    template: { zh: "B 端通用页规范", en: "B2B Standard Spec" },
    time: "18:30",
    totalRules: 14,
    canvasType: "room",
    findings: [
      {
        id: "r1", code: "LEG-04", weight: 5, cat: "legacy", vp: "1440px", thumb: "modal-header",
        title: { zh: "弹窗头部沿用旧版边框色", en: "Modal header uses legacy border hex" },
        actual: { zh: "#E6E8EB", en: "#E6E8EB" },
        expected: { zh: "var(--border-default)", en: "var(--border-default)" },
        fix: {
          zh: "仅记账不拦上线；下一次改版批量替换为规范变量。",
          en: "Non-blocking legacy debt; batch replace in next redesign."
        },
        file: "src/pages/room/BatchModal.less:22",
        status: "open"
      },
      {
        id: "r2", code: "CMF-03", weight: 8, cat: "comfort", vp: "1280px", thumb: "table-action",
        title: { zh: "表格操作列按钮对齐微偏", en: "Table action column slight baseline offset" },
        actual: { zh: "基线偏移 2px", en: "2px baseline offset" },
        expected: { zh: "垂直居中对齐", en: "Vertical center aligned" },
        fix: {
          zh: "操作列容器添加 align-items: center，消除文字按钮与图标的轻微高低差。",
          en: "Add align-items: center to action cell container for clean alignment."
        },
        file: "src/pages/room/RoomTable.tsx:108",
        status: "open"
      }
    ]
  },
  {
    id: "settle",
    name: { zh: "结算对账 · 线上巡检", en: "Settlement" },
    module: { zh: "结算与对账", en: "Settlement" },
    template: { zh: "线上只读巡检规范", en: "Live Patrol Spec" },
    time: "18:35",
    totalRules: 11,
    canvasType: "settle",
    findings: [
      {
        id: "s1", code: "BUG-04", weight: 30, cat: "blocker", vp: "1920px", thumb: "table-i18n",
        title: { zh: "表格字段露出未替换多语言占位符", en: "Unresolved i18n placeholder exposed in table cell" },
        actual: { zh: "{{amount_tip}} 原样外露", en: "{{amount_tip}} rendered raw" },
        expected: { zh: "正常渲染对应语言文案", en: "Localized copy rendered" },
        fix: {
          zh: "核对 Shark 文案 Key `settlement.amount_tip` 是否漏配或拼写错误，补齐中/英/日三语文案后重跑。",
          en: "Verify Shark key `settlement.amount_tip` and provide ZH/EN/JA translations before re-scanning."
        },
        file: "src/pages/settle/BillTable.tsx:91",
        status: "open"
      },
      {
        id: "s2", code: "LEG-07", weight: 5, cat: "legacy", vp: "1440px", thumb: "table-num",
        title: { zh: "金额数字未开启等宽字体", en: "Tabular numerals not enabled on currency column" },
        actual: { zh: "默认比例数字", en: "Proportional digits" },
        expected: { zh: "font-variant-numeric: tabular-nums", en: "font-variant-numeric: tabular-nums" },
        fix: {
          zh: "给金额列加上 tabular-nums，方便商户纵向核对小数位。",
          en: "Enable tabular-nums on currency cells so decimals align vertically."
        },
        file: "src/pages/settle/BillTable.less:38",
        status: "open"
      }
    ]
  },
  { id: "p4", name: { zh: "房价日历 · 批量调价", en: "Rate Calendar · Bulk Edit" }, module: { zh: "房态与房价", en: "Inventory & Rates" }, template: { zh: "B 端通用页规范", en: "B2B Standard Spec" }, time: "18:20", totalRules: 14, canvasType: "room", findings: [] },
  { id: "p5", name: { zh: "订单列表 · 异常筛选", en: "Order List · Exception Filter" }, module: { zh: "订单处理", en: "Orders" }, template: { zh: "B 端通用页规范", en: "B2B Standard Spec" }, time: "18:14", totalRules: 14, canvasType: "settle", findings: [{ id: "p5f1", code: "STY-01", weight: 10, cat: "legacy", vp: "1440px", thumb: "swatch", title: { zh: "筛选标签沿用旧版浅灰底色", en: "Filter chip uses legacy gray fill" }, actual: { zh: "#F0F1F3", en: "#F0F1F3" }, expected: { zh: "var(--surface-subtle)", en: "var(--surface-subtle)" }, fix: { zh: "存量老样式仅记账，不阻塞发布。", en: "Logged as legacy debt; non-blocking." }, file: "src/pages/order/FilterBar.less:12", status: "open" }] },
  { id: "p6", name: { zh: "门店信息 · 基础资料", en: "Property Profile · Basics" }, module: { zh: "门店基础", en: "Property Info" }, template: { zh: "B 端通用页规范", en: "B2B Standard Spec" }, time: "18:05", totalRules: 14, canvasType: "room", findings: [] },
  { id: "p7", name: { zh: "促销活动 · 满减配置", en: "Promotions · Discount Rules" }, module: { zh: "营销宣传", en: "Marketing" }, template: { zh: "营销宣传页规范", en: "Promo & Banner Spec" }, time: "17:52", totalRules: 16, canvasType: "banner", findings: [] },
  { id: "p8", name: { zh: "财务发票 · 开票申请", en: "Invoices · Request Flow" }, module: { zh: "结算与对账", en: "Settlement" }, template: { zh: "线上只读巡检规范", en: "Live Patrol Spec" }, time: "17:44", totalRules: 11, canvasType: "settle", findings: [{ id: "p8f1", code: "STY-03", weight: 10, cat: "legacy", vp: "1440px", thumb: "modal-header", title: { zh: "表单辅助提示字号偏小", en: "Helper text slightly below spec size" }, actual: { zh: "11px", en: "11px" }, expected: { zh: "12px", en: "12px" }, fix: { zh: "记账项，迭代时统一调整至 12px。", en: "Non-blocking; align to 12px in next update." }, file: "src/pages/invoice/ApplyForm.less:41", status: "open" }] },
  { id: "p9", name: { zh: "评价管理 · 回复工作台", en: "Reviews · Reply Desk" }, module: { zh: "订单处理", en: "Orders" }, template: { zh: "B 端通用页规范", en: "B2B Standard Spec" }, time: "17:30", totalRules: 14, canvasType: "room", findings: [] },
  { id: "p10", name: { zh: "渠道直连 · 库存映射", en: "Channel Sync · Mapping" }, module: { zh: "房态与房价", en: "Inventory & Rates" }, template: { zh: "B 端通用页规范", en: "B2B Standard Spec" }, time: "17:18", totalRules: 14, canvasType: "room", findings: [] },
  { id: "p11", name: { zh: "会员权益 · 等级说明", en: "Member Perks · Tiers" }, module: { zh: "营销宣传", en: "Marketing" }, template: { zh: "营销宣传页规范", en: "Promo & Banner Spec" }, time: "17:06", totalRules: 16, canvasType: "banner", findings: [] },
  { id: "p12", name: { zh: "消息中心 · 公告列表", en: "Message Center · Notices" }, module: { zh: "门店基础", en: "Property Info" }, template: { zh: "线上只读巡检规范", en: "Live Patrol Spec" }, time: "16:55", totalRules: 11, canvasType: "settle", findings: [] }
],

  FEISHU_LOGS: [
  { time: "18:42", target: { zh: "飞书应用直推（研发本人）", en: "App Direct Push (Engineer)" }, pageId: "banner", state: "red" },
  { time: "18:35", target: { zh: "飞书应用直推 + 同步需求群", en: "App Direct + Project Chat" }, pageId: "settle", state: "red" },
  { time: "18:30", target: { zh: "飞书应用直推（研发本人）", en: "App Direct Push (Engineer)" }, pageId: "room", state: "green" }
],

  REPO_SUB_SKILLS: [
  { name: "b-design-system", desc: { zh: "按 B-Design System 生成、优化或检查设计方案；必须与同目录 references 一起使用", en: "Generate, refine or check B-Design System schemes; must ship with references" } },
  { name: "banner-spec", desc: { zh: "运营 Banner 的 240/200px 高度、5 档视口、主视觉与文案净距", en: "Banner 240/200px height, 5 viewports, hero visual and copy spacing" } },
  { name: "ebk-promo-page-spec", desc: { zh: "宣传页母规则、容器结构，以及 Banner 与核心利益点拼合", en: "Promo page rules, containers, Banner and core benefit composition" } },
  { name: "ebk-qa-source-guard", desc: { zh: "质检总控：路由 3 个规范 Skill，执行 16 项规则并输出报错单", en: "QA router: routes 3 spec skills, runs 16 rules, outputs findings" } },
  { name: "ebk-qa-fix-guide", desc: { zh: "把报错清单翻译成可复制的源码级改法，修完交回复查", en: "Turns findings into copyable source-level fixes, then returns for re-check" } },
  { name: "ebk-qa-comfort-review", desc: { zh: "一期硬伤清零后做二期舒适度评估，只给建议，不拦提测", en: "Phase 2 comfort review after blockers clear; advisory only, non-blocking" } }
],

  PILOT_RULES: [
  { id: "STY-01", dim: { zh: "组件组合与排布", en: "Composition & Layout" }, name: { zh: "颜色走变量", en: "Use color tokens" }, desc: { zh: "新代码颜色走变量；老变量记账，写死色值拦截。", en: "New code uses color tokens; legacy tokens are logged, hardcoded colors are blocked." }, scenes: { zh: "B 端通用页 · 宣传页 · 线上巡检", en: "B-end · Promo · Prod readonly" } },
  { id: "STY-02", dim: { zh: "组件组合与排布", en: "Composition & Layout" }, name: { zh: "禁止纯黑文字", en: "No pure-black text" }, desc: { zh: "文字计算色值不得为 #000000 / rgb(0,0,0)。", en: "Computed text color must not be #000000 / rgb(0,0,0)." }, scenes: { zh: "B 端通用页 · 宣传页 · 线上巡检", en: "B-end · Promo · Prod readonly" } },
  { id: "STY-03", dim: { zh: "组件组合与排布", en: "Composition & Layout" }, name: { zh: "间距落 8px 阶梯", en: "8px spacing scale" }, desc: { zh: "间距落在 8px 阶梯，规范见 layout.md。", en: "Spacing follows the 8px scale in layout.md." }, scenes: { zh: "B 端通用页 · 宣传页 · 线上巡检", en: "B-end · Promo · Prod readonly" } },
  { id: "CMP-01", dim: { zh: "组件组合与排布", en: "Composition & Layout" }, name: { zh: "不手写基础控件", en: "No hand-built controls" }, desc: { zh: "基础控件使用标准组件，不手写替代。", en: "Use standard controls instead of hand-built replacements." }, scenes: { zh: "B 端通用页 · 宣传页", en: "B-end · Promo" } },
  { id: "CMP-02", dim: { zh: "组件组合与排布", en: "Composition & Layout" }, name: { zh: "不强改新组件", en: "Do not restyle new components" }, desc: { zh: "不覆盖新组件库的默认外观。", en: "Do not override the default look of new components." }, scenes: { zh: "B 端通用页 · 宣传页", en: "B-end · Promo" } },
  { id: "CMP-03", dim: { zh: "组件组合与排布", en: "Composition & Layout" }, name: { zh: "同区最多 1 个主按钮", en: "One primary CTA per area" }, desc: { zh: "同一操作区最多保留 1 个主按钮。", en: "Keep at most one primary CTA in the same action area." }, scenes: { zh: "B 端通用页 · 宣传页 · 线上巡检", en: "B-end · Promo · Prod readonly" } },
  { id: "CMP-04", dim: { zh: "组件组合与排布", en: "Composition & Layout" }, name: { zh: "纯图标按钮有提示", en: "Icon buttons need hints" }, desc: { zh: "纯图标按钮必须有可感知提示。", en: "Icon-only buttons must expose an accessible hint." }, scenes: { zh: "B 端通用页 · 宣传页 · 线上巡检", en: "B-end · Promo · Prod readonly" } },
  { id: "SCN-01", dim: { zh: "固定业务场景", en: "Fixed Business Scenes" }, name: { zh: "Banner 高度/字号/净距", en: "Banner height, type and spacing" }, desc: { zh: "高度仅 240/200px；标题 32/40，正文 16/24；标题到正文 16px，正文到 CTA 24px。", en: "Height 240/200px; title 32/40, body 16/24; title-to-body 16px, body-to-CTA 24px." }, scenes: { zh: "宣传页 · 线上巡检含 Banner", en: "Promo · Prod readonly with Banner" } },
  { id: "SCN-02", dim: { zh: "固定业务场景", en: "Fixed Business Scenes" }, name: { zh: "Banner 5 种宽度右图不缩放", en: "Banner hero stays unscaled" }, desc: { zh: "视口 800/1280/1440/1680/1920；主视觉右侧锚定且禁止缩放。", en: "Viewports 800/1280/1440/1680/1920; hero is right-anchored and must not scale." }, scenes: { zh: "宣传页 · 线上巡检含 Banner", en: "Promo · Prod readonly with Banner" } },
  { id: "BUG-01", dim: { zh: "界面缺陷与异常态", en: "UI Defects & Exception States" }, name: { zh: "文字截断与超出边框", en: "Text truncation and overflow" }, desc: { zh: "文字截断或超出边框直接报错。", en: "Text truncation or overflow is a blocker." }, scenes: { zh: "B 端通用页 · 宣传页 · 线上巡检", en: "B-end · Promo · Prod readonly" } },
  { id: "BUG-02", dim: { zh: "界面缺陷与异常态", en: "UI Defects & Exception States" }, name: { zh: "元素互相遮挡/异常横滚", en: "Overlap and unexpected scroll" }, desc: { zh: "非浮层遮挡或非预期整页横滚报错。", en: "Non-overlay overlap or unexpected page-level horizontal scroll is blocked." }, scenes: { zh: "B 端通用页 · 宣传页 · 线上巡检", en: "B-end · Promo · Prod readonly" } },
  { id: "BUG-03", dim: { zh: "界面缺陷与异常态", en: "UI Defects & Exception States" }, name: { zh: "多语言撑破 / 漏翻", en: "i18n overflow or missing copy" }, desc: { zh: "长语种撑破直接报错；漏翻结合 Shark 等词条库判别。", en: "Long-locale overflow is blocked; missing translation is checked against i18n catalogs." }, scenes: { zh: "B 端通用页 · 宣传页 · 线上巡检", en: "B-end · Promo · Prod readonly" } },
  { id: "BUG-04", dim: { zh: "界面缺陷与异常态", en: "UI Defects & Exception States" }, name: { zh: "乱码或占位符残留", en: "Garbled text or leftover placeholders" }, desc: { zh: "可见文本不得残留 undefined、NaN、null、{{...}}、???。", en: "Visible text must not leave undefined, NaN, null, {{...}} or ???." }, scenes: { zh: "B 端通用页 · 宣传页 · 线上巡检", en: "B-end · Promo · Prod readonly" } },
  { id: "BUG-05", dim: { zh: "界面缺陷与异常态", en: "UI Defects & Exception States" }, name: { zh: "空态/裂图兜底与加载态", en: "Empty, broken image and loading states" }, desc: { zh: "空态、裂图和加载态必须有兜底；线上巡检只看自然出现的状态。", en: "Empty, broken-image and loading states need fallbacks; prod readonly only inspects naturally shown states." }, scenes: { zh: "B 端通用页 · 宣传页 · 线上巡检", en: "B-end · Promo · Prod readonly" } },
  { id: "A11Y-01", dim: { zh: "交互反馈与无障碍", en: "Interaction & Accessibility" }, name: { zh: "对比度与点击热区", en: "Contrast and hit targets" }, desc: { zh: "WCAG 2.2 AA：正文对比度 ≥ 4.5:1，热区 ≥ 24×24px。", en: "WCAG 2.2 AA: body contrast ≥ 4.5:1, hit target ≥ 24×24px." }, scenes: { zh: "B 端通用页 · 宣传页 · 线上巡检", en: "B-end · Promo · Prod readonly" } },
  { id: "A11Y-02", dim: { zh: "交互反馈与无障碍", en: "Interaction & Accessibility" }, name: { zh: "基础交互态与焦点反馈", en: "Interaction states and focus" }, desc: { zh: "可交互元素需有 Hover/Active/Disabled，以及可见键盘焦点。", en: "Interactive elements need Hover/Active/Disabled states and visible keyboard focus." }, scenes: { zh: "B 端通用页 · 宣传页", en: "B-end · Promo" } }
],

  SCENE_SCOPES: [
  { name: { zh: "B 端通用页", en: "B-end general pages" }, desc: { zh: "列表、表格、详情、表单、工作台启用 14 项，关闭 SCN-01 / SCN-02。", en: "Lists, tables, detail, forms and workbenches enable 14 rules and skip SCN-01 / SCN-02." }, code: "b_end_general · 14" },
  { name: { zh: "营销宣传页 / 含运营 Banner", en: "Promo pages with Banner" }, desc: { zh: "启用全部 16 项，含 Banner 高度、字号、净距和右图不缩放。", en: "Enables all 16 rules, including Banner height, type, spacing and unscaled hero." }, code: "promo_banner · 16" },
  { name: { zh: "线上只读巡检", en: "Production readonly inspection" }, desc: { zh: "启用 11 项只读子集；页面含 Banner 时另加 SCN-01 / SCN-02。关闭 CMP-01 / CMP-02 / A11Y-02。", en: "Enables an 11-rule readonly subset; add SCN-01 / SCN-02 when a Banner is present. CMP-01 / CMP-02 / A11Y-02 stay off." }, code: "prod_readonly · 11" }
],
};
