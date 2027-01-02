+++
title = "监控告警 Agent Team（华为 Hedis 平台 AIOps）"
summary = "端到端 AIOps Agent Team，周均告警量由 8,000+ 降至 800 以下（降噪 90%+），SLA 达标率 100%。"
weight = 3
template = "project-detail.html"

[extra]
dates = "March 2026 – Present"
gradient = "#7c2d12,#f38020"
emoji = "img/brand/emoji_storm.png"
emoji_width = 100
private = true
code = "PRJ-03"
detail_url = "/projects/03-alert-agent-team/"
title_main = "监控告警 Agent Team"
title_note = "（华为 Hedis 平台 AIOps）"
category = "AIOps / Alert Correlation & Root Cause"
intro = "Hedis 平台日均告警数千条，值班同学深陷告警风暴，真正的根因反而被噪声淹没。以关联推理替代逐条人肉降噪，把「看告警」变成「看结论」——值班只处理 Agent 判定需要人介入的那几条。"
boundary = "面向华为 Hedis 监控告警平台，覆盖监控策略配置、自动通知、告警关联分析、降噪与根因定位；基于多源指标与告警拓扑关联推理，将周均告警量由 8,000+ 降至 800 以下。"
gov_title = "降噪与稳定性治理"
context_note = "内部项目 · 未公开源码；告警量与 SLA 数据来自实际项目交付口径。"

mermaid = """
flowchart TD
  MET["多源指标"] --> WIN["统一关联窗口"]
  EVT["变更事件"] --> WIN
  TOPO["告警拓扑"] --> WIN
  WIN --> COR{"关联推理判定"}
  COR -->|"噪声 / 可合并"| SUP["合并与抑制"]
  COR -->|"根告警"| RC["根因定位"]
  RC --> ACT{"需要人介入?"}
  ACT -->|"是"| PAGE(["通知值班 · 附推理依据"])
  ACT -->|"否"| AUTO(["自动处置 · 留痕"])
  RC --> ADV["架构优化建议 → 服务 Owner"]
"""

[[extra.stats]]
value = "90%+"
label = "周均告警量由 8,000+ 降至 800 以下"

[[extra.stats]]
value = "12 起"
label = "上线两个月内定位并治理架构性告警风暴"

[[extra.stats]]
value = "100%"
label = "项目上线以来 SLA 达标率"

[extra.diagram]
agent = "监控告警 Agent Team"
bus = "AIOPS / TOPOLOGY CORRELATION"
gate_title = "告警治理链路"
gate_1 = "监控策略配置"
gate_2 = "自动通知"
gate_3 = "告警关联分析与降噪"
gate_4 = "根因定位与架构建议"
targets = ["多源指标", "告警拓扑", "Hedis 告警平台", "架构优化建议"]
trace = "周均告警 8,000+ → 800 以下 · 降噪 90%+ · SLA 达标率 100%"

[[extra.capabilities]]
code = "01"
title = "监控策略与自动通知"
summary = "覆盖策略配置与告警通知链路"
detail = "策略配置与通知链路全部模板化，新服务接入不再手动配置，而是按服务画像自动生成初始策略，上线即有合理的告警基线。"
action = "配置监控策略并实现告警自动通知"
output = "Hedis 平台监控与通知链路"

[[extra.capabilities]]
code = "02"
title = "关联分析与降噪"
summary = "多源指标 + 告警拓扑关联推理"
detail = "把多源指标、变更事件与告警拓扑放进同一关联窗口：噪声告警在窗口内被合并、抑制，只保留有信息量的根告警，通知里直接带推理依据。"
action = "基于多源指标与告警拓扑进行关联推理与降噪"
outcome = "周均告警量由 8,000+ 降至 800 以下（降噪 90%+）"

[[extra.capabilities]]
code = "03"
title = "根因定位与稳定性改进"
summary = "治理架构性告警风暴并输出优化建议"
detail = "对反复出现的架构性告警风暴做根因归档，沉淀为架构优化建议推给服务 Owner，形成「告警 → 治理 → 预防」的稳定性改进闭环。"
action = "定位架构性告警风暴，输出架构优化建议"
audit = "上线两个月内定位并治理 12 起架构性告警风暴"
output = "月均 3–7 条架构优化建议，SLA 达标率保持 100%"
+++
