+++
title = "独立软件开发项目（AI 语音、微信小程序与 iOS 应用）"
summary = "自 2020 年起独立交付 20+ 软件项目：RVC 语音平台、商业微信小程序、iOS 原生应用，累计 38k+ 行有效代码。"
weight = 5
template = "project-detail.html"

[extra]
dates = "March 2020 – Present"
gradient = "#0f172a,#db2777"
emoji = "img/brand/emoji_plane.png"
emoji_width = 100
github = "https://github.com/alalalex-m"
code = "PRJ-05"
detail_url = "/projects/05-independent-apps/"
title_main = "独立软件开发项目"
title_note = "（AI 语音、微信小程序与 iOS 应用）"
category = "Independent Products / AI Audio · Mini Programs · iOS"
intro = "2020 年至今持续独立交付：从 AI 语音桌面工具，到商业微信小程序，再到 iOS 原生应用。一个人走完产品定义、开发、上线与维护全流程——不只是一个会写代码的工程师，也是一个对体验和商业结果负责的产品人。"
boundary = "自 2020 年起独立交付 20+ 软件项目：RVC 语音平台、商业微信小程序与 iOS 原生应用，覆盖本地推理与 API 服务、业务建模与权限状态管理、实时音频分析与交互可视化，累计 38k+ 行有效代码。"
gov_title = "工程实践"
context_note = "个人独立开发项目；代码规模来自实际交付统计，公开仓库见 GitHub。"

mermaid = """
flowchart TD
  ID(["产品想法"]) --> PROTO["两周内做出最小原型"]
  PROTO --> SHIP["发布上架"]
  SHIP --> DATA{"真实用户数据"}
  DATA -->|"留存与收入达标"| ITER["持续迭代 · 加厚功能"]
  DATA -->|"未达标准"| KILL(["果断下线 · 复盘沉淀"])
  ITER --> DATA
"""

[[extra.stats]]
value = "20+"
label = "独立交付软件项目"

[[extra.stats]]
value = "38k+"
label = "累计有效代码行数"

[[extra.stats]]
value = "2020"
label = "年起持续交付，兼顾开发与上线维护"

[extra.diagram]
agent = "独立软件项目"
bus = "FULL-STACK / NATIVE / AI AUDIO"
gate_title = "工程要素"
gate_1 = "业务建模与前后端接口"
gate_2 = "RBAC 权限状态管理"
gate_3 = "本地推理与 API 服务"
gate_4 = "上线维护与音频可视化"
targets = ["AI 语音平台", "商业微信小程序", "iOS 原生应用", "20+ 交付项目"]
trace = "累计 38k+ 行有效代码 · 自 2020 年起持续交付"

[[extra.capabilities]]
code = "01"
title = "AI 语音平台"
summary = "RVC 模型训练、音色转换与 Edge TTS 桌面应用"
detail = "本地推理与 API 服务混合架构：PyQt6 桌面壳、Redis 任务队列、Express.js 后端；模型训练与音色转换全流程可视化，用户不碰命令行也能完成完整训练。"
action = "独立开发 RVC 模型训练、音色转换与 Edge TTS 桌面应用（约 8k 行有效代码）"
controls = ["Python", "PyTorch", "Redis", "Express.js", "PyQt6"]
output = "打通本地推理及 API 服务的桌面应用"

[[extra.capabilities]]
code = "02"
title = "商业微信小程序"
summary = "二手交易、健身房预约与自习室管理"
detail = "三款商业小程序共用一套业务建模与 RBAC 状态层，权限状态机集中管理，新增业务线只需替换领域模型；上线后持续迭代维护，承担真实用户与真实订单。"
action = "独立开发二手交易、健身房预约及自习室管理等应用（累计 30k+ 行有效代码）"
controls = ["业务建模", "前后端接口", "RBAC 权限状态管理"]
exception = "上线维护"
output = "独立开发并上线的商业小程序"

[[extra.capabilities]]
code = "03"
title = "iOS 原生应用"
summary = "Apple Music 实时歌词、声乐音高可视化与效率工具"
detail = "实时音频分析全部在端上完成：歌词逐字对齐、声乐音高可视化都不依赖云端，Swift 直接处理音频流，保证低延迟与离线可用。"
action = "开发 Apple Music 实时歌词、声乐训练音高可视化及效率工具"
controls = ["Swift", "实时音频分析", "交互可视化"]
output = "iOS 原生应用"
+++
