+++
title = "R&D IT Operations Desktop Platform (0-to-1 Delivery)"
summary = "Led 0-to-1 architecture, full-stack development, and production delivery of a unified operations workbench with an integrated SRE Agent."
weight = 4
template = "project-detail.html"

[extra]
dates = "December 2025 – Present"
gradient = "#312e81,#6366f1"
emoji = "img/brand/emoji_lantage.png"
emoji_width = 100
private = true
code = "PRJ-04"
detail_url = "/en/projects/04-ops-desktop/"
title_main = "R&D IT Operations Desktop Platform"
title_note = " (0-to-1 Delivery)"
category = "Platform Engineering / Unified Ops Workbench"
intro = "Ops tooling is scattered across system consoles — one full inspection means bouncing between seven or eight screens. This workbench was built from 0 to 1 to bring KPI observability, change governance, and disaster recovery into one interface, then wire in an SRE Agent — troubleshooting shifts from hunting for data to reading conclusions."
boundary = "A unified operations workbench built from 0 to 1, integrating operational KPI dashboards, high-risk change approval and auditing, cross-AC disaster recovery management, and an SRE Agent for alert context injection, AI-assisted troubleshooting, and closed-loop remediation."
gov_title = "Workbench Capabilities"
context_note = "Internal project · source not public; based on 0-to-1 architecture, full-stack development, and production delivery I led."

mermaid = """
flowchart TD
  SCAN["Local process / port / service scan"] --> RULE{"Rule engine · hard validation"}
  RULE -->|"Whitelisted action"| EXEC["Auto execute"]
  RULE -->|"Sensitive action"| HITL["Human approval panel"]
  HITL -->|"Approved"| EXEC
  HITL -->|"Rejected"| REJ(["Rejected & logged"])
  EXEC --> AUDIT["Audit report & operation trail"]
  AUDIT --> END(["Desktop state converged"])
"""

[[extra.stats]]
value = "0→1"
label = "led the full path from architecture design to production delivery"

[[extra.stats]]
value = "3"
label = "governance capabilities unified in one workbench (changes · DR · dashboards)"

[[extra.stats]]
value = "1"
label = "SRE Agent closed loop — troubleshooting advice on every alert"

[extra.diagram]
agent = "Ops Desktop Platform"
bus = "UNIFIED OPS WORKBENCH"
gate_title = "WORKBENCH"
gate_1 = "Operational KPI dashboards"
gate_2 = "High-risk change approval"
gate_3 = "Cross-AC disaster recovery"
gate_4 = "SRE Agent closed loop"
targets = ["Alert context injection", "AI-assisted troubleshooting", "Change approval", "DR management"]
trace = "0-to-1 architecture · full-stack development · production delivery"

[[extra.capabilities]]
code = "01"
title = "0-to-1 Architecture & Full-Stack Delivery"
summary = "Led architecture, development, and production launch"
detail = "Front end and back end are separated, with modules organized by governance domain. Built to production standards from the first line of code — tests, gradual rollout, and monitoring in place — so it shipped directly as production-ready, with no demo-to-production rework."
action = "Lead 0-to-1 architecture design, full-stack development, and production delivery"
output = "Unified operations workbench"

[[extra.capabilities]]
code = "02"
title = "Ops Governance & SRE Agent"
summary = "KPI dashboards, change approval, cross-AC DR, and Agent loop"
detail = "High-risk changes pass a two-person defense line of approval plus audit; cross-AC DR provides one-click switchover with drill records. When an alert fires, the SRE Agent injects alert context automatically and proposes troubleshooting steps, and remediation actions flow back into the platform's audit trail."
action = "Integrate KPI dashboards, high-risk change approval and auditing, cross-AC DR management, and SRE Agent"
controls = ["High-risk change approval & audit", "Cross-AC disaster recovery"]
outcome = "Alert context injection, AI-assisted troubleshooting, and closed-loop remediation"
+++
