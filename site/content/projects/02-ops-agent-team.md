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
intro = "运维团队每天被重复工单淹没：提单、补单、例行变更占掉大量人力。把 SOP 交给 Multi-Agent 编排执行，人只处理规则引擎和 Guardrails 都拿不准的少数 case，团队精力回到真正需要判断力的工作上。"
boundary = "对上承接运维 SOP 驱动的意图识别与工单合规审查，对下对接内部工单与变更系统，通过确定性规则引擎与 LLM Guardrails 双重校验，实现事务自动化闭环与全程留痕。"
gov_title = "双重校验与治理"
context_note = "内部项目 · 未公开源码；规模与提效数据来自实际项目交付口径。"

mermaid = """
flowchart TD
  SOP(["SOP 运维知识库 · 唯一事实来源"]) --> ORCH["任务编排 · Agent 分工"]
  ORCH --> A["巡检 Agent"]
  ORCH --> B["处置 Agent"]
  ORCH --> C["验证 Agent"]
  A --> G{"治理门: 权限隔离 / 预算熔断 / HITL"}
  B --> G
  C --> G
  G -->|"通过"| DONE(["结果回写 · 复盘归档"])
  G -->|"拦截"| APPR["人工审批后继续"]
  APPR --> DONE
"""

[[extra.stats]]
value = "~80%"
label = "重复性低效场景实现自动化覆盖"

[[extra.stats]]
value = "~70%"
label = "团队人力成本累计节省"

[[extra.stats]]
value = "2×"
label = "双重校验：确定性规则引擎 + LLM Guardrails"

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

[[extra.capabilities]]
code = "01"
title = "SOP 流程编排"
summary = "覆盖意图识别到审计归档的 Multi-Agent 流水线"
detail = "流程以 SOP 为唯一事实来源编排，Agent 链路里的每一步都对应 SOP 中的一个可审计节点，执行跑偏即熔断，不会带着错误继续往下走。"
action = "按运维 SOP 编排意图识别、工单合规审查、单据补全、例行事务执行及审计归档"
controls = ["SOP 对齐", "Multi-Agent 流程编排"]
audit = "事务记录与审计归档"

[[extra.capabilities]]
code = "02"
title = "双重校验与问题治理"
summary = "确定性规则引擎 + LLM Guardrails"
detail = "规则引擎负责硬校验——字段完整性、权限边界等确定性约束；Guardrails 负责软校验——描述语义与越权倾向；两层都通过才放行执行，任何一层拦截都会进入人工处理队列。"
action = "校验提单合规性、变更描述完整性与事务记录"
controls = ["确定性规则引擎", "LLM Guardrails"]
exception = "治理提单滞后、变更描述不完整及事务记录繁杂"
outcome = "覆盖约 80% 重复性低效场景，累计节省团队约 70% 人力成本"

[[extra.capabilities]]
code = "03"
title = "系统对接与闭环交付"
summary = "对接内部工单与变更系统"
detail = "与工单、变更系统的对接复用既有 API，不侵入原系统；所有事务写操作均双写留痕，事后可逐帧回放，审计与排障都有一手证据。"
action = "联动内部工单与变更系统执行例行事务"
audit = "全程留痕，审计归档"
output = "事务自动化闭环"
+++
