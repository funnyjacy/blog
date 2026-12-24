---
title: Better Claude Code
description: 我的 Claude Code 增强技巧：模型选用、Skill 与插件工具，持续更新
pubDate: 2026-11-10
category: 教程
---

更强，更快的Claude Code使用技巧

![Better Claude Code](./2026-11-10-Better-Claude-Code.assets/hero-claude.png)

## 目录

1. [模型选用](#一模型选用)
2. [Skill](#二skill)
3. [Plugin 和外部工具 Tool](#三plugin-和外部-tool)
4. [零散的技巧](#四零散的技巧)
5. [全局 CLAUDE.md](#五全局-claudemd)

## 一、模型选用

首先，选好模型比什么都管用。一个聪明的模型自己就会想办法找工具、补信息，干活省心很多。

我挑模型只看三点：快、准、废话少。目前最推荐的还是 Claude Opus，预算有限就上 GLM 或 DS。

> 大模型做不成六边形战士，每家都有自己的侧重点。Claude 编程能力强；Gemini 对话体验好，说话有人味，前端审美好；GPT 自称六边形战士，其实样样都差一口气。

各家体验（DS 4.1-flash 已经能扛下我日常大部分活）：

- GPT：喜欢列计划，代码啰嗦、防御性编程一堆，说话没人味，输出散得像拉稀
- DeepSeek：4.1-flash1017 新测试，调用工具比上一代强太多，日常任务选它完全够用，关键是性价比拉满，速度极快，有 GLM 的 2 倍多
- GLM：很像 Claude，懂意图、废话少、干活利索。大工程不及 Opus，小项目够用，就是慢
- MiniMax：乏善可陈

## 二、Skill

一开始大家都折腾了一堆 Skill，写文章的、审代码的、建项目的。现在其实用不着了，模型自主能力够强，不用特意提醒它也知道该怎么做。

目前我留着且觉得真有用的，就一个 `/grill-me`。想出这个 Skill 的人绝对是个天才，下面是它的 SKILL.md 全文：

```
name: grill-me

description: Grill the user relentlessly about a plan, decision, or idea. Use when the user wants to stress-test their thinking, or uses any 'grill' trigger phrases (e.g. "grill me", "拷问我", "poke holes in my plan").

Interview me relentlessly about every aspect of this until we reach a shared understanding. Walk down each branch of the decision tree, resolving dependencies between decisions one-by-one. For each question, provide your recommended answer.

Ask the questions one at a time, waiting for feedback on each question before continuing. Asking multiple questions at once is bewildering.

If a *fact* can be found by exploring the environment (filesystem, tools, etc.), look it up rather than asking me. The *decisions*, though, are mine — put each one to me and wait for my answer.

Do not act on it until I confirm we have reached a shared understanding.
```

AI 写东西带随机性，方案没提前拍板，跑完很容易不是你要的。做这个博客时它就一个一个问我：用 Astro、Hugo 还是 WordPress？域名自己买还是直接挂 GitHub Pages？把决策提前问清楚，后面省很多返工。

## 三、Plugin 和外部 Tool

**GitHub CLI（gh）**

- 提 PR、查 Issue、管仓库和 Actions 全在终端里搞定
- Claude 能直接读 CI 构建结果和失败日志，省得我来回切 GitHub 网页
- <http://cli.github.com/>

![GitHub CLI](./2026-11-10-Better-Claude-Code.assets/image-20261110233150217.png)

**exa**

- Claude 内置搜索非常拉跨，外部搜索必装，目前 exa 最好用也免费
- 返回结果自带摘要片段，找技术文档、博客和 GitHub 项目很准
- 能批量抓网页正文，深度模式还能自己多轮搜
- 网页登录很容易过期，我后来直接用 API key 挂成 MCP 了
- [访问 exa](https://exa.ai/)

![exa 搜索界面](./2026-11-10-Better-Claude-Code.assets/image-20261110165446678.png)

**agent-browser**

- Claude 内置浏览器只够跑小页面，真要操作网页还得靠无头浏览器
- Rust 写的 CLI，启动快，一条命令能用 `batch` 串好几个动作，token 开销比 chrome-devtools 低了差不多 10 倍
- `snapshot` 直接出结构化文本，不用截图也能定位元素
- 能连上我开着调试端口的 Chrome，带着登录态接着操作
- 网络 mock、HAR 录制、录屏、多会话并行这些也都有
- [项目地址](https://github.com/vercel-labs/agent-browser)

![agent-browser](./2026-11-10-Better-Claude-Code.assets/image-20261110165647928.png)

**chrome-devtools**

- 前端调试的细活 `agent-browser` 干不了，就切回它：性能追踪（看 LCP、INP）、Lighthouse 审计、CSS 级联检查、内存堆快照
- 功能全但慢且费 token，只在调样式或查性能时才用
- 有Claude Code Plugin 和 cli 两种方式
- [项目地址](https://github.com/ChromeDevTools/chrome-devtools-mcp)

![chrome-devtools](./2026-11-10-Better-Claude-Code.assets/image-20261110170214258.png)

**context7**

- 模型凭训练记忆写代码很容易踩过时 API 的坑，React、Astro、Tailwind 这类更新快的库尤其明显
- 挂上它以后，查版本差异和配置项能直接拉最新文档，不用瞎猜
- 有 MCP 和 cli 两种方式
- [访问 context7](https://context7.com/)

![context7](./2026-11-10-Better-Claude-Code.assets/context7.png)

## 四、零散的技巧

**好用命令 /btw**

有时候 AI 的回答里有没看懂的地方，但又不想再追问一轮把上下文越堆越长，就用 `/btw`。它会读取当前会话的上下文，但不把这次问答塞进历史里，模型正在干活的时候也能用。

![image-20261113174503860](./2026-11-10-Better-Claude-Code.assets/image-20261113174503860.png)

**上下文控制**

一般模型的基础上下文是 200k，大项目可以开到 1M。但我建议平时就锁在 200k，也可以用 `/compact xxtoken` 控制自动压缩的阈值。一是省钱，上下文拉太长 token 花费涨得特别猛，体感接近 $n^2$ 级别，翻一倍花的钱远不止一倍；二是上下文太长会影响模型专注力。

## 五、全局 CLAUDE.md

工具装上之后，Claude 还是会偏向使用自己内置的工具，所以要在全局提示词里强制指定。这是我的部分 CLAUDE.md 全局设置：

```md
网络搜索优先使用 **exa MCP 工具**（`mcp__plugin_exa_exa__web_search_exa`），而不是内置的 `web_search`。exa 的搜索结果质量更高、提供的 highlights 更有价值，适合深度研究和复杂查询。只有在 exa 不可用或明确不适合时，才退回 `web_search`。

  - 默认一律用 agent-browser CLI（走 Bash），不要用 chrome-devtools MCP：它一条 Bash 能批量串多个动作（`batch` 子命令），避开 MCP 每个动作一次模型往返的开销，实测 token 开销低约 10 倍。
  - 只在四个场景切回 chrome-devtools MCP（agent-browser 没有这些）：性能追踪 Insight 解读（performance_start_trace）、Lighthouse 审计（lighthouse_audit）、CSS 级联检查（get_css_styles，能看被覆盖规则）、堆快照（take_heapsnapshot）。
  - agent-browser 独有而 chrome-devtools MCP 没有的，需要时直接用：网络 mock（`network route`）、HAR 录制、视频录制（`record`）、多会话并行、Core Web Vitals（`vitals`）、axe-core 无障碍审计（`a11y`）。
```

## 更新日志

- 2026-11-10 初版
- 2026-11-22 添加DeepSeek-v4.1-flash1017测试结果（✅推荐）
- 2026-12-24 添加context7和优化文章

先写到这，后面有新发现继续补。觉得有用的话，欢迎去 GitHub 给博客仓库点个 star
