# Project rules

## Preserve tutorial source text

- **Do not modify tutorial source text unless the user explicitly requests that change.**
- Treat tutorial titles, prose, examples, code samples, exercises, and translations as protected content. Do not rewrite, polish, correct, shorten, expand, translate, delete, or reorder them without an explicit user instruction.
- Requests to change layout, styling, components, navigation, tooling, or application code do not authorize changes to tutorial text. Preserve the original wording when making these changes.
- If a technical change requires a tutorial text change, explain the required change and obtain explicit user approval before editing the text. If you notice a content issue outside the requested scope, report it without changing it.
- Before completing a task, review your diff and remove any tutorial text changes that the user did not request. Do not revert existing user changes.

## Project documentation

- This project does not use the GEB fractal documentation protocol.
- Do not create or require L1/L2/L3 documentation, directory README maps, or INPUT/OUTPUT/POS/PROTOCOL file headers.
- Keep useful project and task documentation only when it helps development or use.

## Coding 101 课程编写原则

以下原则适用于规划、撰写或优化 Coding 101 课程内容（仅在用户明确要求修改教程内容时执行，仍须遵守上文「Preserve tutorial source text」规则）：

- **核心教学目标（授人以渔）**：教的是**做产品的方法**，而不是教「写代码」；同时教读者**如何自主优化自己做产品的流程**。课程当下给出的具体工具、Prompt、Skill 和工作流只是现阶段的参考样本，未来随着模型与工具演进未必一直管用，但读者要学会识别卡点、迭代规则与工作流，具备自我进化的能力。
- **面向 AI 时代的初学者**：聚焦宏观认知、产品拆解与工程决策，避免传统编程教程中偏重语法记忆或底层实现细节的讲法。
- **Prompt 与产出相关性过滤（核心原则）**：如果某个技术概念**对写 Prompt 没有帮助**，或者**对 AI 能否得出更好的产出没有帮助**，就**不教**（例如不要前置干讲终端/Node.js/pnpm 原理、项目目录结构科普、`package.json`/`node_modules`、DNS 底层流程、前置浏览器开发者工具教程、过细的数据与页面分离细节或泛泛的排错理论）。
- **逆向教学设计与项目穿插**：先锁定「必须教什么」，再基于教学目标反推最自然、最有「Aha 爽感」的项目来承载；每节课尽量通过鲜明的前后对比带出知识点，将买域名与配置 DNS、开源协议等实操按需穿插到真正用到的项目节点中，降低新手门槛。
- **「拼乐高 → 做出好产品 → 自造工具」主线**：
  - **基础层（拼乐高）**：传达「AI Coding 就像拼乐高」的思路——认识常见框架、组件库及专用能力框架（如登录认证框架 Clerk / Better Auth），在 Prompt 中提前明确技术栈与积木组合，减少 AI 自由发挥带来的返工、Bug 与安全隐患，快速拼出基础产品。
  - **进阶层（做出好产品 & 自然露出 Bottega）**：在基础拼装之上，把提升成品质量与交付效率的关键流程穿插进各项目章节，并在真实场景下自然露出 Bottega（保持方法论通用，不写成生硬的产品说明书）：
    - **需求文档 + 方案 Review Skill**：复杂功能先出需求文档（PRD）、梳清用户流程与隐性决策清单（`D1..Dn`），再用相反模型做跨模型方案评审，把漏洞消灭在写代码前。
    - **Open Artifact Design**：需求定稿后先在画布上出界面设计方案（3 Options / UI Journey），批注确认后再写代码。
    - **PR 与独立审查**：提 PR 时结合 Bottega 的 Astra 子 Agent 在干净上下文里做独立代码审查，在合并前拦截权限、隐私、回归等隐蔽问题。
    - **用 MCP 加速开发**：在接入登录（Clerk / Better Auth）或数据库等环节教读者接入官方 MCP / 文档 MCP，让 Agent 查最新文档与配置，减少过时代码导致的返工。
    - **善用 Skill（分阶段递进）**：先用别人的 Skill 借力（如设计类 Skill）→ 再根据自身项目实际改写并定期 Review 自己的 Skill → 最后用 Skill 实现流程自动化（如 PR 或产品发布流程，在发包之外自动更新官网、撰写 Changelog 等，体现 AI Coding 相对传统人力的杠杆优势）。
    - **善用 Automation**：结合 Bottega Automation 设定定时或规则化任务（例如每天早上自动统计 PR 替代早会；开源项目通过 GitHub Issue 收集用户反馈并每天早上定期汇总归类问题）。
  - **2027 专属工具思维（Software for One）**：传达「遇到顺手工具缺口时，未来不再到处找现成软件凑合，而是给自己造专属小工具」的理念（如本仓库的「教程撰写助手」/ Bottega Apps）。
- **与 VibeCodingNav 联动**：课程里提到的具体框架、组件库、认证方案、Skill 与 MCP 沉淀并维护在配套仓库 [`thinkingjimmy/vibecodingnav`](https://github.com/thinkingjimmy/vibecodingnav)（[vibecodingnav.com](https://vibecodingnav.com)），作为持续更新的「AI Coding 乐高零件盒」；课程正文保持精炼聚焦选型逻辑，按需自然导流。
- **课时结构完整**：课时结尾应给出清晰总结与要点收束，而不是仅以一段孤立的 Prompt 结束。
