+++
title = "研发 IT 运维桌面平台（0-to-1 交付）"
summary = "主导架构设计、全栈开发与生产交付，建设统一运维工作台并接入 SRE Agent 处置闭环。"
weight = 4
template = "project-detail.html"

[extra]
dates = "December 2025 – Present"
gradient = "#312e81,#6366f1"
emoji = "img/brand/emoji_lantage.png"
emoji_width = 100
private = true
code = "PRJ-04"
detail_url = "/projects/04-ops-desktop/"
title_main = "研发 IT 运维桌面平台"
title_note = "（0-to-1 交付）"
category = "Platform Engineering / Unified Ops Workbench"
intro = "运维工具散落在各个系统的控制台里，做一次完整巡检要在七八个界面之间来回切换。从 0 到 1 建一个统一工作台，把 KPI 观测、变更治理、容灾管理收进同一界面，再把 SRE Agent 接进来——排障从「到处找数据」变成「进来看结论」。"
boundary = "从 0 到 1 建设统一运维工作台，集成运维 KPI 看板、高危变更审批与审计、跨 AC 容灾管理，并接入 SRE Agent 实现告警上下文注入、AI 辅助排障与处置闭环。"
gov_title = "工作台关键能力"
context_note = "内部项目 · 未公开源码；内容来自本人主导的 0 到 1 架构、开发与生产交付。"

mermaid = """
flowchart TD
  SCAN["本地进程 / 端口 / 服务枚举"] --> RULE{"规则引擎 · 硬校验"}
  RULE -->|"白名单动作"| EXEC["自动执行"]
  RULE -->|"敏感动作"| HITL["人工审批面板"]
  HITL -->|"批准"| EXEC
  HITL -->|"拒绝"| REJ(["拒绝并记录"])
  EXEC --> AUDIT["审计上报 · 操作留痕"]
  AUDIT --> END(["桌面端状态收敛"])
"""

[[extra.stats]]
value = "0→1"
label = "从架构设计到生产交付全程主导"

[[extra.stats]]
value = "3"
label = "大治理能力收进统一工作台（变更 · 容灾 · 看板）"

[[extra.stats]]
value = "1 个"
label = "SRE Agent 处置闭环，告警即出排障建议"

[extra.diagram]
agent = "运维桌面平台"
bus = "UNIFIED OPS WORKBENCH"
gate_title = "工作台能力"
gate_1 = "运维 KPI 看板"
gate_2 = "高危变更审批与审计"
gate_3 = "跨 AC 容灾管理"
gate_4 = "SRE Agent 处置闭环"
targets = ["告警上下文注入", "AI 辅助排障", "变更审批审计", "容灾管理"]
trace = "0-to-1 架构设计 · 全栈开发 · 生产交付"

[[extra.capabilities]]
code = "01"
title = "0-to-1 架构与全栈交付"
summary = "主导架构设计、开发与生产交付"
detail = "前后端分离、模块按治理域划分，从第一行代码起就按生产标准构建——测试、灰度、监控齐备，最终直接以生产可用形态交付，没有「演示版转生产」的二次返工。"
action = "主导平台从 0 到 1 的架构设计、全栈开发与生产交付"
output = "统一运维工作台"

[[extra.capabilities]]
code = "02"
title = "运维治理与 SRE Agent 集成"
summary = "KPI 看板、高危变更、跨 AC 容灾与 Agent 闭环"
detail = "高危变更走「审批 + 审计」双人防线，跨 AC 容灾提供一键切换与演练记录；告警触发时 SRE Agent 自动注入告警上下文并给出排障建议，处置动作再回流平台留痕。"
action = "集成运维 KPI 看板、高危变更审批与审计、跨 AC 容灾管理，并接入 SRE Agent"
controls = ["高危变更审批与审计", "跨 AC 容灾管理"]
outcome = "实现告警上下文注入、AI 辅助排障及处置闭环"
+++
