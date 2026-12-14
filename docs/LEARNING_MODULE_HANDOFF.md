# Learning Module — 交接文档 (Handoff)

> **生成时间:** 2026-08-15
> **来源会话:** "Learning module"（sessionId `533d8045-314d-4cb2-ad23-f35435be1f92`）
> **完整转录（100% 原文历史）:** `~/.claude/projects/D--ObsidianNotes-PersonalWiki-Taomony-v2--/533d8045-314d-4cb2-ad23-f35435be1f92.jsonl`
> **用途:** 新聊天窗口无缝接手，无需重读旧窗口。

---

## 0. 给新窗口的启动说明（先读这里）

1. **真实项目路径:** `D:\ObsidianNotes\PersonalWiki\Taomony-v2开发\Developertaomony-v2`
2. **路径陷阱:** `Taomony-v2  开发`（两个空格）是一个**符号链接**，指向 `Taomony-v2开发`（无空格）。两者内容相同，但**真实目录是无空格的那个**。开新窗口时请直接用无空格路径，避免再次踩"改名导致窗口失效"的坑。
3. 项目内有 `CLAUDE.md`（行为准则：先想清楚再写代码、简洁优先、精准修改、目标驱动）和 graphify 知识图谱，开工前先读 `CLAUDE.md`。
4. 代码问题优先用 `graphify query "<问题>"`（当 `graphify-out/graph.json` 存在时）。

---

## 1. 项目是什么

**Taomony v2** — 围绕"道"智慧的 5 个核心模块：

| 模块 | 路由 | 状态 |
|---|---|---|
| Learning | `/learning` | **本次工作对象** |
| Meditate | `/meditate` | — |
| Sleep | `/sleep` | — |
| Eating | `/tao-weight` | — |
| Resonance | `/harmony-resonance` | — |

Learning 模块是个人探索系统，产品宪法见 `docs/LEARNING_MODULE_SPEC.md`（**最高权威**）。

---

## 2. 当前状态：内容生产已 100% 完成 ✅

**结论：8 个 Scenario 全部完成 ChatGPT 英文审核 + 已集成进 `learningMock.js`（v2）+ 所有 Quality Gates 通过 + Build 通过（1.23s）。**

### 8 个 Scenario 总览

| # | Scenario | slug | Journey 标题（最终） | 时长 | 文档状态 |
|---|---|---|---|---|---|
| 1 | Anxiety | `flow-with-uncertainty` | Moving with Uncertainty | 见代码 | Approved（待标 Published） |
| 2 | Overthinking | `quiet-the-mind` | 保持 | 见代码 | Approved（待标 Published） |
| 3 | Attachment | `the-art-of-letting-go` | Holding Without Holding On | 14→**7 天** | Approved（待标 Published） |
| 4 | Feeling Behind | Golden Sample | — | — | **Published** ✅ |
| 5 | Burnout | `restore-your-spirit` | Returning to Your Natural Rhythm | **14 天** | Approved（待标 Published） |
| 6 | Financial Anxiety | `enough-is-wealth` | Discovering Enough | 见代码 | Approved（待标 Published） |
| 7 | Digital Distraction | `return-to-presence` | Return to Presence | **7 天** | Approved（待标 Published） |
| 8 | Self-Acceptance | `embrace-your-nature` | Discovering Your Nature | **14 天** | Approved（待标 Published） |

### 所有场景的统一变更（Batch 1 / 2-A / 2-B 完成后）

- Scenario description: v1 → v2
- Perspective: 全部重写为 v2（3 段弧：用户经历 → Tao 转换 → 开放式邀请；无 "The Tao says"、无章节引用、无 "we/us"、无命令式语言）
- Journey: 3 → **4 个 explorations**（Awareness → Observation → Practice → Integration）
- `intention` 字段：从空 → 全部填写
- 所有 mapping 的 `humanQuestion` + `connection`：从空 → 全部填写
- 所有实体 `version`: 1 → 2；`contentVersions`: `{ perspective: 2, journey: 2 }`
- 语言禁令（SPEC §1.4）：0 命中

### 关键决策记录

1. **Self-Acceptance 时长 = 14 天**（曾纠结 7 vs 14，已 RESOLVED）— `durationDays: 14`，Introduction "A 14-day exploration"，exploration day-ranges Day 1–3 / 4–7 / 8–11 / 12–14 内部一致
2. **Digital Distraction = 7 天**（保持不变）
3. **Attachment = 14 → 7 天**（匹配内容密度）
4. Journey 标题重命名（避免命令式/艺术腔）：
   - "Flow with Uncertainty" → "Moving with Uncertainty"
   - "The Art of Letting Go" → "Holding Without Holding On"
   - "Restore Your Spirit" → "Returning to Your Natural Rhythm"
   - "Enough is Wealth" → "Discovering Enough"
   - "Embrace Your Nature" → "Discovering Your Nature"

### 过程中发现并修复的工程 bug

- **`JourneyView.jsx` 到期时间硬编码 15 天** → 改为 `journey.durationDays` 驱动（现 7/14 天各自正确）
- 同批修复：`src/data/journeyStore.js`、`src/pages/ScenarioDetail.jsx`、`src/components/learning/JourneyIntroduction.jsx`、`src/pages/JourneyView.jsx`

---

## 3. 剩余待办（只剩文档收尾）

代码层面已全部完成。**`learningMock.js` 没有 status/published 字段，"Published" 状态只存在于文档跟踪中。** 剩余工作：

1. ⬜ 更新 `docs/LEARNING_CONTENT_REVIEW_STATUS.md`：
   - "Full Scenario Audit" 表中，把 7 个 scenario 从 `Approved` 改为 `Published`（只有 Feeling Behind 目前是 Published）
   - 顶部 `Updated:` 日期从 2026-08-09 改为当前日期
   - 底部过时的 "Next Actions"（第 2–7 条实际已完成）和 "Content Requiring ChatGPT English Review" 段落标记为已完成/归档
2. ⬜ （可选）最终 `npm run build` + 手动验收一次
3. ⬜ （可选）如要正式上线，确认 8 个 Scenario 在 UI 中都能正常走通完整链

---

## 4. 关键文件地图

| 文件 | 作用 |
|---|---|
| `src/data/learningMock.js` | **核心数据**：6 Dimensions, 8 Scenarios, 8 Journeys, Mappings（已全部 v2） |
| `src/data/journeyStore.js` | Journey 生命周期（localStorage，待迁移 Supabase） |
| `src/pages/JourneyView.jsx` | Journey 探索内容页（本次修复到期时间） |
| `src/pages/ScenarioDetail.jsx` | 核心转换页 Life → Perspective → Journey |
| `src/components/learning/JourneyIntroduction.jsx` | Journey 引言 |
| `docs/LEARNING_MODULE_SPEC.md` | **产品宪法（最高权威）** |
| `docs/LEARNING_CONTENT_ARCHITECTURE.md` | 内容架构 + Quality Gates（§2.7/3.5/4.5/5.9/7.1） |
| `docs/LEARNING_CONTENT_REVIEW_STATUS.md` | 状态跟踪（本次唯一需要收尾的文件） |
| `CLAUDE.md` | 项目行为准则 + 技术栈 + 路由 + 目录结构 |

---

## 5. 内容生产工作流（未来继续用）

```
1. Structure Design  → 标记 "Draft"
2. English text 起草 → 标记 "Review Required"
3. ChatGPT 英文审核通过 → 标记 "Approved"
4. 集成进 learningMock.js → 标记 "Published"
```

**铁律：工程 AI 不写、不批准英文内容。所有面向用户的英文内容必须经 ChatGPT 审核。**
每个实体带 `version` 字段；更新时递增，**绝不覆盖已发布版本**（用户可能已归档）。

---

## 6. 技术栈速查

React 19 + Vite 8 · Tailwind CSS 4 · React Router 7 · Lucide React · Supabase · Playfair Display / Lato / Noto Serif SC

---

> **交接完成。** 新窗口从这份文档 + `LEARNING_CONTENT_REVIEW_STATUS.md` 即可完全接手，无需回读 5.3MB 的旧转录。
