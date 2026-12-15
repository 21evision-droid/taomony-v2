# Taomony Eating Module — Product Constitution（PRD 提纲）

> **Status:** Draft PRD outline — 由两篇 ChatGPT 设计对话合并而成（2026-09-29），作为构建 Eating 模块的依据。
> **Role:** Eating 模块实施的单一权威来源。当代码与本提纲冲突时，修改代码，而非修改原则。
> **当前实现:** Eating 模块路由为 `/tao-weight`（`src/pages/TaoWeight.jsx`），尚未按本提纲重建。
> **来源对话:**
> - `ChatGpt conversation/Taomony Eating模块/Taomony Eating （1）.md`
> - `ChatGpt conversation/Taomony Eating模块/Taomony Eating （2）.md`

---

## 0. 一句话定位

> **Eating is not about what you eat, but how you eat.**
> （关键不在于吃什么，而在于怎么吃）

Eating 是由**微任务（Micro Task）**驱动的模块。它不教用户「应该吃什么」，而是通过一个个小的**进食实验（Eating Experiment）**，让用户观察并校准自己的进食行为，最终形成无需思考的稳定饮食习惯。

核心路径：

> **Food → Eating Behavior → Awareness → Self-Calibration → Harmony**

---

## 1. Product Philosophy

### 1.1 What Eating Is

- 一个「通过吃饭认识自己的实践系统」，而非健康管理工具。
- 最终训练的不是「饮食知识」，而是 **the ability to consciously experience eating**（有意识地体验进食的能力）。

### 1.2 What Eating Is NOT

- **不是** 饮食知识库 / 卡路里计算器 / 减肥 App。
- **不** 首先告诉用户：吃什么、吃多少、多少卡路里、什么食物更健康、今天是否达标。
- **不** 追求 "The perfect diet."，而是追求 **"A diet you can live with."**（能长期坚持下去的饮食方式）。

### 1.3 核心原则：Micro-task ≠ instruction

微任务不是营养师给出的任务清单，而是一个**小型实验（Experiment）**。用户不是在「完成任务」，而是在**观察**：

- 我为什么需要声音 / 手机？
- 没有调味时是否感到不舒服？
- 我吃得更慢了吗？
- 我是否真正注意到了食物？

示例微任务：

- **Experiment 01** — *Eat one meal in silence.*
- *Put your fork down between bites.*
- *For one meal, eat only when you actually feel hungry.*

### 1.4 跨模块统一方法论

> **Don't tell the user how to live. Give them a small experience, and let them discover something about themselves.**

这是 Eating 与 Meditate / Sleep / Resonance 共享的底层逻辑（详见 `TAOMONY_V3_PLAN.md` 的 Practice → Harvest → Discovery → Resonance 循环）。

---

## 2. Core Positioning：解决「选择困难症」

### 2.1 痛点

大量健康饮食内容让用户面对食物时产生越来越多的问题：「我到底应该吃什么？」——即**选择困难症**。

Taomony 的回答：

> **其实你不需要做这么多选择。**（**Take the choice away.**）

### 2.2 三层结构

| 层 | 内容 |
|---|---|
| **Simple Food** | 最普通、最少加工的原材料（土豆 / 西兰花 / 胡萝卜 / 鸡蛋 / 面包） |
| **Simple Cooking** | 蒸、煮、烤等最简单方式，尽量减少调味与加工（零佐料） |
| **Simple Practice** | 通过微任务，让这种饮食逐渐变成一种无需思考的习惯 |

最终目标不是「我今天吃得很健康」，而是：

> **「我已经不需要思考吃什么了。」**

### 2.3 Boring Eating

> **Boring Eating is not about eating boring food. It is about becoming comfortable with simple food.**

两条路径的转换：

- 旧：味觉刺激 → 新鲜感 → 选择 → 欲望 → 过度消费
- 新：简单食物 → 重复 → 适应 → 满足 → 稳定

「Boring」在这里不是缺点，而是**方法**——一种味觉和行为上的重新校准。

### 2.4 核心宣言

- Eat Simple. Live Better.
- **Eat Simply. Live Naturally.**
- Less Choice. Better Eating.
- **The simpler you eat, the less you need to choose.**（最推荐——同时击中简单饮食、选择困难、微任务、长期习惯四个核心）

---

## 3. ★ Content Architecture — 四个子模块（本提纲核心）

> 这是本 PRD 最重要的部分。Eating 的完整内容架构由**四个子模块**组成，构成一条渐进式（progression）路径，而非「越来越复杂的饮食课程」。

### 3.0 总览

| 子模块 | 前置条件 | 周期 | 性质 | 阶段隐喻 |
|---|---|---|---|---|
| **01 Dinner** | 无（必选入门） | ≥ 1 个月，无上限 | 私人实践 Private | Simplify（简化） |
| **02 Breakfast + Dinner** | 完成 01 | 待定 | 私人实践 Private | Build（建立） |
| **03 Comparison** | 无明确前置（平台发起，报名参加） | 60 天 / 周期 | **公开 Challenge Public** | Test（验证） |
| **04 Advance** | 完成 01 + 02 满 6 个月 | 长期 | 私人实践 Private | Adapt（适配） |

价值阶梯：

```text
DINNER             Reduce choices          (简化)
      ↓
BREAKFAST + DINNER Build a routine         (建立)
      ↓
COMPARISON         Discover what works     (验证)
      ↓
ADVANCE            Understand what fits you(适配)
      ↓
LONG-TERM EATING PRACTICE
```

即：**Simplify → Stabilize → Compare → Personalize**。

### 3.1 子模块 01 · Dinner（晚餐方案）— 入门必选

- **定位**：整个 Eating Module 的起点，**必选项**；在开始阶段可作为**独立的解决方案**单独存在。
- **目标主题**：**Weight Management（体重管理）+ Blood Sugar Management（控糖管理）**——这是最 popular 的用户需求，而晚餐优化最重要、见效也最快。
- **核心原则**：**Simplify the meal.** 食物尽量接近原生态，采用最简单的烹饪方式：
  - Potato / Broccoli / Carrot / Bread / Eggs 等普通、容易获得的基础食材
  - **Zero / Minimal Seasoning（零佐料）**
- **零佐料不只是健康**，也是产品体验的一部分：**Remove flavor choices → Remove food choices → Reduce decision fatigue.**
- **周期**：**Minimum 1 month，No maximum limit**。
  - 不应设计成「30 天完成后必须结束」，而应是：**30 days = minimum experiment period**。
  - 完成一个月后：**Continue → Harvest → Reflect → Continue / Progress**（完成周期 ≠ 离开方案）。

### 3.2 子模块 02 · Breakfast + Dinner（早餐 + 晚餐）

- **前置**：必须在第一阶段（Dinner）完成执行后解锁。
- **行为进阶**：**First change one meal. → Then change two.**（先改一餐，再改两餐）——比「一夜之间改变整个饮食结构」现实得多。
- **早餐食物选择**：**另行讨论**，不在现阶段锁死（涉及西方饮食习惯、早餐文化、食材选择）。

### 3.3 子模块 03 · Comparison（公开 Challenge）

- **性质**：与前两个子模块完全不同——01/02 是 **Private Practice**，03 是 **Public Challenge**。
- **机制**：平台发起 **60-Day Eating Challenge**，用户报名参加，进入不同饮食方案实践：
  - **Taomony Eating** vs **Diet Method A** vs **Diet Method B** …
- **周期**：**2 个月**（1 个月太短、易受短期波动影响；3 个月参与门槛过高）。
- **Weekly Check-in（每周打卡）**：每周一次结构化选择题，而非每日大量记录，用户状态**每周实时更新**：
  - How did you feel this week?（Very good / Good / Neutral / Not very good / Difficult）
  - How easy was the plan to follow?（Very easy / Easy / Moderate / Difficult / Very difficult）
  - 客观指标：Weight / Waist circumference / Blood glucose（适当测量）/ Adherence / Food cost / Preparation time
- **Public，但不是公开隐私**：公众看到的是**匿名化/聚合后的 Public Challenge Dashboard**：

  | 60-Day Challenge |
  |---|
  | Participants: 1,284 |
  | **Taomony Group** — Average weight change / adherence / weekly cost / difficulty |
  | **Method A** — … |
  | **Method B** — … |

  > **People aren't just reading about diets. They are watching real-world experiments unfold.**

- **考核参数**：由平台方设置，例如体重、糖指数（还应补充其他指标，见 §7）。

### 3.4 子模块 04 · Advance（道家饮食进阶）

- **前置**：完成 Dinner + Breakfast 子模块**满 6 个月**后解锁。
- **定位**：**From Simple Eating → Taoist Food Practice**（从简化饮食进入道家饮食实践）。

#### 三大核心变化

**① 从「简化」进入「组合」** —— 引入**药食同源**食材：

- Lotus seed（莲子）/ Fox nut（芡实）/ Chinese yam（山药）/ Lily bulb（百合）等
- 对西方用户是全新体验；文案需谨慎（见 §5.3 安全边界）。

**② 从统一方案进入 Personalization（个性化）** —— 见 §5 体质辨识体系。

**③ Grocery / Procurement（代购）** —— 解决「我知道要吃什么，但哪里买」的问题：

```text
Personalized Food Plan → Ingredients → Shopping List → Where to Buy → Optional Grocery Service
```

- 未来可进一步做 **Taomony Eating Box**，但属**后期商业化**，不是第一阶段产品设计核心。

---

## 4. 核心机制

### 4.1 Harvest + Reflection（每阶段周期完成后）

- 每个子模块的阶段任务周期完成后，都应提供 **Harvest + Reflection** 入口。
- 体重管理、控糖管理非常需要**周期性的自我回顾与总结**。

### 4.2 Result / Subtitle 机制

用户完成一次 Eating Experiment 后，不是得到一句 "Good job!"，而是得到有信息量的结果：

- **Result** — **What actually changed?**（事实发生了什么变化）
- **Subtitle** — **What was the cost of getting there?**（为达此付出了什么成本）

同时把 **Outcome / Cost / Complexity / Sustainability** 四个维度一起呈现。它不奖励「完成了任务」，而是帮助用户**看见自己的选择究竟带来了什么**。

### 4.3 Effect Comparison（杀手级功能）

- 核心逻辑：**Don't tell me which diet works. Let me try and compare.**
- 设计为 **N-of-1 experiment（单人对照实验）**：相同周期 → 相同记录方式 → 两次实践 → 最终比较。
- Taomony 不替用户判断：**Taomony 给用户一个实验，让用户自己发现什么对自己有效。**
- 即使结果反过来（市面方案更适合某用户），也接受——反而增加产品可信度。

### 4.4 四维度（综合价值）

| 维度 | 用户真正想知道的问题 |
|---|---|
| **Outcome** | 它到底有没有效果？ |
| **Cost** | 我需要为它花多少钱？ |
| **Complexity** | 它到底有多麻烦？ |
| **Sustainability** | 我能坚持多久？ |

- 不简单加权算总分（避免退化成传统健康 App 的「Score: 87/100」套路），用 **Comprehensive Result** 呈现。
- **Sustainability 是最高价值维度**：前三个维度最终都服务于同一个问题——**Can I keep doing this?**
- **Cost = Financial Cost + Time Cost + Mental Cost**（金钱 / 时间 / 心理成本）。Mental Cost 即「今天吃什么」「能不能吃」「多少卡」的决策负担——又回到**选择困难症**。

### 4.5 价值公式（内部产品逻辑）

> **Eating Value = Outcome × Sustainability ÷ Cost & Complexity**

不必真的做成数学公式展示给用户，但作为产品设计原则非常有用：**效果不是孤立存在的**，真正有价值的饮食方式应同时满足「有效 + 负担低 + 简单 + 可持续」。

---

## 5. Advance 个性化体系：Constitution-Based Eating（体质辨识）

> Advance 的个性化**不是**根据「用户喜欢什么」，而是基于**传统中医 / 食疗体系中的体质与环境逻辑**（中医由道家发展而来，与 Taomony 天然契合）。

### 5.1 匹配链路

```text
User → Constitution（体质）→ Environment（环境 / 气候）→ Season（季节）
     → Food Nature（食性）→ Compatibility Rules → Preset Food Combination
```

- **第一层 Constitution（体质）**：偏寒 / 偏热、怕冷 / 怕热、消化 / 睡眠 / 精力 / 出汗 / 口渴状态等结构化问题 → 体质档案。
  - **Questionnaire → Constitution Profile → Food Compatibility**（而非 Questionnaire → Food Preference → Recommendation）
- **第二层 Environment（环境）**：所在地气候、季节。如百合偏寒性，不适合寒性体质的人使用。
- **第三层 Food Nature（食性）**：**The right ingredient for the right person and environment.**（对的人、对的环境、对的食材）

### 5.2 原则

- 顺序：**体质决定方向 → 环境决定调整 → 食材属性决定适配 → 最后才考虑用户能否接受及如何替代**（用户偏好被放到最后）。
- **AI 只做匹配，最终方案来自平台预先设计 / 审核的内容库**：User Profile → Preset Rules → Preset Food Combinations，而非 AI 临时生成「个性化药膳」。
- 核心定义：**Simple Eating for Everyone. Adaptive Eating for You.**
  - 前 6 个月教用户 **Simplify your eating**；6 个月之后才教用户 **Now learn how to adapt it to yourself**。

### 5.3 安全边界（重要）

- 定位为 **Traditional Taoist-inspired food practice**，而非 **Medical treatment / disease management**。
- 必须区分「传统理论框架」与「现代医学证据与治疗建议」。
- 用户若有糖尿病、正在服药、孕期或其他特殊健康情况，不能仅凭此体质系统替代医学建议。
- 不要把「市场上无法可比」直接写成宣传语——需通过用户数据、长期留存、成本、依从性及健康指标来验证实际优势。

---

## 6. Canonical Language（术语表）

| 术语 | 定义 | 避免 |
|---|---|---|
| **Micro Task** | 微任务，一个小型进食实验 | instruction、任务清单 |
| **Eating Experiment** | 进食实验 = 微任务的形式 | 课程、打卡任务 |
| **Harvest** | 阶段周期完成后的回顾「What actually changed?」 | 评测、打分 |
| **Reflection** | Harvest 后的自由反思 | — |
| **Effect Comparison** | 效果比较（N-of-1 对照实验） | Before / After |
| **Simple Food / Cooking / Practice** | 三层结构：简单食材 / 简单烹饪 / 简单实践 | — |
| **Boring Eating** | 与简单食物舒适相处，而非吃无聊的食物 | 枯燥 |
| **Dinner** | 子模块 01，入门必选 | — |
| **Breakfast + Dinner** | 子模块 02，完成 Dinner 后解锁 | — |
| **Comparison** | 子模块 03，60 天公开 Challenge | 比赛、榜单 |
| **Advance** | 子模块 04，6 个月后解锁的道家饮食进阶 | 高级课程 |
| **Constitution** | 体质（寒 / 热），Advance 个性化核心输入 | 偏好 preference |
| **Sustainability** | 可持续性，四维度中的最高价值维度 | — |
| **Challenge** | 平台发起的 60 天公开对照周期 | 比赛 |

---

## 7. Open / Deferred Questions

- **早餐方案（02）** 的具体食物选择 —— 待定，另行讨论。
- **Comparison 考核参数**：除体重、糖指数外的其他指标 —— 待定。
- **Advance 体质问卷** 的具体结构化问题与归类规则 —— 待设计。
- **药食同源食材** 的完整清单与食性（寒 / 热）标注 —— 待内容团队提供。
- **Grocery Service（代购）** 的商业模式与上线阶段 —— 后期商业化，非第一阶段核心。
- **Harvest / Result** 的具体题目、选项与解读文案 —— 内容团队后续提供。

---

## 8. Decision Log（初期）

| # | 决策 | 结果 |
|---|---|---|
| 1 | 核心定义 | Eating 关键不在于吃什么，而在于怎么吃（how，not what） |
| 2 | 核心单元 | 微任务 = 小型实验（Eating Experiment），≠ instruction |
| 3 | 差异化定位 | 解决「选择困难症」，Take the choice away |
| 4 | 三层结构 | Simple Food / Simple Cooking / Simple Practice |
| 5 | 杀手级功能 | Effect Comparison（N-of-1 对照实验） |
| 6 | 比较维度 | Outcome / Cost / Complexity / Sustainability 四维 |
| 7 | 内容架构 | 4 子模块：Dinner → Breakfast+Dinner → Comparison → Advance |
| 8 | Dinner 周期 | ≥ 1 个月、无上限；体重 + 控糖双目标 |
| 9 | Comparison 周期 | 60 天，每周打卡，公开聚合 Dashboard |
| 10 | Advance 门槛 | 完成 Dinner + Breakfast 满 6 个月 |
| 11 | Advance 个性化 | 体质辨识（Constitution-Based），非口味偏好 |
| 12 | 安全边界 | 传统理论 ≠ 医学建议，需明确区分 |
