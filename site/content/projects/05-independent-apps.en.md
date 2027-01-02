+++
title = "Independent Software Projects (AI Audio, WeChat Mini Programs & iOS Apps)"
summary = "Shipped 20+ software projects since 2020: RVC voice platform, commercial WeChat mini programs, and native iOS apps, totaling 38k+ LOC."
weight = 5
template = "project-detail.html"

[extra]
dates = "March 2020 – Present"
gradient = "#0f172a,#db2777"
emoji = "img/brand/emoji_plane.png"
emoji_width = 100
github = "https://github.com/alalalex-m"
code = "PRJ-05"
detail_url = "/en/projects/05-independent-apps/"
title_main = "Independent Software Projects"
title_note = " (AI Audio, WeChat Mini Programs & iOS Apps)"
category = "Independent Products / AI Audio · Mini Programs · iOS"
intro = "Shipping independently since 2020: AI audio desktop tools first, then commercial WeChat mini programs, then native iOS apps. One person covers the full path from product definition to development, launch, and maintenance — not just an engineer who writes code, but someone accountable for the experience and the business outcome."
boundary = "20+ software projects shipped independently since 2020: an RVC voice platform, commercial WeChat mini programs, and native iOS apps — spanning local inference and API services, domain modeling and RBAC state management, and real-time audio analysis and interactive visualization, totaling 38k+ LOC."
gov_title = "Engineering Practice"
context_note = "Independently developed projects; LOC figures reflect actual delivery. Public repositories are linked on GitHub."

mermaid = """
flowchart TD
  ID(["Product idea"]) --> PROTO["Ship an MVP within two weeks"]
  PROTO --> SHIP["Release it"]
  SHIP --> DATA{"Real user data"}
  DATA -->|"Retention & revenue on target"| ITER["Keep iterating & thickening features"]
  DATA -->|"Below the bar"| KILL(["Sunset decisively & keep the lessons"])
  ITER --> DATA
"""

[[extra.stats]]
value = "20+"
label = "software projects delivered independently"

[[extra.stats]]
value = "38k+"
label = "lines of effective code in total"

[[extra.stats]]
value = "2020"
label = "shipping continuously since, development and maintenance alike"

[extra.diagram]
agent = "Independent Apps"
bus = "FULL-STACK / NATIVE / AI AUDIO"
gate_title = "ENGINEERING"
gate_1 = "Domain modeling & APIs"
gate_2 = "RBAC state management"
gate_3 = "Local inference & APIs"
gate_4 = "Production maintenance & audio Viz"
targets = ["AI voice platform", "WeChat mini programs", "Native iOS apps", "20+ shipped projects"]
trace = "38k+ LOC total · shipping independently since 2020"

[[extra.capabilities]]
code = "01"
title = "AI Voice Platform"
summary = "RVC model training, voice conversion, and Edge TTS desktop app"
detail = "A hybrid local-inference and API-service architecture: PyQt6 desktop shell, Redis task queue, Express.js back end. The full training and voice-conversion pipeline is visualized, so users never touch a command line to run a complete training job."
action = "Independently built a desktop app for RVC model training, voice conversion, and Edge TTS (~8k LOC)"
controls = ["Python", "PyTorch", "Redis", "Express.js", "PyQt6"]
output = "Desktop app connecting local inference and API services"

[[extra.capabilities]]
code = "02"
title = "Commercial WeChat Mini Programs"
summary = "Secondhand trading, gym booking, and study room management"
detail = "All three commercial mini programs share one domain-modeling and RBAC state layer, with a centralized permission state machine — new business lines only swap the domain model. They run with real users and real orders, maintained in continuous iteration since launch."
action = "Independently developed and launched apps for secondhand trading, gym booking, and study room management (30k+ cumulative LOC)"
controls = ["Domain modeling", "Front-end/back-end APIs", "RBAC state management"]
exception = "Production maintenance"
output = "Live commercial mini programs"

[[extra.capabilities]]
code = "03"
title = "Native iOS Applications"
summary = "Apple Music live lyrics, vocal pitch visualization, and productivity tools"
detail = "All real-time audio analysis runs on-device: word-by-word lyric alignment and vocal pitch visualization work fully offline, with Swift processing the audio stream directly for low latency."
action = "Built Apple Music real-time lyrics, vocal training pitch visualization, and productivity tools"
controls = ["Swift", "Real-time audio analysis", "Interactive visualization"]
output = "Native iOS apps"
+++
