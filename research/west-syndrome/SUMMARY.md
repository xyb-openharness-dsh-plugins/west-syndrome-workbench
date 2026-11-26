# 小痉宝 WestPal · West 综合征/婴儿癫痫痉挛综合征（IESS）临床试验快照摘要（2026-11-26）

> **诚实声明**：**0 患者访谈 / 0 临床审核**。本快照由 ClinicalTrials.gov API v2 真实检索生成，仅用于患儿家庭与随访团队离线查阅和复诊沟通准备；**所有临床试验登记状态未核实，不代表入组资格，请以官方登记页及小儿神经科主诊医生评估为准**。

- **病种**：West 综合征 / 婴儿癫痫痉挛综合征（West Syndrome / Infantile Epileptic Spasms Syndrome, **IESS** · 罕见病 #86 / 国家目录 #509）
- **数据来源**：ClinicalTrials.gov API v2（`https://clinicaltrials.gov/api/v2/studies`）
- **快照日期**：`2026-11-26`（UTC 拉取时间：`2026-11-26T00:00:00.000Z`）
- **去重并剔除健康受试者/预防性疫苗后真实试验总数**：**35 条**（含中国/港澳台研究中心 **0 条**）
- **健康受试者与预防性疫苗排除**：入库阶段已 100% 剔除（`healthyVolunteers === true` 0 条、预防性疫苗研究 0 条），前端与后端匹配引擎（`trial-match.js`）同步执行硬性排除（`pct: 0, tier: '硬性条件不满足'`）

## 1. 三组检索式命中明细（`source_statuses`）

| `source_id` | 检索条件（`query.cond`） | API `totalCount` | 本次拉取 | 去重并过滤后保留 | 状态 |
|---|---|---:|---:|---:|---|
| `ctgov-is` | `Infantile Spasms` | 49 | 40 | 33 | `ok` |
| `ctgov-west` | `West Syndrome` | 108 | 40 | 0 | `ok` |
| `ctgov-iess` | `Epileptic Spasms / IESS` | 15 | 15 | 2 | `ok` |

## 2. 快照文件与一致性门禁

- `research/west-syndrome/trials.jsonl`（35 条，12 项核心快照字段齐全）
- `research/west-syndrome/trials.sqlite`（35 条 `trials` + 3 条 `source_statuses`，含 `raw_json` 兼容 `dsh/workbench.js`）
- `research/west-syndrome/manifest.json`（含 `recordCount: 35, dbCount: 35, sourceStatusRows: 3` 与 SHA-256 校验值）
- `data/trials.json`（35 条真实 IESS 试验）
- **校验结果**：`node scripts/check-trial-snapshot.mjs .` → `CHECK .../research/west-syndrome: records=35/35 sourceStatuses=3` → `PASS snapshot consistency: 1 snapshot(s)`
