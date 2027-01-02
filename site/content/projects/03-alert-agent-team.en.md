+++
title = "Monitoring & Alerting Agent Team (AIOps for Huawei Hedis Platform)"
summary = "End-to-end AIOps Agent Team that reduced average weekly alerts from 8,000+ to under 800 (90%+ noise reduction) with 100% SLA compliance."
weight = 3
template = "project-detail.html"

[extra]
dates = "March 2026 – Present"
gradient = "#7c2d12,#f38020"
emoji = "img/brand/emoji_storm.png"
emoji_width = 100
private = true
code = "PRJ-03"
detail_url = "/en/projects/03-alert-agent-team/"
title_main = "Monitoring & Alerting Agent Team"
title_note = " (AIOps for Huawei Hedis Platform)"
category = "AIOps / Alert Correlation & Root Cause"
intro = "The Hedis platform fires thousands of alerts daily, drowning on-call engineers in alert storms while real root causes hide in the noise. Correlation-driven reasoning replaces per-alert manual triage — on-call reads conclusions, not raw alerts, and only touches the few the Agent flags for human attention."
boundary = "Built for Huawei's Hedis monitoring and alerting platform, spanning monitoring policy configuration, automated notification, alert correlation analysis, noise reduction, and root cause localization through multi-source metrics and alert topology reasoning."
gov_title = "Reliability Governance"
context_note = "Internal project · source not public; alert volume and SLA figures reflect actual delivery."

mermaid = """
flowchart TD
  MET["Multi-source metrics"] --> WIN["Unified correlation window"]
  EVT["Change events"] --> WIN
  TOPO["Alert topology"] --> WIN
  WIN --> COR{"Correlation inference"}
  COR -->|"Noise / mergeable"| SUP["Merge & suppress"]
  COR -->|"Root alert"| RC["Root cause analysis"]
  RC --> ACT{"Human action needed?"}
  ACT -->|"Yes"| PAGE(["Notify on-call with the reasoning attached"])
  ACT -->|"No"| AUTO(["Auto-handled & logged"])
  RC --> ADV["Architecture advice to service owners"]
"""

[[extra.stats]]
value = "90%+"
label = "weekly alerts cut from 8,000+ to under 800"

[[extra.stats]]
value = "12"
label = "architectural alert storms remediated within two months of launch"

[[extra.stats]]
value = "100%"
label = "SLA compliance since launch"

[extra.diagram]
agent = "Alerting Agent Team"
bus = "AIOPS / TOPOLOGY CORRELATION"
gate_title = "ALERT GOVERNANCE"
gate_1 = "Monitoring policy config"
gate_2 = "Automated notification"
gate_3 = "Correlation & noise reduction"
gate_4 = "Root cause & advice"
targets = ["Multi-source metrics", "Alert topology", "Hedis alerting platform", "Optimization advice"]
trace = "Weekly alerts 8,000+ → under 800 · 90%+ noise reduction · 100% SLA"

[[extra.capabilities]]
code = "01"
title = "Policy Configuration & Notification"
summary = "Monitoring policies and automated alert notification"
detail = "Policy configuration and the notification pipeline are fully templated: onboarding a new service no longer means manual setup — an initial policy is generated from the service profile, so every service launches with a sane alerting baseline."
action = "Configure monitoring policies and automated notification"
output = "Hedis platform monitoring and notification pipeline"

[[extra.capabilities]]
code = "02"
title = "Correlation & Noise Reduction"
summary = "Multi-source metrics + alert topology reasoning"
detail = "Multi-source metrics, change events, and the alert topology share one correlation window: noisy alerts are merged and suppressed inside the window, keeping only informative root alerts — each notification carries its reasoning evidence."
action = "Correlate multi-source metrics and alert topology to reduce noise"
outcome = "Average weekly alerts cut from 8,000+ to under 800 (90%+ noise reduction)"

[[extra.capabilities]]
code = "03"
title = "Root Cause & Reliability"
summary = "Remediate alert storms and drive architecture improvements"
detail = "Recurring architectural alert storms are archived with root-cause analysis and distilled into optimization recommendations pushed to service owners — closing the loop from alerting to remediation to prevention."
action = "Localize architectural alert storms and produce optimization recommendations"
audit = "12 architectural alert storms identified and remediated within two months of launch"
output = "3–7 architectural optimization recommendations per month; 100% SLA compliance since launch"
+++
