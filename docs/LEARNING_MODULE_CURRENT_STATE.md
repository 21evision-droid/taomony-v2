# Learning Module — 当前状态交接文档

> **生成时间:** 2026-12-08
> **用途:** 补上「Learning module（2）」会话（2026-09-12，local_876fc0db，56 轮）逐字稿丢失后的上下文窟窿。
> **依据:** 当前代码（`src/`）+ 现有文档 + AgentMemory 记忆（本会话 `memory_export` 全量核对）。**以代码为准**，无法反推的部分已标注。
> **背景:** 「Learning module（2）」与更早的「Learning module」（533d8045）逐字稿都在桌面端会话迁移中丢失，本文档从可追溯来源重建，是**当前权威现状**。

---

## 0. 给新窗口的三句话

1. **真实路径** `D:\ObsidianNotes\PersonalWiki\Taomony-v2开发\Developertaomony-v2`（无空格）；`Taomony-v2  开发`（双空格）是符号链接，勿用。
2. **产品宪法** `docs/LEARNING_MODULE_SPEC.md` 是最高权威（内容/交互规则）；本文档只回答"当前代码是什么样"。
3. **内容生产历史**见 `docs/LEARNING_MODULE_HANDOFF.md`（2026-08-15）——8 个 Scenario 的英文文案审核、命名决策、Quality Gates 都记在那里。

---

## 1. 数据模型（`src/data/learningMock.js`，全 v2）

| 实体 | 数量 | 关键字段 |
|---|---|---|
| `LIFE_DIMENSIONS` | 6 | id / slug / titleEn / subtitleEn / icon / sortOrder / version |
| `SCENARIO_TAGS` | 8 | id / slug / titleEn / descriptionEn / dimensionIds[] / **status('published')** |
| `SPECIFIC_CHALLENGES` | 每维度若干 | label + scenarioId（把维度下的挑战映射到 scenario） |
| `TAO_JOURNEYS` | 8 | id / scenarioId / slug / titleEn / durationDays(7\|14) / perspective / content / isPrimary |
| `TAO_MAPPINGS` | 多组 | scenarioId / taoPrincipleEn / chapterNumber / chapterExcerptEn / humanQuestion / connection / version |

**查询函数:** `getDimensionBySlug` / `getScenarioBySlug` / `getSpecificChallenges` / `getJourneyForScenario` / `getMappingsForScenario`

**关键点:**
- **scenario slug 与 journey slug 是两套**，靠 `scenarioId` 关联。例：scenario `anxiety` → journey `flow-with-uncertainty`。
- **`status` 字段已存在**，8 个 Scenario 全部 `'published'`。⚠️ Aug 15 handoff 写"learningMock.js 没有 status 字段"是**过时信息**——该字段是之后加的。
- **Feeling Behind 已有完整 Journey**（`returning-to-your-own-path`）。Aug 15 handoff 把它标为"Golden Sample（无 journey）"，也是之后补上的。

8 个 Scenario slug（id）: `anxiety` / `overthinking` / `attachment` / `feeling-behind` / `burnout` / `financial-anxiety` / `digital-distraction` / `self-acceptance`

Journey 结构（每个）:
```
{
  id, scenarioId, slug, titleEn, durationDays, isPrimary,
  perspective: { currentPerception, perspectiveShift, innerTransformation },  // 3 段弧
  content: {
    introduction,                    // 多行文本
    practices: [                     // 4 个 explorations
      { order, title, invitation, purpose, durationHint }
    ],
    closingReflection: [ ... ],      // 收尾问题
    harvest: [ { id, text } ],       // Harvest 可选项
  }
}
```

---

## 2. 页面流（路由链）

```
/learning                                    LearningHome        6 维度转盘 + TaoMapCard
/learning/:dimensionSlug                     DimensionScenarios  该维度 Specific Challenges 转盘（仅 status==='published' 可进）
/learning/scenario/:scenarioSlug             ScenarioDetail      转换页: Challenge → Tao Perspective → Tao Passage → Journey Introduction → Begin
/learning/journey/:journeyId                 JourneyView         Introduction / 4 Explorations / Harvest / Closing Questions / Continue to Reflection
/learning/journey/:journeyId/reflection      JourneyReflection   ReflectionSpace + Close Journey（关闭时 auto-publish 到 Resonance）
/learning/archive                            LearningArchive     已关闭/过期 journey 归档
```

**路由陷阱:** 静态段（`scenario`/`journey`/`archive`）必须在动态 `:dimensionSlug` 之前，否则会被当成维度 slug 吞掉（见 `src/App.jsx`）。

---

## 3. 生命周期（`src/data/journeyStore.js`，localStorage）

- **key:** `taomony_learning_journeys`
- **`CYCLE_DAYS = 15`** —— 周期窗口，**独立于 `durationDays`**（7 天探索不会被 7 天切断）。
- `beginJourney(id, durationDays)`: 建 active journey，带 attempt 计数器，`expiresAt = now + 15 天`。
- `closeJourney(id, reflection)`: active → archive（status `'closed'`）。
- 读时**自动过期**: 过期 → archive（status `'expired'`）。归档记录**永不复写真实日期**（历史只读）。
- **Engagements**（探索≠任务）: `explored` / `partially_explored` / `not_sure`，外加 `skipped`（跳过，与 engagement 互斥）。
- **顺序解锁** `getActiveOrder`: 日历日门控——前一个 exploration 在**前一个自然日** resolved 后，次日才解锁下一个；当天完成不立即解锁。
- **`isJourneyComplete`**: 第一个 exploration 必须真 engaged（不能 skipped）且全部 resolved → 门控 `Continue to Reflection`。

---

## 4. Harvest（`src/data/harvestStore.js`，localStorage）

- **key:** `taomony_learning_harvests`
- 只存**选中的 option id 数组**，不存文案（文案由内容团队后续 curated）。

---

## 5. Reflection（`src/data/reflectionStore.js`，**Supabase，非 localStorage**）

- 模块无关: `saveReflection({ source, sourceDetail, content })` → `reflections` 表。
- `source`: `'learning'` | `'meditate'` | `'sleep'` | `'eating'`；`sourceDetail` 如 journey title。
- 附带 reactions: likes / comments（`reflection_likes` / `reflection_comments` 表）。
- `JourneyReflection` 关闭时**自动 publish**（除非用户取消勾选 share）。

---

## 6. 关键设计原则（代码注释反复强调）

- 无进度条、无 streak、无完成百分比、无评分、无评价 —— **"engagement, not achievement"**。
- 禁用语: `Complete` / `Completed` / `Failed` / `Incomplete`（用 "close/closed" 替代）。
- `Expired ≠ Failed` —— 过期只是关闭一个周期，不是失败。

---

## 7. 与 AgentMemory 的差异（记忆已过时，以代码为准）

| 记忆 | 记忆说 | 当前代码 |
|---|---|---|
| `mem_mtk53yat`（2026-09-02） | "Continue to Reflection 门控是 deferred，暂不实现" | **已实现**：`JourneyView` 用 `isJourneyComplete` 门控（`JourneyView.jsx:235-263`） |

> 推断：这条 deferred 需求在 9/2 之后（大概率就是丢失的 9/12「Learning module（2）」会话）落地了。

---

## 8. 待办 / 迁移

1. **Phase 2 迁 Supabase**: `journeyStore` / `harvestStore` → Supabase 表。`journeyStore.js` 末尾已写好映射注释（`user_journeys` / `user_journey_reflections`），函数签名保持不变即可。
2. **文档收尾**（Aug 15 handoff §3 遗留）: `docs/LEARNING_CONTENT_REVIEW_STATUS.md` 里 7 个 scenario 仍标 `Approved` 未改 `Published`（代码层面 `status` 字段其实已经全是 `published`，只有文档跟踪滞后）。

---

## 9. 关键文件地图

| 文件 | 作用 |
|---|---|
| `src/data/learningMock.js` | 核心数据（6 维度 / 8 场景 / 8 journey / mappings，全 v2） |
| `src/data/journeyStore.js` | Journey 生命周期 + engagement（localStorage） |
| `src/data/harvestStore.js` | Harvest 选择（localStorage） |
| `src/data/reflectionStore.js` | Reflection 发布到 Resonance（Supabase） |
| `src/pages/LearningHome.jsx` | 6 维度入口 |
| `src/pages/DimensionScenarios.jsx` | 维度 → Specific Challenges |
| `src/pages/ScenarioDetail.jsx` | 核心转换页 |
| `src/pages/JourneyView.jsx` | Journey 探索页（顺序解锁 + Harvest + 门控） |
| `src/pages/JourneyReflection.jsx` | 反思 + 关闭 |
| `src/pages/LearningArchive.jsx` | 归档 |
| `src/components/learning/*` | TaoWheel / TaoMapCard / TaoPerspectiveView / TaoPassageView / ExplorationCard / HarvestSpace / ReflectionSpace / JourneyIntroduction / JourneyStatus |
| `docs/LEARNING_MODULE_SPEC.md` | 产品宪法（最高权威） |
| `docs/LEARNING_MODULE_HANDOFF.md` | 2026-08-15 内容生产历史 |

---

> **交接完成。** 新窗口从本文档（现状）+ `LEARNING_MODULE_SPEC.md`（规则）+ `LEARNING_MODULE_HANDOFF.md`（内容历史）即可无缝接手，无需依赖已丢失的旧会话转录。
