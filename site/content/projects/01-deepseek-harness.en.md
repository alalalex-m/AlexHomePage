+++
title = "Inner-Source DeepSeek Harness Framework (Huawei Department-Level Inner-Source)"
summary = "Built an inner-source LLM Harness for the Automotive BU: unified Tool Calling / MCP layer, context and safety governance, and full-lifecycle evaluation."
weight = 1
template = "project-detail.html"

[extra]
dates = "May 2026 – Present"
gradient = "#0f172a,#2563eb"
emoji = "img/brand/emoji_brick.png"
emoji_width = 100
private = true
code = "PRJ-01"
detail_url = "/en/projects/01-deepseek-harness/"
category = "LLM Harness / Tool Calling · MCP"
intro = "Every team building Agent applications faces the same three problems: how to connect tools, how to manage context, and how to evaluate quality. This department-level framework consolidates all three so teams stop reinventing the wheel — DeepSeek models plug in and work out of the box."
boundary = "Upstream, it carries long-horizon Agent execution; downstream, a unified Tool Calling / MCP layer connects code repositories, CI/CD, monitoring/logging, and ticketing. Permission isolation, credential redaction, budget circuit breakers, and HITL approval for high-risk changes define the execution boundary."
context_note = "Based on work I personally contributed to this department-level inner-source effort; internal source and internal metrics are not public."

mermaid = """
flowchart TD
  IN(["Task input"]) --> PLAN["Decompose task & build plan"]
  PLAN --> EXEC["Sandboxed execution & tool calls"]
  EXEC --> CHECK{"Guardrails check"}
  CHECK -->|"Hard checks pass"| NEXT["Proceed to next step"]
  CHECK -->|"Soft warnings"| WARN["Flag risk & continue"]
  CHECK -->|"Blocked"| HITL["Human-in-the-loop queue"]
  HITL --> FIX["Revise the plan"]
  FIX --> EXEC
  WARN --> NEXT
  NEXT --> BUDGET{"Budget & step headroom left?"}
  BUDGET -->|"Yes"| EXEC
  BUDGET -->|"Exhausted"| OUT(["Deliver artifacts with a full audit trail"])
"""

[[extra.stats]]
value = "4"
label = "system families unified: code repos, CI/CD, monitoring & logs, ticketing"

[[extra.stats]]
value = "4"
label = "governance gates, enforced before every tool call"

[[extra.stats]]
value = "2"
label = "delivery forms: CLI / SDK plus inner-source template docs"

[extra.diagram]
agent = "DeepSeek Harness"
bus = "TOOL CALLING / MCP"
gate_title = "EXECUTION GOVERNANCE"
gate_1 = "Input schema validation"
gate_2 = "Permission isolation · credential redaction"
gate_3 = "Budget circuit breakers"
gate_4 = "HITL approval for high-risk changes"
targets = ["Code repos", "CI/CD", "Monitoring & logs", "Ticketing"]
trace = "Trajectory Tracing · latency / token monitoring · automated regression evaluation"

[[extra.capabilities]]
code = "01"
title = "Tool Calling & System Integration"
summary = "Unified Tool Calling / MCP integration layer"
detail = "All four tool families register through one protocol, so callers never see the underlying API differences. Call failures are triaged by type: retryable errors back off and retry automatically, while non-retryable errors are returned structurally for the model to reason about."
action = "Encapsulates code repositories, CI/CD, monitoring/logging, and ticketing tools"
controls = ["Input schema validation"]
exception = "Structured error feedback and retry mechanisms"

[[extra.capabilities]]
code = "02"
title = "Context & Safety Governance"
summary = "Hierarchical compaction, trajectory persistence, retrieval injection"
detail = "Long-horizon context is managed in layers: system instructions stay resident, key conclusions are summarized, and raw trajectories are persisted for replay. Governance policies intercept uniformly before tool execution, and each session ends with a complete trajectory snapshot."
action = "Hierarchical context compaction and code/documentation retrieval injection"
controls = ["Permission isolation", "Credential redaction", "Budget circuit breakers", "HITL approval for high-risk changes"]
approval = "Human-in-the-loop approval for high-risk changes"
audit = "Session trajectory persistence"
outcome = "Improves stability and safety in long-horizon task execution"

[[extra.capabilities]]
code = "03"
title = "Evaluation & Engineering Delivery"
summary = "End-to-end Trajectory Tracing and automated regression evaluation"
detail = "The evaluation suite covers three scenario classes — single tool calls, multi-step orchestration, and exception paths — and runs automatically on every framework change. Latency and token curves are compared per version to catch silent regressions during iteration."
action = "Trajectory Tracing, latency/token monitoring, automated regression evaluation datasets"
audit = "Trajectory Tracing, latency/token monitoring"
output = "CLI / SDK tools and inner-source template documentation for teams to onboard and customize agents"
+++
