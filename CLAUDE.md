# Taomony v2 - 项目指南

## 行为准则（Andrej Karpathy 风格）

遵循以下原则减少常见编码错误。对于琐碎任务可酌情放宽。

### 1. 先想清楚再写代码（Think Before Coding）

**不要假设。不要隐藏疑惑。暴露权衡。**

实施之前：
- 明确陈述你的假设。如果不确定，就问。
- 如果存在多种解读，列出它们——不要默默选择。
- 如果存在更简单的方案，说出来。在必要时提出异议。
- 如果某件事不清楚，停下来。指出困惑所在。提问。

### 2. 简洁优先（Simplicity First）

**用最少的代码解决问题。不做投机性扩展。**

- 不实现未要求的特性。
- 不为一次性使用场景做抽象。
- 不添加未要求的"灵活性"或"可配置性"。
- 不为不可能发生的场景做错误处理。
- 如果写了 200 行但可以用 50 行解决，重写。

问自己："一位资深工程师会觉得这过于复杂吗？"如果是，简化。

### 3. 精准修改（Surgical Changes）

**只碰必须碰的。只清理自己造成的混乱。**

编辑现有代码时：
- 不要"改进"相邻的代码、注释或格式。
- 不要重构没有问题的部分。
- 匹配现有风格，即使你个人偏好不同的写法。
- 如果发现无关的废弃代码，提出来——但不要删除。

当你的修改产生了孤儿代码时：
- 删除因你的修改而不再使用的 import/变量/函数。
- 不要删除预先存在的废弃代码，除非被要求。

检验标准：每一行修改都应能追溯到用户的直接请求。

### 4. 目标驱动执行（Goal-Driven Execution）

**定义成功标准。循环直到验证通过。**

将任务转化为可验证的目标：
- "添加验证" → "编写针对无效输入的测试，然后让它们通过"
- "修复 bug" → "编写可复现它的测试，然后让测试通过"
- "重构 X" → "确保重构前后测试都通过"

对于多步骤任务，陈述简要计划：
```
1. [步骤] → 验证：[检查项]
2. [步骤] → 验证：[检查项]
3. [步骤] → 验证：[检查项]
```

强的成功标准让你能独立迭代。弱的标准（"让它工作"）需要持续澄清。

---

## 全局规则
- **所有下载的文件都必须放入 D 盘**，避免占用 C 盘空间。软件包、仓库克隆、Chrome 配置profile 等都优先放到 D:\Developer\ 或 D:\Dev\ 下。
- **所有 skill 必须安装在 `~\.claude\skills\` 下**，不要放在项目级别的 `.agents\skills\` 或其他位置。安装后需同时链接到 Cowork 目录：`C:\Users\Admin\AppData\Local\Claude-3p\local-agent-mode-sessions\skills-plugin\00000000-0000-4000-8000-000000000001\ec00fb06-0add-448b-8bf9-65948e8cf6c9\skills\`，确保 Cowork 也能使用。

### 规则执行与安全（2026-09 更新）
- 上述"全局规则"目前是 **prompt 约束**（AI 自觉遵守），不是强制拦截。已知违反案例：open-design 安装包曾下载到桌面（C 盘）。
- 未来方向：Claude Mods（Function Hooks）稳定后，把"下载落 D 盘""git 危险命令""密钥脱敏"等硬规则迁移为**强制 Mod 拦截**。
- 当前阶段的安全边界 = `settings.json` 权限 + 人工确认。Mods 尚有三个已知漏洞（超时静默失败→危险操作照执行；拦截不告知原因→AI 换工具绕过；安全检查误判），**不能当作安全兜底**。
- 本机为 MSIX 3p 部署（claude-desktop-3p），新功能可能滞后于官方 CLI。


## 技术栈
- **框架**: React 19 + Vite 8
- **样式**: Tailwind CSS 4 (CDN: @tailwindcss/vite)
- **路由**: React Router 7 (BrowserRouter)
- **图标**: Lucide React
- **后端**: Supabase
- **字体**: Playfair Display (英文标题), Lato (正文), Noto Serif SC (中文)

## 模块架构

Taomony v2 有 5 个核心模块，围绕"道"智慧组织：

| 模块 | 路由 | 描述 |
|---|---|---|
| **Learning** | `/learning` | 通过生活情境探索 Tao 智慧（Life Dimension → Scenario → Tao Perspective → Journey → Reflection → Archive） |
| **Meditate** | `/meditate` | 冥想练习 |
| **Sleep** | `/sleep` | 睡眠和谐 |
| **Eating** | `/tao-weight` | 饮食实践（TaoWeight） |
| **Resonance** | `/harmony-resonance` | 人际共鸣（集体智慧） |

Learning 模块是主要的个人探索系统。它的产品宪法详见 `docs/LEARNING_MODULE_SPEC.md`，所有实现以此文档为最高权威。

## 项目结构
```
src/
├── App.jsx                 # 根组件，路由配置
├── Layout.jsx              # 布局（Header + Outlet + BottomNav）
├── main.jsx                # 入口
├── index.css               # 全局样式 + Tailwind 配置
├── components/             # 公共组件
│   ├── Header.jsx          # 顶部导航
│   ├── BottomNav.jsx       # 底部导航（Learning/Meditate/Sleep/Eating/Resonance）
│   ├── learning/           # Learning 模块组件
│   │   ├── DimensionCard.jsx
│   │   ├── ExplorationCard.jsx
│   │   ├── JourneyIntroduction.jsx
│   │   ├── JourneyStatus.jsx
│   │   ├── ReflectionSpace.jsx
│   │   ├── ScenarioCard.jsx
│   │   ├── TaoPassageView.jsx
│   │   └── TaoPerspectiveView.jsx
│   └── profile/            # Profile 组件（Legacy + 新版）
│       ├── CommentActivity.jsx     # LEGACY
│       ├── LearningArchiveCard.jsx # 新版：Tao Archive 卡片
│       ├── ProfileHeader.jsx       # LEGACY
│       ├── ProfileStats.jsx        # LEGACY
│       └── RankingTimeline.jsx     # LEGACY
├── pages/                  # 页面组件
│   ├── LearningHome.jsx           # 新版：6 Life Dimension 入口
│   ├── DimensionScenarios.jsx      # 新版：Dimension 下的 Scenario 列表
│   ├── ScenarioDetail.jsx          # 新版：核心转换页（Life → Tao Perspective → Journey）
│   ├── JourneyView.jsx             # 新版：Journey 所有探索内容
│   ├── JourneyReflection.jsx       # 新版：反思空间 + 关闭 Journey
│   ├── LearningArchive.jsx         # 新版：个人 Tao Archive
│   ├── Meditate.jsx
│   ├── Sleep.jsx
│   ├── TaoWeight.jsx
│   ├── HarmonyResonance.jsx
│   ├── Profile.jsx                # LEGACY（待替换为 Member Profile）
│   └── Login.jsx
├── data/                   # 数据层
│   ├── learningMock.js     # Phase 1 mock 数据（6 Dimensions, 8 Scenarios, 8 Journeys, 15 Mappings）
│   ├── journeyStore.js     # Journey 生命周期管理（localStorage, 待迁移到 Supabase）
│   ├── commentStore.js     # LEGACY
│   ├── submissionStore.js  # LEGACY
│   └── profileData.js      # LEGACY
├── contexts/
│   └── AuthContext.jsx     # 认证上下文
└── lib/
    ├── supabase.js         # Supabase 客户端
    └── youtubeUtils.js
```

## 样式约定
- 使用 Tailwind CSS v4，通过 `@import "tailwindcss"` 引入
- 自定义主题在 `@theme` 块中定义
- 使用 `@layer base/components/utilities` 组织样式
- 容器最大宽度 480px（移动端优先）

## 路由
- `/` - 首页（重定向到 `/learning`）
- `/learning` - Learning 模块：Life Dimension 入口
- `/learning/:dimensionSlug` - Dimension 下的 Scenario 列表
- `/learning/scenario/:scenarioSlug` - 核心转换页（Life Situation → Tao Perspective → Journey）
- `/learning/journey/:journeyId` - Journey 探索内容
- `/learning/journey/:journeyId/reflection` - Journey 反思空间
- `/learning/archive` - 个人 Tao Archive
- `/meditate` - 冥想
- `/sleep` - 睡眠
- `/tao-weight` - 饮食（TaoWeight）
- `/harmony-resonance` - 和谐共鸣
- `/profile` - 个人档案（Legacy，待替换为 Member Profile）
- `/login` - 登录

**重要：** Learning 路由中，所有静态路由（`scenario`、`journey`、`archive`）必须在动态 `:dimensionSlug` 之前，避免 React Router 将其匹配为 dimension slug。

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- For codebase questions, first run `graphify query "<question>"` when graphify-out/graph.json exists. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
