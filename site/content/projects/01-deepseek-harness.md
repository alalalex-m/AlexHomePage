+++
title = "内源版 DeepSeek Harness 工程框架（华为部门级内部开源）"
summary = "面向车BU同事构建内源版 LLM Harness：统一 Tool Calling / MCP 接入层、上下文与安全治理、全链路评测。"
weight = 1

[extra]
dates = "May 2026 – Present"
gradient = "#0f172a,#2563eb"
emoji = "img/brand/emoji_brick.png"
emoji_width = 100
private = true
+++

- **工具调用与系统集成**：参与部门内源版 DeepSeek Harness 建设，设计统一 Tool Calling / MCP 接入层，封装代码仓、CI/CD、监控日志及工单工具；实现入参 Schema 校验、结构化错误回传与重试机制。
- **上下文与安全治理**：落地分层上下文压缩、会话轨迹持久化及代码/文档检索注入；结合权限隔离、凭据脱敏、预算熔断和高危变更人工审批，提升长程任务执行的稳定性与安全性。
- **评测与工程化交付**：建设 Trajectory Tracing、耗时及 Token 监控和自动化回归评测集，完善 CLI / SDK 与内源模板文档，支持部门同事接入和定制 Agent。
