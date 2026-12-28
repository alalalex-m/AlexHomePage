+++
title = "内源版 DeepSeek Harness 工程框架（华为部门级内部开源）"
summary = "面向车BU同事构建内源版 LLM Harness：统一 Tool Calling / MCP 接入层、上下文与安全治理、全链路评测。"
weight = 1
template = "project-detail.html"

[extra]
dates = "May 2026 – Present"
gradient = "#0f172a,#2563eb"
emoji = "img/brand/emoji_brick.png"
emoji_width = 100
private = true
code = "PRJ-01"
detail_url = "/projects/01-deepseek-harness/"
title_main = "内源版 DeepSeek Harness 工程框架"
title_note = "（华为部门级内部开源）"
category = "LLM Harness / Tool Calling · MCP"
boundary = "对上承接 Agent 长程任务执行，对下通过统一 Tool Calling / MCP 层接入代码仓、CI/CD、监控日志与工单；权限隔离、凭据脱敏、预算熔断与高危变更人工审批构成执行边界。"
context_note = "本页内容来自本人实际参与的部门内源建设；内部源码与内部指标未公开。"

[extra.diagram]
agent = "DeepSeek Harness"
bus = "TOOL CALLING / MCP"
gate_title = "执行治理"
gate_1 = "入参 Schema 校验"
gate_2 = "权限隔离 · 凭据脱敏"
gate_3 = "预算熔断"
gate_4 = "高危变更人工审批（HITL）"
targets = ["代码仓", "CI/CD", "监控日志", "工单"]
trace = "Trajectory Tracing · 耗时 / Token 监控 · 自动化回归评测集"

[extra.facts]
scope = "华为车BU · 部门级内部开源"
layer = "统一 Tool Calling / MCP 接入层"
systems = "代码仓 · CI/CD · 监控日志 · 工单"
governance = "权限隔离 · 凭据脱敏 · 预算熔断 · HITL"
delivery = "CLI / SDK · 内源模板文档"

[[extra.capabilities]]
code = "01"
title = "工具调用与系统集成"
summary = "统一 Tool Calling / MCP 接入层"
action = "封装代码仓、CI/CD、监控日志及工单工具"
controls = ["入参 Schema 校验"]
exception = "结构化错误回传与重试机制"

[[extra.capabilities]]
code = "02"
title = "上下文与安全治理"
summary = "分层上下文压缩、会话轨迹持久化与检索注入"
action = "分层上下文压缩、代码/文档检索注入"
controls = ["权限隔离", "凭据脱敏", "预算熔断", "高危变更人工审批"]
approval = "高危变更人工审批（HITL）"
audit = "会话轨迹持久化"
outcome = "提升长程任务执行的稳定性与安全性"

[[extra.capabilities]]
code = "03"
title = "评测与工程化交付"
summary = "全链路 Trajectory Tracing 与自动化回归评测"
action = "Trajectory Tracing、耗时及 Token 监控、自动化回归评测集"
audit = "Trajectory Tracing、耗时及 Token 监控"
output = "CLI / SDK 与内源模板文档，支持部门同事接入和定制 Agent"

[[extra.steps]]
code = "01"
title = "接入与校验"
body = "统一 Tool Calling / MCP 封装四类工具，入参 Schema 校验、结构化错误回传与重试。"

[[extra.steps]]
code = "02"
title = "上下文与治理"
body = "分层压缩与检索注入，叠加权限隔离、凭据脱敏、预算熔断与高危变更 HITL 审批。"

[[extra.steps]]
code = "03"
title = "观测与评测"
body = "Trajectory Tracing、耗时 / Token 监控与自动化回归评测集，配套 CLI / SDK 与模板文档。"
+++

- **工具调用与系统集成**：参与部门内源版 DeepSeek Harness 建设，设计统一 Tool Calling / MCP 接入层，封装代码仓、CI/CD、监控日志及工单工具；实现入参 Schema 校验、结构化错误回传与重试机制。
- **上下文与安全治理**：落地分层上下文压缩、会话轨迹持久化及代码/文档检索注入；结合权限隔离、凭据脱敏、预算熔断和高危变更人工审批，提升长程任务执行的稳定性与安全性。
- **评测与工程化交付**：建设 Trajectory Tracing、耗时及 Token 监控和自动化回归评测集，完善 CLI / SDK 与内源模板文档，支持部门同事接入和定制 Agent。
