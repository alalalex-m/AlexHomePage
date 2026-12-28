+++
title = "运维工作 Agent Team（Multi-Agent 流程自动化系统）"
summary = "结合运维 SOP 编排 Multi-Agent 流水线，覆盖约 80% 重复性场景，累计节省团队约 70% 人力成本。"
weight = 2
template = "project-detail.html"

[extra]
dates = "July 2026 – Present"
gradient = "#1e293b,#0d9488"
emoji = "img/brand/emoji_compass.png"
emoji_width = 100
private = true
code = "PRJ-02"
detail_url = "/projects/02-ops-agent-team/"
title_main = "运维工作 Agent Team"
title_note = "（Multi-Agent 流程自动化系统）"
category = "Multi-Agent / Ops SOP Automation"
boundary = "对上承接运维 SOP 驱动的意图识别与工单合规审查，对下对接内部工单与变更系统，通过确定性规则引擎与 LLM Guardrails 双重校验，实现事务自动化闭环与全程留痕。"
gov_title = "双重校验与治理"
context_note = "内部项目 · 未公开源码；规模与提效数据来自实际项目交付口径。"

[extra.diagram]
agent = "运维 Agent Team"
bus = "OPS SOP / MULTI-AGENT"
gate_title = "双重校验"
gate_1 = "意图识别与 SOP 对齐"
gate_2 = "确定性规则引擎校验"
gate_3 = "LLM Guardrails 校验"
gate_4 = "事务留痕与审计归档"
targets = ["内部工单系统", "变更管理系统", "单据自动补全", "例行事务执行"]
trace = "工单合规审查 · 事务自动化闭环 · 全程留痕"

[extra.facts]
scope = "研发 IT 运维 · SOP 驱动流程自动化"
layer = "Multi-Agent 流程编排 + 双重校验"
systems = "内部工单系统 · 变更管理系统 · 审计归档"
governance = "确定性规则引擎 · LLM Guardrails · 全程留痕"
delivery = "覆盖约 80% 重复性低效场景，累计节省团队约 70% 人力成本"

[[extra.capabilities]]
code = "01"
title = "SOP 流程编排"
summary = "覆盖意图识别到审计归档的 Multi-Agent 流水线"
action = "按运维 SOP 编排意图识别、工单合规审查、单据补全、例行事务执行及审计归档"
controls = ["SOP 对齐", "Multi-Agent 流程编排"]
audit = "事务记录与审计归档"

[[extra.capabilities]]
code = "02"
title = "双重校验与问题治理"
summary = "确定性规则引擎 + LLM Guardrails"
action = "校验提单合规性、变更描述完整性与事务记录"
controls = ["确定性规则引擎", "LLM Guardrails"]
exception = "治理提单滞后、变更描述不完整及事务记录繁杂"
outcome = "覆盖约 80% 重复性低效场景，累计节省团队约 70% 人力成本"

[[extra.capabilities]]
code = "03"
title = "系统对接与闭环交付"
summary = "对接内部工单与变更系统"
action = "联动内部工单与变更系统执行例行事务"
audit = "全程留痕，审计归档"
output = "事务自动化闭环"

[[extra.steps]]
code = "01"
title = "SOP 对齐与编排"
body = "按运维 SOP 设计 Multi-Agent 流程，覆盖意图识别、工单合规审查、单据补全、例行事务执行与审计归档。"

[[extra.steps]]
code = "02"
title = "双重校验"
body = "以确定性规则引擎与 LLM Guardrails 双重校验，治理提单滞后、变更描述不完整及事务记录繁杂等问题。"

[[extra.steps]]
code = "03"
title = "闭环与留痕"
body = "对接内部工单与变更系统，覆盖约 80% 重复性低效场景，实现事务自动化闭环与全程留痕，累计节省团队约 70% 人力成本。"
+++

- **SOP 流程编排** 结合运维 SOP 设计 Multi-Agent 流程，覆盖意图识别、工单合规审查、单据补全、例行事务执行及审计归档，并对接内部工单与变更系统。
- **双重校验与问题治理** 采用确定性规则引擎与 LLM Guardrails 双重校验，治理提单滞后、变更描述不完整及事务记录繁杂等问题。
- **事务自动化与提效** 覆盖约 80% 的重复性低效场景，实现事务自动化闭环与全程留痕，累计节省团队约 70% 人力成本。
