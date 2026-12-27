window.REPORT_DATA = {
  "PAGES": [
    {
      "id": "banner",
      "name": {
        "zh": "金字塔介绍页",
        "en": "Pyramid Introduction"
      },
      "module": {
        "zh": "营销宣传",
        "en": "Marketing"
      },
      "template": {
        "zh": "营销宣传页规范",
        "en": "Promo & Banner Spec"
      },
      "time": "2026-12-27 14:22",
      "totalRules": 17,
      "canvasType": "banner",
      "runEnv": {
        "mode": {
          "zh": "卡尺实测 1.3.2 / promo_banner",
          "en": "Caliper run 1.3.2 / promo_banner"
        },
        "locale": {
          "zh": "语言：仅 zh-CN",
          "en": "Locale: zh-CN only"
        },
        "viewport": {
          "zh": "视口：800 / 1280 / 1440 / 1680 / 1920",
          "en": "Viewports: 800 / 1280 / 1440 / 1680 / 1920"
        },
        "vpNote": {
          "zh": "<800px 冻结与 >1920px 封顶未测",
          "en": "<800px & >1920px bounds untested"
        }
      },
      "unverified": [
        {
          "code": "BUG-03",
          "owner": "tool",
          "title": {
            "zh": "多语言未覆盖",
            "en": "Other locales not checked"
          },
          "reason": {
            "zh": "本轮仅检查 locale=zh-CN，多语言撑破与漏翻未覆盖，不能算通过。",
            "en": "Only the configured locale was checked; i18n overflow and missing copy are untested."
          }
        },
        {
          "code": "BUG-05",
          "owner": "tool",
          "title": {
            "zh": "空态与加载态未完整检查",
            "en": "Empty & loading states not covered"
          },
          "reason": {
            "zh": "仅轻检可见裂图（complete && naturalWidth===0）；空态与加载态未主动构造，不能算通过。",
            "en": "Only naturally visible broken images were checked; empty and loading states were not constructed."
          }
        },
        {
          "code": "STY-01",
          "owner": "tool",
          "title": {
            "zh": "颜色变量未全量核对",
            "en": "Color tokens not fully checked"
          },
          "reason": {
            "zh": "Token 映射尚未完备，未映射颜色与装饰色不在本卡尺硬判范围内，不能算通过。",
            "en": "Token mapping is pending; unmapped and decorative colors are outside hard caliper checks."
          }
        },
        {
          "code": "STY-03",
          "owner": "tool",
          "title": {
            "zh": "间距落 8px 阶梯",
            "en": "8px spacing scale"
          },
          "reason": {
            "zh": "STY-03 为一期 track / save_for_phase2 规则，本卡尺不阻断、不虚报通过。",
            "en": "STY-03 is a phase-1 track / save_for_phase2 rule; not blocked and not falsely marked passed."
          }
        },
        {
          "code": "CMP-03",
          "owner": "tool",
          "title": {
            "zh": "同区主按钮数量",
            "en": "One primary CTA per area"
          },
          "reason": {
            "zh": "CMP-03 为一期 track / save_for_phase2 规则，本卡尺不阻断、不虚报通过。",
            "en": "CMP-03 is a phase-1 track / save_for_phase2 rule; not blocked and not falsely marked passed."
          }
        },
        {
          "code": "A11Y-01",
          "owner": "tool",
          "title": {
            "zh": "对比度与点击热区",
            "en": "Contrast & hit targets"
          },
          "reason": {
            "zh": "A11Y-01 为一期 track / save_for_phase2 规则，本卡尺不阻断、不虚报通过。",
            "en": "A11Y-01 is a phase-1 track / save_for_phase2 rule; not blocked and not falsely marked passed."
          }
        },
        {
          "code": "A11Y-02",
          "owner": "tool",
          "title": {
            "zh": "键盘可见焦点反馈",
            "en": "Visible keyboard focus"
          },
          "reason": {
            "zh": "A11Y-02 为一期 track / save_for_phase2 规则，本卡尺不阻断、不虚报通过。",
            "en": "A11Y-02 is a phase-1 track / save_for_phase2 rule; not blocked and not falsely marked passed."
          }
        },
        {
          "code": "LAY-01",
          "owner": "tool",
          "title": {
            "zh": "同级信息对齐一致性",
            "en": "Sibling alignment consistency"
          },
          "reason": {
            "zh": "LAY-01 为一期 track / save_for_phase2 规则，本卡尺不阻断、不虚报通过。",
            "en": "LAY-01 is a phase-1 track / save_for_phase2 rule; not blocked and not falsely marked passed."
          }
        },
        {
          "code": "CMP-01",
          "owner": "tool",
          "title": {
            "zh": "基础控件规范使用",
            "en": "Standard controls check"
          },
          "reason": {
            "zh": "不手写基础控件需源码/组件树核对，本运行态卡尺未覆盖。",
            "en": "Standard control usage requires source/component-tree review outside the runtime caliper."
          }
        },
        {
          "code": "CMP-02",
          "owner": "tool",
          "title": {
            "zh": "组件内部颜色未覆盖",
            "en": "No inner color overrides"
          },
          "reason": {
            "zh": "业务是否覆盖组件内部颜色需对照源码与组件库，本运行态卡尺未覆盖。",
            "en": "Inner component color overrides require source comparison outside the runtime caliper."
          }
        },
        {
          "code": "CMP-04",
          "owner": "tool",
          "title": {
            "zh": "纯图标按钮可访问名称",
            "en": "Icon button accessible names"
          },
          "reason": {
            "zh": "纯图标按钮可访问名称未纳入首批 6 条运行态硬规。",
            "en": "Icon-only button accessible names are outside the first-batch 6 runtime checks."
          }
        }
      ],
      "envLimits": [
        {
          "title": {
            "zh": "仅检查单语言",
            "en": "Single locale only"
          },
          "desc": {
            "zh": "仅按 --locale zh-CN 打开页面，未切换其他语言。",
            "en": "Only opened the configured locale; other languages were not switched."
          }
        },
        {
          "title": {
            "zh": "Chromium 渲染环境差异",
            "en": "Chromium runtime scope"
          },
          "desc": {
            "zh": "结果依赖当前 Playwright Chromium 渲染，与目标浏览器可能存在差异。",
            "en": "Measured in Playwright Chromium; rendering may differ slightly from target browsers."
          }
        },
        {
          "title": {
            "zh": "异常态覆盖范围",
            "en": "Exception-state scope"
          },
          "desc": {
            "zh": "BUG-05 只检查自然出现的裂图，空态/加载态需人工或专项脚本补测。",
            "en": "BUG-05 checks naturally visible broken images only; empty/loading states require separate checks."
          }
        }
      ],
      "findings": [
        {
          "id": "f1",
          "code": "LAY-01",
          "weight": 25,
          "cat": "legacy",
          "vp": "800–1920px",
          "thumb": "banner-frame",
          "title": {
            "zh": "空值占位后同级指标已对齐",
            "en": "Sibling metrics align after empty placeholders"
          },
          "actual": {
            "zh": "五档视口三项指标都显示「—」，基线、间距均已对齐。",
            "en": "All five viewports show \"—\" with aligned baselines and equal gaps."
          },
          "expected": {
            "zh": "同级元素同一基线、等距对齐，空值也不许错位。",
            "en": "Sibling elements share one baseline and equal gaps, including empty values."
          },
          "fix": {
            "zh": "本轮已通过，保持空值占位即可。",
            "en": "Retest passes; keep the placeholder height and spacing."
          },
          "file": "BannerModule StatsModule formatStatValue / STAT_EMPTY_PLACEHOLDER",
          "before_screenshot": "screenshots/1440x900-zh-CN-before.png",
          "after_screenshot": "screenshots/1440x900-zh-CN-before.png",
          "status": "fixed",
          "viewports": [
            800,
            1280,
            1440,
            1680,
            1920
          ],
          "boxes": {
            "800": [
              {
                "x": 48,
                "y": 366.7,
                "w": 208,
                "h": 76
              },
              {
                "x": 296,
                "y": 366.7,
                "w": 208,
                "h": 76
              },
              {
                "x": 544,
                "y": 366.7,
                "w": 208,
                "h": 76
              }
            ],
            "1280": [
              {
                "x": 48,
                "y": 366.7,
                "w": 368,
                "h": 76
              },
              {
                "x": 456,
                "y": 366.7,
                "w": 368,
                "h": 76
              },
              {
                "x": 864,
                "y": 366.7,
                "w": 368,
                "h": 76
              }
            ],
            "1440": [
              {
                "x": 48,
                "y": 366.7,
                "w": 421.33,
                "h": 76
              },
              {
                "x": 509.33,
                "y": 366.7,
                "w": 421.34,
                "h": 76
              },
              {
                "x": 970.67,
                "y": 366.7,
                "w": 421.33,
                "h": 76
              }
            ],
            "1680": [
              {
                "x": 48,
                "y": 366.7,
                "w": 501.33,
                "h": 76
              },
              {
                "x": 589.33,
                "y": 366.7,
                "w": 501.34,
                "h": 76
              },
              {
                "x": 1130.67,
                "y": 366.7,
                "w": 501.33,
                "h": 76
              }
            ],
            "1920": [
              {
                "x": 48,
                "y": 366.7,
                "w": 581.33,
                "h": 76
              },
              {
                "x": 669.33,
                "y": 366.7,
                "w": 581.34,
                "h": 76
              },
              {
                "x": 1290.67,
                "y": 366.7,
                "w": 581.33,
                "h": 76
              }
            ]
          },
          "rule_id": "LAY-01",
          "action_mode": "track",
          "source": "ai-audit"
        },
        {
          "id": "f2",
          "code": "A11Y-02",
          "weight": 15,
          "cat": "legacy",
          "vp": "800–1920px",
          "thumb": "banner-cta",
          "title": {
            "zh": "键盘聚焦后无可见焦点指示",
            "en": "No visible focus indicator after keyboard focus"
          },
          "actual": {
            "zh": "键盘 Tab 到按钮时无可见焦点框，业务页未覆盖，组件库未就绪。",
            "en": "No visible focus ring on buttons via keyboard Tab; page doesn't override, kit not ready."
          },
          "expected": {
            "zh": "组件库应提供焦点框，业务页不得去掉。未就绪时记 track。",
            "en": "Kit should provide a focus ring; pages must not remove it. Track until ready."
          },
          "fix": {
            "zh": "跟随组件库补齐可见键盘焦点，业务页不要自行覆盖 outline。本轮只记录。",
            "en": "Follow the kit for visible keyboard focus; do not override outline on the page. Log only this round."
          },
          "file": "Tab 聚焦后无可见焦点指示",
          "before_screenshot": "screenshots/1440x900-zh-CN-before.png",
          "status": "open",
          "viewports": [
            800,
            1280,
            1440,
            1680,
            1920
          ],
          "boxes": {
            "800": [
              {
                "x": 718,
                "y": 31,
                "w": 58,
                "h": 24
              },
              {
                "x": 48,
                "y": 250.7,
                "w": 88,
                "h": 40
              }
            ],
            "1280": [
              {
                "x": 1198,
                "y": 31,
                "w": 58,
                "h": 24
              },
              {
                "x": 48,
                "y": 250.7,
                "w": 88,
                "h": 40
              }
            ],
            "1440": [
              {
                "x": 1358,
                "y": 31,
                "w": 58,
                "h": 24
              },
              {
                "x": 48,
                "y": 250.7,
                "w": 88,
                "h": 40
              }
            ],
            "1680": [
              {
                "x": 1598,
                "y": 31,
                "w": 58,
                "h": 24
              },
              {
                "x": 48,
                "y": 238.7,
                "w": 88,
                "h": 40
              }
            ],
            "1920": [
              {
                "x": 1838,
                "y": 31,
                "w": 58,
                "h": 24
              },
              {
                "x": 48,
                "y": 238.7,
                "w": 88,
                "h": 40
              }
            ]
          },
          "rule_id": "A11Y-02",
          "action_mode": "track",
          "source": "ai-audit"
        },
        {
          "id": "f3",
          "code": "A11Y-01",
          "weight": 15,
          "cat": "legacy",
          "vp": "800–1920px",
          "thumb": "banner-cta",
          "title": {
            "zh": "主按钮默认色对比度记为组件库问题",
            "en": "Primary CTA default contrast tracked as a kit issue"
          },
          "actual": {
            "zh": "「立即推广」文字对比度 3.24:1，低于 4.5:1，业务未覆盖。",
            "en": "CTA text contrast 3.24:1, below 4.5:1; page doesn't override."
          },
          "expected": {
            "zh": "正文对比度 ≥ 4.5:1，组件默认色由组件库负责。记 track。",
            "en": "Body contrast ≥ 4.5:1; kit default colors are kit-owned. Track."
          },
          "fix": {
            "zh": "跟随组件库或主题变量提升主按钮对比度，不在业务页覆盖组件颜色。本轮只记录。",
            "en": "Raise primary-button contrast through the kit or theme tokens; do not override component colors on the page. Log only this round."
          },
          "file": "Banner CTA 使用 kit 默认主色",
          "before_screenshot": "screenshots/1440x900-zh-CN-before.png",
          "status": "open",
          "viewports": [
            800,
            1280,
            1440,
            1680,
            1920
          ],
          "boxes": {
            "800": [
              {
                "x": 48,
                "y": 250.7,
                "w": 88,
                "h": 40
              }
            ],
            "1280": [
              {
                "x": 48,
                "y": 250.7,
                "w": 88,
                "h": 40
              }
            ],
            "1440": [
              {
                "x": 48,
                "y": 250.7,
                "w": 88,
                "h": 40
              }
            ],
            "1680": [
              {
                "x": 48,
                "y": 238.7,
                "w": 88,
                "h": 40
              }
            ],
            "1920": [
              {
                "x": 48,
                "y": 238.7,
                "w": 88,
                "h": 40
              }
            ]
          },
          "rule_id": "A11Y-01",
          "action_mode": "track",
          "source": "ai-audit"
        },
        {
          "id": "f4",
          "code": "A11Y-01",
          "weight": 15,
          "cat": "legacy",
          "vp": "800–1920px",
          "thumb": "banner-frame",
          "title": {
            "zh": "帮助图标非文本对比度不足",
            "en": "Help icon non-text contrast is too low"
          },
          "actual": {
            "zh": "三个帮助图标对比度 2.85:1，低于 3:1。",
            "en": "Help icons 2.85:1, below 3:1."
          },
          "expected": {
            "zh": "图标对比度 ≥ 3:1。记 track。",
            "en": "Icon contrast ≥ 3:1. Track."
          },
          "fix": {
            "zh": "将帮助图标颜色调整到与底色对比度至少 3:1，优先走已有颜色变量。本轮只记录。",
            "en": "Raise help-icon color so contrast against the background is at least 3:1, preferring existing color tokens. Log only this round."
          },
          "file": "BannerModule .helpIcon color: var(--color-gray-1)",
          "before_screenshot": "screenshots/1440x900-zh-CN-before.png",
          "status": "open",
          "viewports": [
            800,
            1280,
            1440,
            1680,
            1920
          ],
          "boxes": {
            "800": [
              {
                "x": 144,
                "y": 418.7,
                "w": 24,
                "h": 24
              },
              {
                "x": 399,
                "y": 418.7,
                "w": 24,
                "h": 24
              },
              {
                "x": 644.61,
                "y": 418.7,
                "w": 24,
                "h": 24
              }
            ],
            "1280": [
              {
                "x": 224,
                "y": 418.7,
                "w": 24,
                "h": 24
              },
              {
                "x": 639,
                "y": 418.7,
                "w": 24,
                "h": 24
              },
              {
                "x": 1044.61,
                "y": 418.7,
                "w": 24,
                "h": 24
              }
            ],
            "1440": [
              {
                "x": 250.66,
                "y": 418.7,
                "w": 24,
                "h": 24
              },
              {
                "x": 719,
                "y": 418.7,
                "w": 24,
                "h": 24
              },
              {
                "x": 1177.95,
                "y": 418.7,
                "w": 24,
                "h": 24
              }
            ],
            "1680": [
              {
                "x": 290.66,
                "y": 418.7,
                "w": 24,
                "h": 24
              },
              {
                "x": 839,
                "y": 418.7,
                "w": 24,
                "h": 24
              },
              {
                "x": 1377.95,
                "y": 418.7,
                "w": 24,
                "h": 24
              }
            ],
            "1920": [
              {
                "x": 330.66,
                "y": 418.7,
                "w": 24,
                "h": 24
              },
              {
                "x": 959,
                "y": 418.7,
                "w": 24,
                "h": 24
              },
              {
                "x": 1577.95,
                "y": 418.7,
                "w": 24,
                "h": 24
              }
            ]
          },
          "rule_id": "A11Y-01",
          "action_mode": "track",
          "source": "ai-audit"
        },
        {
          "id": "f5",
          "code": "STY-01",
          "weight": 10,
          "cat": "legacy",
          "vp": "800–1920px",
          "thumb": "swatch",
          "title": {
            "zh": "装饰渐变和未映射色值仅记账",
            "en": "Decorative gradients and unmapped colors are tracked only"
          },
          "actual": {
            "zh": "卡片写死 #f8fafc、SVG 用 #C4DFFC，Token 未映射。",
            "en": "Cards hardcode #f8fafc, SVG uses #C4DFFC; tokens unmapped."
          },
          "expected": {
            "zh": "颜色走变量；装饰/未映射色记 track。",
            "en": "Use color tokens; decorative/unmapped colors are tracked."
          },
          "fix": {
            "zh": "Token 映射补齐后再替换；不编造 Token 名。本轮只记录。",
            "en": "Replace after token mapping is ready; do not invent token names. Log only this round."
          },
          "file": "BenefitModule/AdPlacementModule #f8fafc；BgShapes #C4DFFC",
          "before_screenshot": "screenshots/1440x900-zh-CN-before.png",
          "status": "open",
          "viewports": [
            800,
            1280,
            1440,
            1680,
            1920
          ],
          "boxes": {
            "800": [
              {
                "x": 48,
                "y": 560.7,
                "w": 344,
                "h": 188
              },
              {
                "x": 408,
                "y": 560.7,
                "w": 344,
                "h": 188
              },
              {
                "x": 48,
                "y": 764.7,
                "w": 344,
                "h": 188
              },
              {
                "x": 408,
                "y": 764.7,
                "w": 344,
                "h": 188
              },
              {
                "x": 48,
                "y": 1012.7,
                "w": 704,
                "h": 378
              }
            ],
            "1280": [
              {
                "x": 48,
                "y": 560.7,
                "w": 284,
                "h": 188
              },
              {
                "x": 348,
                "y": 560.7,
                "w": 284,
                "h": 188
              },
              {
                "x": 648,
                "y": 560.7,
                "w": 284,
                "h": 188
              },
              {
                "x": 948,
                "y": 560.7,
                "w": 284,
                "h": 188
              },
              {
                "x": 48,
                "y": 808.7,
                "w": 1184,
                "h": 378
              }
            ],
            "1440": [
              {
                "x": 48,
                "y": 560.7,
                "w": 324,
                "h": 188
              },
              {
                "x": 388,
                "y": 560.7,
                "w": 324,
                "h": 188
              },
              {
                "x": 728,
                "y": 560.7,
                "w": 324,
                "h": 188
              },
              {
                "x": 1068,
                "y": 560.7,
                "w": 324,
                "h": 188
              },
              {
                "x": 48,
                "y": 808.7,
                "w": 1344,
                "h": 378
              }
            ],
            "1680": [
              {
                "x": 48,
                "y": 560.7,
                "w": 384,
                "h": 188
              },
              {
                "x": 448,
                "y": 560.7,
                "w": 384,
                "h": 188
              },
              {
                "x": 848,
                "y": 560.7,
                "w": 384,
                "h": 188
              },
              {
                "x": 1248,
                "y": 560.7,
                "w": 384,
                "h": 188
              },
              {
                "x": 48,
                "y": 808.7,
                "w": 1584,
                "h": 378
              }
            ],
            "1920": [
              {
                "x": 48,
                "y": 560.7,
                "w": 444,
                "h": 188
              },
              {
                "x": 508,
                "y": 560.7,
                "w": 444,
                "h": 188
              },
              {
                "x": 968,
                "y": 560.7,
                "w": 444,
                "h": 188
              },
              {
                "x": 1428,
                "y": 560.7,
                "w": 444,
                "h": 188
              },
              {
                "x": 48,
                "y": 808.7,
                "w": 1824,
                "h": 378
              }
            ]
          },
          "rule_id": "STY-01",
          "action_mode": "track",
          "source": "ai-audit"
        },
        {
          "id": "f6",
          "code": "STY-01",
          "weight": 10,
          "cat": "legacy",
          "vp": "800–1920px",
          "thumb": "banner-cta",
          "title": {
            "zh": "主按钮颜色来自组件库内部实现",
            "en": "Primary button color comes from kit internals"
          },
          "actual": {
            "zh": "主按钮背景色来自组件库内部，业务未覆盖。",
            "en": "Button background from kit internals; page doesn't override."
          },
          "expected": {
            "zh": "旧组件样式只记账，不拦截。",
            "en": "Legacy component styles are logged, not blocked."
          },
          "fix": {
            "zh": "后续跟随组件库迁移，本轮只记录。",
            "en": "Track component migration; only log it in this round."
          },
          "file": "@ctrip/he-trip-kit-ui Button 内部色值",
          "before_screenshot": "screenshots/1440x900-zh-CN-before.png",
          "status": "open",
          "viewports": [
            800,
            1280,
            1440,
            1680,
            1920
          ],
          "boxes": {
            "800": [
              {
                "x": 48,
                "y": 250.7,
                "w": 88,
                "h": 40
              }
            ],
            "1280": [
              {
                "x": 48,
                "y": 250.7,
                "w": 88,
                "h": 40
              }
            ],
            "1440": [
              {
                "x": 48,
                "y": 250.7,
                "w": 88,
                "h": 40
              }
            ],
            "1680": [
              {
                "x": 48,
                "y": 238.7,
                "w": 88,
                "h": 40
              }
            ],
            "1920": [
              {
                "x": 48,
                "y": 238.7,
                "w": 88,
                "h": 40
              }
            ]
          },
          "rule_id": "STY-01",
          "action_mode": "track",
          "source": "ai-audit"
        }
      ],
      "route": "/advertise/cpc/introduction",
      "url": "http://127.0.0.1:8093/advertise/cpc/introduction",
      "scene": "promo_banner",
      "locale": "zh-CN",
      "tested_rules": [
        "SCN-02",
        "SCN-01",
        "STY-02",
        "BUG-01",
        "BUG-02",
        "BUG-04",
        "BUG-05"
      ],
      "env_limits": [
        {
          "code": "locale",
          "reason": "仅按 --locale zh-CN 打开页面，未切换其他语言。"
        },
        {
          "code": "playwright",
          "reason": "结果依赖当前 Playwright Chromium 渲染，与目标浏览器可能存在差异。"
        },
        {
          "code": "bug-05-scope",
          "reason": "BUG-05 只检查自然出现的裂图，空态/加载态需人工或专项脚本补测。"
        }
      ],
      "weak_points": [
        "Banner 容器需同时具备标题、主视觉与 CTA；非常规 DOM 仍可能漏检。",
        "BUG-01 只报文字本身溢出可视框，并跳过装饰裁切、轮播轨道与 overflow:auto/scroll。",
        "BUG-02 重叠检测排除轮播箭头、绝对定位无文字点击控件、浮层与背景层。",
        "首批卡尺只硬判 SCN-01/02、STY-02、BUG-01/02/04 与 BUG-05 裂图轻检。"
      ],
      "schema_findings": [],
      "viewports": [
        800,
        1280,
        1440,
        1680,
        1920
      ],
      "viewport_results": {
        "800": {
          "viewport": "800x900",
          "banner": {
            "found": true,
            "selector": "#root > div.pb-12 > div.ad-page-content:nth-of-type(3) > div.hero__oUIVw:nth-of-type(1)",
            "source": "auto",
            "height": 240,
            "bbox": {
              "x": 24,
              "y": 85.7,
              "w": 752,
              "h": 240
            },
            "title": {
              "selector": "div.hero__oUIVw:nth-of-type(1) > div.content__iP99S:nth-of-type(2) > div.contentGroup__SJA0Q > div.textBlock__6JBw8:nth-of-type(1) > h1.title__YZmUP",
              "text": "金字塔广告",
              "fontSize": 32,
              "lineHeight": 40,
              "fontWeight": "700",
              "lines": 1,
              "bbox": {
                "x": 48,
                "y": 121.7,
                "w": 284,
                "h": 40
              }
            },
            "body": {
              "selector": "div.content__iP99S:nth-of-type(2) > div.contentGroup__SJA0Q > div.textBlock__6JBw8:nth-of-type(1) > div > p.desc__LhobQ.descClamped__YFuLd",
              "text": "一键在携程、Trip.com、携程商旅等多平台列表页提升流量，曝光免费，点击计费。已有超过10万家酒店使用过金字塔广告。",
              "fontSize": 16,
              "lineHeight": 24,
              "fontWeight": "400",
              "lines": 2,
              "bbox": {
                "x": 48,
                "y": 177.7,
                "w": 284,
                "h": 48
              }
            },
            "cta": {
              "selector": "div.hero__oUIVw:nth-of-type(1) > div.content__iP99S:nth-of-type(2) > div.contentGroup__SJA0Q > div.actionRow__P-Zps:nth-of-type(2) > button.he-trip-kit-ui-btn.he-trip-kit-ui-btn-primary",
              "text": "立即推广",
              "bbox": {
                "x": 48,
                "y": 249.7,
                "w": 88,
                "h": 40
              }
            },
            "hero": {
              "selector": "#root > div.pb-12 > div.ad-page-content:nth-of-type(3) > div.hero__oUIVw:nth-of-type(1) > div.heroVisual__D6no\\+:nth-of-type(1) > img.heroImg__bBfmj",
              "width": 428,
              "height": 240,
              "bbox": {
                "x": 348,
                "y": 85.7,
                "w": 428,
                "h": 240
              }
            },
            "gapTitleToBody": 16,
            "gapBodyToCta": 24
          },
          "horizontal_scroll": {
            "scrollWidth": 800,
            "innerWidth": 800
          },
          "screenshot": "screenshots/800x900-zh-CN-before.png"
        },
        "1280": {
          "viewport": "1280x900",
          "banner": {
            "found": true,
            "selector": "#root > div.pb-12 > div.ad-page-content:nth-of-type(3) > div.hero__oUIVw:nth-of-type(1)",
            "source": "auto",
            "height": 240,
            "bbox": {
              "x": 24,
              "y": 85.7,
              "w": 1232,
              "h": 240
            },
            "title": {
              "selector": "div.hero__oUIVw:nth-of-type(1) > div.content__iP99S:nth-of-type(2) > div.contentGroup__SJA0Q > div.textBlock__6JBw8:nth-of-type(1) > h1.title__YZmUP",
              "text": "金字塔广告",
              "fontSize": 32,
              "lineHeight": 40,
              "fontWeight": "700",
              "lines": 1,
              "bbox": {
                "x": 48,
                "y": 121.7,
                "w": 640,
                "h": 40
              }
            },
            "body": {
              "selector": "div.content__iP99S:nth-of-type(2) > div.contentGroup__SJA0Q > div.textBlock__6JBw8:nth-of-type(1) > div > p.desc__LhobQ",
              "text": "一键在携程、Trip.com、携程商旅等多平台列表页提升流量，曝光免费，点击计费。已有超过10万家酒店使用过金字塔广告。",
              "fontSize": 16,
              "lineHeight": 24,
              "fontWeight": "400",
              "lines": 2,
              "bbox": {
                "x": 48,
                "y": 177.7,
                "w": 640,
                "h": 48
              }
            },
            "cta": {
              "selector": "div.hero__oUIVw:nth-of-type(1) > div.content__iP99S:nth-of-type(2) > div.contentGroup__SJA0Q > div.actionRow__P-Zps:nth-of-type(2) > button.he-trip-kit-ui-btn.he-trip-kit-ui-btn-primary",
              "text": "立即推广",
              "bbox": {
                "x": 48,
                "y": 249.7,
                "w": 88,
                "h": 40
              }
            },
            "hero": {
              "selector": "#root > div.pb-12 > div.ad-page-content:nth-of-type(3) > div.hero__oUIVw:nth-of-type(1) > div.heroVisual__D6no\\+:nth-of-type(1) > img.heroImg__bBfmj",
              "width": 428,
              "height": 240,
              "bbox": {
                "x": 828,
                "y": 85.7,
                "w": 428,
                "h": 240
              }
            },
            "gapTitleToBody": 16,
            "gapBodyToCta": 24
          },
          "horizontal_scroll": {
            "scrollWidth": 1280,
            "innerWidth": 1280
          },
          "screenshot": "screenshots/1280x900-zh-CN-before.png"
        },
        "1440": {
          "viewport": "1440x900",
          "banner": {
            "found": true,
            "selector": "#root > div.pb-12 > div.ad-page-content:nth-of-type(3) > div.hero__oUIVw:nth-of-type(1)",
            "source": "auto",
            "height": 240,
            "bbox": {
              "x": 24,
              "y": 85.7,
              "w": 1392,
              "h": 240
            },
            "title": {
              "selector": "div.hero__oUIVw:nth-of-type(1) > div.content__iP99S:nth-of-type(2) > div.contentGroup__SJA0Q > div.textBlock__6JBw8:nth-of-type(1) > h1.title__YZmUP",
              "text": "金字塔广告",
              "fontSize": 32,
              "lineHeight": 40,
              "fontWeight": "700",
              "lines": 1,
              "bbox": {
                "x": 48,
                "y": 121.7,
                "w": 640,
                "h": 40
              }
            },
            "body": {
              "selector": "div.content__iP99S:nth-of-type(2) > div.contentGroup__SJA0Q > div.textBlock__6JBw8:nth-of-type(1) > div > p.desc__LhobQ",
              "text": "一键在携程、Trip.com、携程商旅等多平台列表页提升流量，曝光免费，点击计费。已有超过10万家酒店使用过金字塔广告。",
              "fontSize": 16,
              "lineHeight": 24,
              "fontWeight": "400",
              "lines": 2,
              "bbox": {
                "x": 48,
                "y": 177.7,
                "w": 640,
                "h": 48
              }
            },
            "cta": {
              "selector": "div.hero__oUIVw:nth-of-type(1) > div.content__iP99S:nth-of-type(2) > div.contentGroup__SJA0Q > div.actionRow__P-Zps:nth-of-type(2) > button.he-trip-kit-ui-btn.he-trip-kit-ui-btn-primary",
              "text": "立即推广",
              "bbox": {
                "x": 48,
                "y": 249.7,
                "w": 88,
                "h": 40
              }
            },
            "hero": {
              "selector": "#root > div.pb-12 > div.ad-page-content:nth-of-type(3) > div.hero__oUIVw:nth-of-type(1) > div.heroVisual__D6no\\+:nth-of-type(1) > img.heroImg__bBfmj",
              "width": 428,
              "height": 240,
              "bbox": {
                "x": 988,
                "y": 85.7,
                "w": 428,
                "h": 240
              }
            },
            "gapTitleToBody": 16,
            "gapBodyToCta": 24
          },
          "horizontal_scroll": {
            "scrollWidth": 1440,
            "innerWidth": 1440
          },
          "screenshot": "screenshots/1440x900-zh-CN-before.png"
        },
        "1680": {
          "viewport": "1680x900",
          "banner": {
            "found": true,
            "selector": "#root > div.pb-12 > div.ad-page-content:nth-of-type(3) > div.hero__oUIVw:nth-of-type(1)",
            "source": "auto",
            "height": 240,
            "bbox": {
              "x": 24,
              "y": 85.7,
              "w": 1632,
              "h": 240
            },
            "title": {
              "selector": "div.hero__oUIVw:nth-of-type(1) > div.content__iP99S:nth-of-type(2) > div.contentGroup__SJA0Q > div.textBlock__6JBw8:nth-of-type(1) > h1.title__YZmUP",
              "text": "金字塔广告",
              "fontSize": 32,
              "lineHeight": 40,
              "fontWeight": "700",
              "lines": 1,
              "bbox": {
                "x": 48,
                "y": 133.7,
                "w": 883.8,
                "h": 40
              }
            },
            "body": {
              "selector": "div.content__iP99S:nth-of-type(2) > div.contentGroup__SJA0Q > div.textBlock__6JBw8:nth-of-type(1) > div > p.desc__LhobQ",
              "text": "一键在携程、Trip.com、携程商旅等多平台列表页提升流量，曝光免费，点击计费。已有超过10万家酒店使用过金字塔广告。",
              "fontSize": 16,
              "lineHeight": 24,
              "fontWeight": "400",
              "lines": 1,
              "bbox": {
                "x": 48,
                "y": 189.7,
                "w": 883.8,
                "h": 24
              }
            },
            "cta": {
              "selector": "div.hero__oUIVw:nth-of-type(1) > div.content__iP99S:nth-of-type(2) > div.contentGroup__SJA0Q > div.actionRow__P-Zps:nth-of-type(2) > button.he-trip-kit-ui-btn.he-trip-kit-ui-btn-primary",
              "text": "立即推广",
              "bbox": {
                "x": 48,
                "y": 237.7,
                "w": 88,
                "h": 40
              }
            },
            "hero": {
              "selector": "#root > div.pb-12 > div.ad-page-content:nth-of-type(3) > div.hero__oUIVw:nth-of-type(1) > div.heroVisual__D6no\\+:nth-of-type(1) > img.heroImg__bBfmj",
              "width": 428,
              "height": 240,
              "bbox": {
                "x": 1228,
                "y": 85.7,
                "w": 428,
                "h": 240
              }
            },
            "gapTitleToBody": 16,
            "gapBodyToCta": 24
          },
          "horizontal_scroll": {
            "scrollWidth": 1680,
            "innerWidth": 1680
          },
          "screenshot": "screenshots/1680x900-zh-CN-before.png"
        },
        "1920": {
          "viewport": "1920x900",
          "banner": {
            "found": true,
            "selector": "#root > div.pb-12 > div.ad-page-content:nth-of-type(3) > div.hero__oUIVw:nth-of-type(1)",
            "source": "auto",
            "height": 240,
            "bbox": {
              "x": 24,
              "y": 85.7,
              "w": 1872,
              "h": 240
            },
            "title": {
              "selector": "div.hero__oUIVw:nth-of-type(1) > div.content__iP99S:nth-of-type(2) > div.contentGroup__SJA0Q > div.textBlock__6JBw8:nth-of-type(1) > h1.title__YZmUP",
              "text": "金字塔广告",
              "fontSize": 32,
              "lineHeight": 40,
              "fontWeight": "700",
              "lines": 1,
              "bbox": {
                "x": 48,
                "y": 133.7,
                "w": 883.8,
                "h": 40
              }
            },
            "body": {
              "selector": "div.content__iP99S:nth-of-type(2) > div.contentGroup__SJA0Q > div.textBlock__6JBw8:nth-of-type(1) > div > p.desc__LhobQ",
              "text": "一键在携程、Trip.com、携程商旅等多平台列表页提升流量，曝光免费，点击计费。已有超过10万家酒店使用过金字塔广告。",
              "fontSize": 16,
              "lineHeight": 24,
              "fontWeight": "400",
              "lines": 1,
              "bbox": {
                "x": 48,
                "y": 189.7,
                "w": 883.8,
                "h": 24
              }
            },
            "cta": {
              "selector": "div.hero__oUIVw:nth-of-type(1) > div.content__iP99S:nth-of-type(2) > div.contentGroup__SJA0Q > div.actionRow__P-Zps:nth-of-type(2) > button.he-trip-kit-ui-btn.he-trip-kit-ui-btn-primary",
              "text": "立即推广",
              "bbox": {
                "x": 48,
                "y": 237.7,
                "w": 88,
                "h": 40
              }
            },
            "hero": {
              "selector": "#root > div.pb-12 > div.ad-page-content:nth-of-type(3) > div.hero__oUIVw:nth-of-type(1) > div.heroVisual__D6no\\+:nth-of-type(1) > img.heroImg__bBfmj",
              "width": 428,
              "height": 240,
              "bbox": {
                "x": 1468,
                "y": 85.7,
                "w": 428,
                "h": 240
              }
            },
            "gapTitleToBody": 16,
            "gapBodyToCta": 24
          },
          "horizontal_scroll": {
            "scrollWidth": 1920,
            "innerWidth": 1920
          },
          "screenshot": "screenshots/1920x900-zh-CN-before.png"
        }
      },
      "screenshots": {
        "800": "screenshots/800x900-zh-CN-before.png",
        "1280": "screenshots/1280x900-zh-CN-before.png",
        "1440": "screenshots/1440x900-zh-CN-before.png",
        "1680": "screenshots/1680x900-zh-CN-before.png",
        "1920": "screenshots/1920x900-zh-CN-before.png"
      },
      "shots": true,
      "shotMeta": {
        "800": {
          "vp": [
            800,
            900
          ],
          "screenshot": "screenshots/800x900-zh-CN-before.png"
        },
        "1280": {
          "vp": [
            1280,
            900
          ],
          "screenshot": "screenshots/1280x900-zh-CN-before.png"
        },
        "1440": {
          "vp": [
            1440,
            900
          ],
          "screenshot": "screenshots/1440x900-zh-CN-before.png"
        },
        "1680": {
          "vp": [
            1680,
            900
          ],
          "screenshot": "screenshots/1680x900-zh-CN-before.png"
        },
        "1920": {
          "vp": [
            1920,
            900
          ],
          "screenshot": "screenshots/1920x900-zh-CN-before.png"
        }
      },
      "rules_version": "1.3.2",
      "checked_at": "2026-12-27T06:22:32.292Z"
    }
  ],
  "FEISHU_LOGS": [],
  "REPO_SUB_SKILLS": [
    {
      "name": "b-design-system",
      "desc": {
        "zh": "按 B-Design System 生成、优化或检查设计方案；必须与同目录 references 一起使用",
        "en": "Generate, refine or check B-Design System schemes; must ship with references"
      }
    },
    {
      "name": "banner-spec",
      "desc": {
        "zh": "运营 Banner 的 240/200px 高度、5 档视口、主视觉与文案净距",
        "en": "Banner 240/200px height, 5 viewports, hero visual and copy spacing"
      }
    },
    {
      "name": "ebk-promo-page-spec",
      "desc": {
        "zh": "宣传页母规则、容器结构，以及 Banner 与核心利益点拼合",
        "en": "Promo page rules, containers, Banner and core benefit composition"
      }
    },
    {
      "name": "ebk-qa-source-guard",
      "desc": {
        "zh": "质检总控：路由 3 个规范 Skill，执行 17 项规则（v1.3.2）并输出报错单",
        "en": "QA router: routes 3 spec skills, runs 17 rules (v1.3.2), outputs findings"
      }
    },
    {
      "name": "ebk-qa-fix-guide",
      "desc": {
        "zh": "把报错清单翻译成可复制的源码级改法，修完交回复查",
        "en": "Turns findings into copyable source-level fixes, then returns for re-check"
      }
    },
    {
      "name": "ebk-qa-comfort-review",
      "desc": {
        "zh": "一期硬伤清零后做二期舒适度评估，只给建议，不拦提测",
        "en": "Phase 2 comfort review after blockers clear; advisory only, non-blocking"
      }
    }
  ],
  "PILOT_RULES": [
    {
      "id": "STY-01",
      "dim": {
        "zh": "组件组合与排布",
        "en": "Composition & Layout"
      },
      "name": {
        "zh": "颜色走变量",
        "en": "Use color tokens"
      },
      "desc": {
        "zh": "业务新代码可确认的写死色值可拦截。装饰性 SVG / 渐变，以及尚未提供 Token 映射的颜色，记 track 或待确认，不硬判业务写死色。",
        "en": "Confirmable hardcoded colors in new business code can be blocked. Decorative SVG / gradients, and colors without a Token map, are tracked or left pending rather than treated as business hardcoded colors."
      },
      "scenes": {
        "zh": "B 端通用页 · 宣传页 · 线上巡检",
        "en": "B-end · Promo · Prod readonly"
      }
    },
    {
      "id": "STY-02",
      "dim": {
        "zh": "组件组合与排布",
        "en": "Composition & Layout"
      },
      "name": {
        "zh": "禁止纯黑文字",
        "en": "No pure-black text"
      },
      "desc": {
        "zh": "文字计算色值不得为 #000000 / rgb(0,0,0)。",
        "en": "Computed text color must not be #000000 / rgb(0,0,0)."
      },
      "scenes": {
        "zh": "B 端通用页 · 宣传页 · 线上巡检",
        "en": "B-end · Promo · Prod readonly"
      }
    },
    {
      "id": "STY-03",
      "dim": {
        "zh": "组件组合与排布",
        "en": "Composition & Layout"
      },
      "name": {
        "zh": "间距落 8px 阶梯",
        "en": "8px spacing scale"
      },
      "desc": {
        "zh": "间距落在 8px 阶梯，规范见 layout.md。一期 save_for_phase2，默认 track，不阻断。",
        "en": "Spacing follows the 8px scale in layout.md. Marked save_for_phase2; phase 1 defaults to track and does not block."
      },
      "scenes": {
        "zh": "B 端通用页 · 宣传页 · 线上巡检",
        "en": "B-end · Promo · Prod readonly"
      }
    },
    {
      "id": "CMP-01",
      "dim": {
        "zh": "组件组合与排布",
        "en": "Composition & Layout"
      },
      "name": {
        "zh": "不手写基础控件",
        "en": "No hand-built controls"
      },
      "desc": {
        "zh": "基础控件使用标准组件，不手写替代。",
        "en": "Use standard controls instead of hand-built replacements."
      },
      "scenes": {
        "zh": "B 端通用页 · 宣传页",
        "en": "B-end · Promo"
      }
    },
    {
      "id": "CMP-02",
      "dim": {
        "zh": "组件组合与排布",
        "en": "Composition & Layout"
      },
      "name": {
        "zh": "不强改新组件",
        "en": "Do not restyle new components"
      },
      "desc": {
        "zh": "业务页面不得用 CSS 覆盖组件内部颜色；组件默认主色 / 状态色由组件库负责。",
        "en": "Business pages must not override component inner colors with CSS; default primary and state colors belong to the component library."
      },
      "scenes": {
        "zh": "B 端通用页 · 宣传页",
        "en": "B-end · Promo"
      }
    },
    {
      "id": "CMP-03",
      "dim": {
        "zh": "组件组合与排布",
        "en": "Composition & Layout"
      },
      "name": {
        "zh": "同区最多 1 个主按钮",
        "en": "One primary CTA per area"
      },
      "desc": {
        "zh": "同一操作区最多保留 1 个主按钮。一期 save_for_phase2，默认 track，不阻断。",
        "en": "Keep at most one primary CTA in the same action area. Marked save_for_phase2; phase 1 defaults to track and does not block."
      },
      "scenes": {
        "zh": "B 端通用页 · 宣传页 · 线上巡检",
        "en": "B-end · Promo · Prod readonly"
      }
    },
    {
      "id": "CMP-04",
      "dim": {
        "zh": "组件组合与排布",
        "en": "Composition & Layout"
      },
      "name": {
        "zh": "纯图标按钮有提示",
        "en": "Icon buttons need hints"
      },
      "desc": {
        "zh": "纯图标按钮的可访问名称通过组件库或轮播组件自带能力实现（如 nextArrow / prevArrow、Button + icon、组件 Tooltip / aria）。不得引导改为手写原生 button，避免与 CMP-01 冲突。图标需满足非文本对比度 ≥ 3:1。",
        "en": "Icon-only accessible names come from the component library or carousel built-ins (nextArrow / prevArrow, Button + icon, component Tooltip / aria). Do not switch to hand-written native buttons, which would conflict with CMP-01. Icons need non-text contrast ≥ 3:1."
      },
      "scenes": {
        "zh": "B 端通用页 · 宣传页 · 线上巡检",
        "en": "B-end · Promo · Prod readonly"
      }
    },
    {
      "id": "SCN-01",
      "dim": {
        "zh": "固定业务场景",
        "en": "Fixed Business Scenes"
      },
      "name": {
        "zh": "Banner 高度/字号/净距",
        "en": "Banner height, type and spacing"
      },
      "desc": {
        "zh": "高度仅 240/200px；标题 32/40，正文 16/24；标题到正文 16px，正文到 CTA 24px。",
        "en": "Height 240/200px; title 32/40, body 16/24; title-to-body 16px, body-to-CTA 24px."
      },
      "scenes": {
        "zh": "宣传页 · 线上巡检含 Banner",
        "en": "Promo · Prod readonly with Banner"
      }
    },
    {
      "id": "SCN-02",
      "dim": {
        "zh": "固定业务场景",
        "en": "Fixed Business Scenes"
      },
      "name": {
        "zh": "Banner 5 种宽度右图不缩放",
        "en": "Banner hero stays unscaled"
      },
      "desc": {
        "zh": "视口 800/1280/1440/1680/1920；主视觉右侧锚定且禁止缩放。",
        "en": "Viewports 800/1280/1440/1680/1920; hero is right-anchored and must not scale."
      },
      "scenes": {
        "zh": "宣传页 · 线上巡检含 Banner",
        "en": "Promo · Prod readonly with Banner"
      }
    },
    {
      "id": "BUG-01",
      "dim": {
        "zh": "界面缺陷与异常态",
        "en": "UI Defects & Exception States"
      },
      "name": {
        "zh": "文字截断与超出边框",
        "en": "Text truncation and overflow"
      },
      "desc": {
        "zh": "文字截断或超出边框直接报错。",
        "en": "Text truncation or overflow is a blocker."
      },
      "scenes": {
        "zh": "B 端通用页 · 宣传页 · 线上巡检",
        "en": "B-end · Promo · Prod readonly"
      }
    },
    {
      "id": "BUG-02",
      "dim": {
        "zh": "界面缺陷与异常态",
        "en": "UI Defects & Exception States"
      },
      "name": {
        "zh": "元素互相遮挡/异常横滚",
        "en": "Overlap and unexpected scroll"
      },
      "desc": {
        "zh": "非浮层遮挡或非预期整页横滚报错。",
        "en": "Non-overlay overlap or unexpected page-level horizontal scroll is blocked."
      },
      "scenes": {
        "zh": "B 端通用页 · 宣传页 · 线上巡检",
        "en": "B-end · Promo · Prod readonly"
      }
    },
    {
      "id": "BUG-03",
      "dim": {
        "zh": "界面缺陷与异常态",
        "en": "UI Defects & Exception States"
      },
      "name": {
        "zh": "多语言撑破 / 漏翻",
        "en": "i18n overflow or missing copy"
      },
      "desc": {
        "zh": "长语种撑破直接报错；漏翻结合 Shark 等词条库判别。",
        "en": "Long-locale overflow is blocked; missing translation is checked against i18n catalogs."
      },
      "scenes": {
        "zh": "B 端通用页 · 宣传页 · 线上巡检",
        "en": "B-end · Promo · Prod readonly"
      }
    },
    {
      "id": "BUG-04",
      "dim": {
        "zh": "界面缺陷与异常态",
        "en": "UI Defects & Exception States"
      },
      "name": {
        "zh": "乱码或占位符残留",
        "en": "Garbled text or leftover placeholders"
      },
      "desc": {
        "zh": "可见文本不得残留 undefined、NaN、null、{{...}}、???。",
        "en": "Visible text must not leave undefined, NaN, null, {{...}} or ???."
      },
      "scenes": {
        "zh": "B 端通用页 · 宣传页 · 线上巡检",
        "en": "B-end · Promo · Prod readonly"
      }
    },
    {
      "id": "BUG-05",
      "dim": {
        "zh": "界面缺陷与异常态",
        "en": "UI Defects & Exception States"
      },
      "name": {
        "zh": "空态/裂图兜底与加载态",
        "en": "Empty, broken image and loading states"
      },
      "desc": {
        "zh": "空态、裂图和加载态必须有兜底；线上巡检只看自然出现的状态。",
        "en": "Empty, broken-image and loading states need fallbacks; prod readonly only inspects naturally shown states."
      },
      "scenes": {
        "zh": "B 端通用页 · 宣传页 · 线上巡检",
        "en": "B-end · Promo · Prod readonly"
      }
    },
    {
      "id": "A11Y-01",
      "dim": {
        "zh": "交互反馈与无障碍",
        "en": "Interaction & Accessibility"
      },
      "name": {
        "zh": "对比度与点击热区",
        "en": "Contrast and hit targets"
      },
      "desc": {
        "zh": "WCAG 2.2 AA：正文 ≥ 4.5:1，大字 ≥ 3:1，图标非文本 ≥ 3:1，热区 ≥ 24×24px。组件默认色对比度由组件库负责；不达标时记 track 或归为组件库问题，不判业务阻断。一期 save_for_phase2，默认 track，不阻断。",
        "en": "WCAG 2.2 AA: body ≥ 4.5:1, large text ≥ 3:1, icon non-text ≥ 3:1, target ≥ 24×24px. Default component color contrast belongs to the library; shortfalls are tracked or treated as library issues, not business blockers. Marked save_for_phase2; phase 1 defaults to track and does not block."
      },
      "scenes": {
        "zh": "B 端通用页 · 宣传页 · 线上巡检",
        "en": "B-end · Promo · Prod readonly"
      }
    },
    {
      "id": "A11Y-02",
      "dim": {
        "zh": "交互反馈与无障碍",
        "en": "Interaction & Accessibility"
      },
      "name": {
        "zh": "基础交互态与焦点反馈",
        "en": "Interaction states and focus"
      },
      "desc": {
        "zh": "可见键盘焦点框由组件库负责。业务页不得用自定义 outline 覆盖组件焦点样式，也不得用 outline:none 去掉焦点且不提供替代。组件库未就绪时记 track，不阻断。一期 save_for_phase2，默认 track。",
        "en": "Visible keyboard focus belongs to the component library. Pages must not override focus styles or remove focus with outline:none without a replacement. If the library is not ready, track and do not block. Marked save_for_phase2; phase 1 defaults to track."
      },
      "scenes": {
        "zh": "B 端通用页 · 宣传页",
        "en": "B-end · Promo"
      }
    },
    {
      "id": "LAY-01",
      "dim": {
        "zh": "组件组合与排布",
        "en": "Composition & Layout"
      },
      "name": {
        "zh": "同级信息对齐一致性",
        "en": "Sibling alignment consistency"
      },
      "desc": {
        "zh": "同一行或同组并列元素需同一基线对齐（容差 ≤ 1px）、相邻间距一致（差 ≤ 1px）；空值或占位仍保持基线与等距。权重 25。一期默认 track，不阻断。",
        "en": "Sibling items in a row or group share one baseline (tolerance ≤ 1px) and consistent adjacent gaps (delta ≤ 1px); empty or placeholder values keep the same baseline and spacing. Weight 25. Phase 1 defaults to track and does not block."
      },
      "scenes": {
        "zh": "B 端通用页 · 宣传页 · 线上巡检",
        "en": "B-end · Promo · Prod readonly"
      }
    }
  ],
  "SCENE_SCOPES": [
    {
      "name": {
        "zh": "B 端通用页",
        "en": "B-end general pages"
      },
      "desc": {
        "zh": "列表、表格、详情、表单、工作台启用 15 项，关闭 SCN-01 / SCN-02，含 LAY-01。",
        "en": "Lists, tables, detail, forms and workbenches enable 15 rules, skip SCN-01 / SCN-02, and include LAY-01."
      },
      "code": "b_end_general · 15"
    },
    {
      "name": {
        "zh": "营销宣传页 / 含运营 Banner",
        "en": "Promo pages with Banner"
      },
      "desc": {
        "zh": "启用全部 17 项，含 Banner 高度、字号、净距、右图不缩放和 LAY-01。",
        "en": "Enables all 17 rules, including Banner height, type, spacing, unscaled hero and LAY-01."
      },
      "code": "promo_banner · 17"
    },
    {
      "name": {
        "zh": "线上只读巡检",
        "en": "Production readonly inspection"
      },
      "desc": {
        "zh": "启用 12 项只读子集（含 LAY-01）；页面含 Banner 时另加 SCN-01 / SCN-02。关闭 CMP-01 / CMP-02 / A11Y-02。LAY-01 只检查巡检时自然出现的空值或占位状态。",
        "en": "Enables a 12-rule readonly subset including LAY-01; add SCN-01 / SCN-02 when a Banner is present. CMP-01 / CMP-02 / A11Y-02 stay off. LAY-01 only inspects empty or placeholder states that appear naturally."
      },
      "code": "prod_readonly · 12"
    }
  ],
  "RULES_VERSION": "1.3.2"
};
