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
boundary = "Upstream, it carries long-horizon Agent execution; downstream, a unified Tool Calling / MCP layer connects code repositories, CI/CD, monitoring/logging, and ticketing. Permission isolation, credential redaction, budget circuit breakers, and HITL approval for high-risk changes define the execution boundary."
context_note = "Based on work I personally contributed to this department-level inner-source effort; internal source and internal metrics are not public."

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
action = "Encapsulates code repositories, CI/CD, monitoring/logging, and ticketing tools"
controls = ["Input schema validation"]
exception = "Structured error feedback and retry mechanisms"

[[extra.capabilities]]
code = "02"
title = "Context & Safety Governance"
summary = "Hierarchical compaction, trajectory persistence, retrieval injection"
action = "Hierarchical context compaction and code/documentation retrieval injection"
controls = ["Permission isolation", "Credential redaction", "Budget circuit breakers", "HITL approval for high-risk changes"]
approval = "Human-in-the-loop approval for high-risk changes"
audit = "Session trajectory persistence"
outcome = "Improves stability and safety in long-horizon task execution"

[[extra.capabilities]]
code = "03"
title = "Evaluation & Engineering Delivery"
summary = "End-to-end Trajectory Tracing and automated regression evaluation"
action = "Trajectory Tracing, latency/token monitoring, automated regression evaluation datasets"
audit = "Trajectory Tracing, latency/token monitoring"
output = "CLI / SDK tools and inner-source template documentation for teams to onboard and customize agents"
+++
