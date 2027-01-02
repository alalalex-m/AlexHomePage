+++
title = "IT Operations Agent Team (Multi-Agent Workflow Automation System)"
summary = "Orchestrated multi-agent workflows aligned with ops SOPs, automating ~80% of repetitive scenarios and cutting team manual effort by ~70%."
weight = 2
template = "project-detail.html"

[extra]
dates = "July 2026 – Present"
gradient = "#1e293b,#0d9488"
emoji = "img/brand/emoji_compass.png"
emoji_width = 100
private = true
code = "PRJ-02"
detail_url = "/en/projects/02-ops-agent-team/"
title_main = "IT Operations Agent Team"
title_note = " (Multi-Agent Workflow Automation System)"
category = "Multi-Agent / Ops SOP Automation"
intro = "Ops teams drown in repetitive tickets every day: submission, completion, routine changes consume enormous manual effort. Handing SOPs to a Multi-Agent pipeline means people only handle the few cases where neither the rule engine nor Guardrails is confident — attention goes back to work that actually needs judgment."
boundary = "Upstream, it runs intent recognition and ticket compliance review aligned with operations SOPs; downstream, it integrates internal ticketing and change management systems. A deterministic rule engine and LLM Guardrails provide dual validation for closed-loop execution with full auditability."
gov_title = "Dual Validation"
context_note = "Internal project · source not public; scale and effort figures reflect actual delivery."

mermaid = """
flowchart TD
  SOP(["SOP knowledge base · single source of truth"]) --> ORCH["Orchestrate tasks & split agents"]
  ORCH --> A["Inspect agent"]
  ORCH --> B["Remediate agent"]
  ORCH --> C["Verify agent"]
  A --> G{"Governance gate: permissions / budget fuse / HITL"}
  B --> G
  C --> G
  G -->|"Pass"| DONE(["Write back results & archive the review"])
  G -->|"Blocked"| APPR["Continue after human approval"]
  APPR --> DONE
"""

[[extra.stats]]
value = "~80%"
label = "of repetitive, low-efficiency workflows automated"

[[extra.stats]]
value = "~70%"
label = "cumulative reduction in team manual effort"

[[extra.stats]]
value = "2×"
label = "dual validation: deterministic rule engine + LLM Guardrails"

[extra.diagram]
agent = "Ops Agent Team"
bus = "OPS SOP / MULTI-AGENT"
gate_title = "DUAL VALIDATION"
gate_1 = "Intent & SOP alignment"
gate_2 = "Deterministic rule engine"
gate_3 = "LLM Guardrails"
gate_4 = "Audit archiving"
targets = ["Internal ticketing", "Change management", "Form auto-completion", "Routine execution"]
trace = "Ticket compliance review · closed-loop execution · full audit trail"

[[extra.capabilities]]
code = "01"
title = "SOP Workflow Orchestration"
summary = "Multi-Agent pipeline from intent recognition to audit archiving"
detail = "The SOP is the single source of truth for orchestration: every step in the Agent chain maps to one auditable SOP node, and any deviation trips a circuit breaker instead of carrying the error downstream."
action = "Orchestrate intent recognition, ticket compliance review, form auto-completion, routine task execution, and audit archiving"
controls = ["SOP alignment", "Multi-Agent orchestration"]
audit = "Operational records and audit archiving"

[[extra.capabilities]]
code = "02"
title = "Dual Validation & Remediation"
summary = "Deterministic rule engine + LLM Guardrails"
detail = "The rule engine handles hard checks — field completeness, permission boundaries, deterministic constraints; Guardrails handles soft checks — description semantics and privilege-escalation tendencies. Execution proceeds only when both layers pass; anything intercepted lands in a manual-review queue."
action = "Validate ticket compliance, change description completeness, and operational records"
controls = ["Deterministic rule engine", "LLM Guardrails"]
exception = "Remediate delayed ticket submission, incomplete change descriptions, and fragmented records"
outcome = "~80% of repetitive workflows automated; ~70% reduction in team manual effort"

[[extra.capabilities]]
code = "03"
title = "System Integration & Closed Loop"
summary = "Connected to internal ticketing and change systems"
detail = "Integration reuses existing ticketing and change-management APIs without touching the host systems; every transactional write is double-logged, so audits and troubleshooting always have first-hand evidence to replay."
action = "Execute routine tasks across internal ticketing and change management systems"
audit = "Full auditability and archiving"
output = "Closed-loop workflow automation"
+++
