+++
title = "为什么选择 Zola + workers-rs + KV"
date = 2026-12-23
summary = "一份个人主页的架构决策记录：能静态就静态，只在需要状态时把 Rust 放到边缘。"
+++

个人主页的主体是内容。把它做成完整应用会增加运维成本，却不会改善阅读体验。这里的架构在**页面**与**状态**之间划了一条清晰的界线。

## 分层

| 层 | 技术 | 职责 |
| --- | --- | --- |
| 页面 | Zola（Tera + Markdown） | 渲染 HTML、RSS 与可打印的简历视图 |
| 边缘 API | Rust + workers-rs（`wasm32-unknown-unknown`） | `/api/health`、`/api/visits`、`/api/guestbook` |
| 状态 | Cloudflare KV | 访问计数、留言条目、限流标记 |
| 交付 | GitHub Actions + Wrangler | 质量门禁、构建、预览与生产部署 |

## 为什么不用 Rust 静态站点生成器？

Rust 生成器当然能产出 HTML，但用 Rust 数据结构写文案是在和 Markdown 较劲。Zola 在单个二进制里提供了内容优先的写作方式、内置 section、RSS 与模板继承，无需维护 JavaScript 运行时或插件生态。

## 为什么边缘用 Rust？

动态部分很小，却对安全性敏感：输入校验、限流、受约束的 KV 写入。`workers-rs` 编译成紧凑的 WASM 模块，带类型化绑定，并与本地工具链共用同一种语言；相比网络延迟，冷启动可以忽略不计。

## 为什么用 KV？

KV 是最终一致的，对访问计数和留言板来说完全够用。将来需要强一致时，可以迁移到 Durable Object，而不必改动客户端契约。

## 失败模式

静态资源由 Cloudflare 的 Assets 绑定直接提供。若 Worker 被停用或 API 报错，`static/js/api.js` 会安静地降级为 "edge api offline" 标签；首屏、经历、项目、随笔与 PDF 导出全部照常工作。
