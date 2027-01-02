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
intro = "各部门做 Agent 应用时都要重复解决同样三件事：工具怎么接、上下文怎么管、效果怎么评。把这三件事沉淀成一个部门级统一框架，让团队不必再各造各的轮子，DeepSeek 系列模型在此之上即插即用。"
boundary = "对上承接 Agent 长程任务执行，对下通过统一 Tool Calling / MCP 层接入代码仓、CI/CD、监控日志与工单；权限隔离、凭据脱敏、预算熔断与高危变更人工审批构成执行边界。"
context_note = "本页内容来自本人实际参与的部门内源建设；内部源码与内部指标未公开。"

mermaid = """
flowchart TD
  IN(["任务输入"]) --> PLAN["任务分解 · 生成执行计划"]
  PLAN --> EXEC["沙箱执行 · 工具调用"]
  EXEC --> CHECK{"Guardrails 校验"}
  CHECK -->|"硬校验通过"| NEXT["进入下一步"]
  CHECK -->|"软校验告警"| WARN["标注风险 · 继续执行"]
  CHECK -->|"硬校验拦截"| HITL["人工介入队列"]
  HITL --> FIX["修正执行计划"]
  FIX --> EXEC
  WARN --> NEXT
  NEXT --> BUDGET{"预算与步数余量充足?"}
  BUDGET -->|"是"| EXEC
  BUDGET -->|"耗尽"| OUT(["产物交付 · 全程执行留痕"])
"""

[[extra.stats]]
value = "4"
label = "类系统统一接入（代码仓 · CI/CD · 监控日志 · 工单）"

[[extra.stats]]
value = "4"
label = "道执行治理闸门，全部调用前置校验"

[[extra.stats]]
value = "2"
label = "种交付形态：CLI / SDK + 内源模板文档"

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

[[extra.capabilities]]
code = "01"
title = "工具调用与系统集成"
summary = "统一 Tool Calling / MCP 接入层"
detail = "四类工具走同一注册协议接入，调用方不感知底层 API 差异；调用失败按错误类型分级处理——可重试错误自动退避重试，不可重试错误结构化回传给模型自行决策。"
action = "封装代码仓、CI/CD、监控日志及工单工具"
controls = ["入参 Schema 校验"]
exception = "结构化错误回传与重试机制"

[[extra.capabilities]]
code = "02"
title = "上下文与安全治理"
summary = "分层上下文压缩、会话轨迹持久化与检索注入"
detail = "长程任务的上下文分层管理：系统指令常驻、关键结论摘要化、原始轨迹落盘可回放；所有治理策略在工具执行前统一拦截，会话结束后生成完整轨迹快照。"
action = "分层上下文压缩、代码/文档检索注入"
controls = ["权限隔离", "凭据脱敏", "预算熔断", "高危变更人工审批"]
approval = "高危变更人工审批（HITL）"
audit = "会话轨迹持久化"
outcome = "提升长程任务执行的稳定性与安全性"

[[extra.capabilities]]
code = "03"
title = "评测与工程化交付"
summary = "全链路 Trajectory Tracing 与自动化回归评测"
detail = "评测集覆盖单工具调用、多步编排与异常路径三类场景，框架每次改动自动跑回归；耗时与 Token 曲线按版本对比，防止能力迭代引入隐性回退。"
action = "Trajectory Tracing、耗时及 Token 监控、自动化回归评测集"
audit = "Trajectory Tracing、耗时及 Token 监控"
output = "CLI / SDK 与内源模板文档，支持部门同事接入和定制 Agent"
+++
