# 小痉宝 WestPal · 临床参考数据与试验快照说明（CLINICAL-DATA）

> **诚实声明**：**0 患者访谈 / 0 临床审核**。本工作台所含医学分类参考、2021 修订版 BASED 脑电图评分分级、病因基因谱系（`TSC1/TSC2`、`CDKL5`、`STXBP1`、`ARX`、`HIE`）与临床试验快照仅用于患儿家庭信息整理与复诊准备，**所有临床试验登记状态未核实，不代表入组资格，请以官方登记页及小儿神经科主诊医生评估为准**。完整临床规格同步见 [CLINICAL_SPEC.md](file:///Users/qinxiaoqiang/Downloads/west-syndrome-workbench/docs/CLINICAL_SPEC.md)。

## 1. 临床参考规范清单

| 机构 | 文件名 | 版本 / 年份 | 原件获取状态 | 本台用途与边界 |
|---|---|---|---|---|
| ILAE（国际抗癫痫联盟） | *ILAE classification and definition of epilepsy syndromes with onset in neonates and infants: Position statement*（Zuberi SM et al., *Epilepsia*） | 2022（PMID: 35503712） | **未取得原件**（据 PubMed 公开文献摘要） | 对齐婴儿癫痫痉挛综合征（IESS，含经典 West 综合征）命名、3–12 月龄发病高峰及六维病因分类框架，不引用未核实条文，不做自动诊断 |
| AAN / CNS（美国神经病学学会 / 儿童神经病学学会） | *Evidence-based guideline update: Medical treatment of infantile spasms*（Go CY et al., *Neurology*） | 2012（PMID: 22689735） | **未取得原件**（据 PubMed 公开文献摘要） | 对齐 ACTH 与氨己烯酸（Vigabatrin）一线循证地位及 **14 天黄金早期诊疗延迟（Lead time to treatment）** 概念 |
| ICISS（国际协作婴儿痉挛研究组） | *Safety and effectiveness of hormonal treatment versus hormonal treatment with vigabatrin for infantile spasms (ICISS)*（O'Callaghan FJK et al., *Lancet Neurol*） | 2017（PMID: 27838190） | **未取得原件**（据 PubMed 公开文献摘要） | 对齐大剂量口服泼尼松龙（`40–60 mg/d`）或四克肽/ACTH 单用及联合氨己烯酸路径，以及**第 14 天早期疗效评估窗** |
| BASED 脑电图评分研究组 | *2021 revised Burden of Amplitudes and Epileptiform Discharges (BASED) score*（Mytinger JR et al., *Epilepsy Res*） | 2021 修订版（PMID: 33784539） | **未取得原件**（据 PubMed 公开文献摘要） | 对齐 `BASED_EEG_SCORE`（`0–5 分` 离散量表：`4–5 分` 高度失律，`≤2 分` 或较基线显著下降且无痉挛为电-临床缓解参考），本台仅照录 V-EEG 报告分值 |
| TSC 国际共识工作组 | *Updated International Tuberous Sclerosis Complex Diagnostic Criteria and Surveillance and Management Recommendations*（Northrup H et al., *Pediatr Neurol*） | 2021（PMID: 34656498） | **未取得原件**（据 PubMed 公开文献摘要） | 对齐 `TSC1/TSC2` 结节性硬化症相关 IESS 以氨己烯酸（`100–150 mg/kg/d`）为首选一线及眼科 ERG / 头颅 MRI 随访规范 |
| 中国抗癫痫协会（CAAE） | 《婴儿痉挛症诊疗中国专家共识》与《儿童生酮饮食疗法临床应用专家共识》 | 2019–2023 | **未取得原件**（据公开学术摘要） | 对齐国内天然 ACTH 静脉滴注/肌注序贯口服泼尼松减停、高血压/低血钾/高血糖监测、生酮饮食转化与减毒活疫苗禁忌口径 |
| ClinicalTrials.gov | API v2 真实检索快照（`research/west-syndrome/` 与 `data/trials.json`） | 快照日期 `2026-11-26` | **已取得真实 API 快照** | 支撑本台离线临床试验检索（实测 35 条，含中国中心 0 条）、三要素+`.tc-score` 评分方块对照与收藏 |

## 2. 4 组 8 项核心指标参考口径（仅供记录对照，不作诊断依据）

| 组别 | 指标代码 | 指标名称 | 单位 | 渲染形态 | 参考口径说明（以各医院儿科检验与检查单为准） |
|---|---|---|---|---|---|
| 电-临床缓解核心组 | `DAILY_SPASM_CLUSTERS` | 每日痉挛串数 | `串/d` | 连续折线 | 临床达标目标 `0 串/d`（连续 ≥28 天无痉挛）；常在刚睡醒或欲睡时成串出现，治疗第 14 天若仍 `≥1 串/d` 需及时复诊评估升级方案 |
| 电-临床缓解核心组 | `BASED_EEG_SCORE` | BASED 脑电图评分（2021 版） | `分` | **离散圆点（无连线）** | 离散整数 `0 – 5 分`：`4 – 5 分` 提示高度失律（Hypsarrhythmia），治疗后降至 `0 – 2 分`（或由 `≥4` 降至 `≤3`）且无临床痉挛为电-临床缓解参考；一图秀中严格以离散点绘制 |
| ACTH / 大剂量激素安全防线组 | `SYSTOLIC_BP` | 收缩压（ACTH 防线） | `mmHg` | 连续折线 | 婴儿安静参考 `70 – 100 mmHg`；ACTH/大剂量泼尼松龙期若 `> 105 – 110 mmHg` 需警惕激素性高血压与可逆性心肌肥厚，`≥ 120 mmHg` 需急诊处理 |
| ACTH / 大剂量激素安全防线组 | `FASTING_GLUCOSE` | 空腹血糖 | `mmol/L` | 连续折线 | 常见参考 `3.9 – 6.1 mmol/L`；ACTH/大剂量激素期警惕 `> 7.0 mmol/L` 类固醇高血糖，生酮饮食期警惕 `< 3.3 mmol/L` 低血糖 |
| 电解质与氨己烯酸暴露防线组 | `SERUM_POTASSIUM` | 血清钾 | `mmol/L` | 连续折线 | 常见参考 `3.5 – 5.3 mmol/L`；ACTH 促排钾易致 `< 3.5 mmol/L` 低钾血症，若 `≤ 3.0 mmol/L` 有腹胀肌无力与严重心律失常风险，须紧急补钾 |
| 电解质与氨己烯酸暴露防线组 | `VGB_DAILY_DOSE` | 氨己烯酸日剂量 | `mg/d` | 连续折线 | 按体重 `50 → 100 – 150 mg/kg/d` 滴定（常见婴儿 `500 – 1500 mg/d`）；追踪累积疗程（建议有效者满 6–9 个月评估减停）以防范不可逆周边视野缺损（ERG）与脑 MRI T2 基底节可逆高信号 |
| 伴随抗癫痫药浓度与发育追赶组 | `ASM_TROUGH_LEVEL` | 伴随抗癫痫药谷浓度 | `μg/mL` | 连续折线 | 常见伴随药（左乙拉西坦 `12–46`、丙戊酸 `50–100`、托吡酯 `5–20` 等）清晨服药前谷浓度参考 `10.0 – 100.0 μg/mL`；`< 2 岁` 婴儿用丙戊酸须严防肝毒性与高血氨 |
| 伴随抗癫痫药浓度与发育追赶组 | `DEV_DQ_SCORE` | 发育商 / 里程碑评分 | `分` | 连续折线 | Gesell/Bayley 发育商正常参考 `85 – 115 分`（`< 70 分` 提示发育迟缓）；追踪高度失律解除后眼神追视、逗笑、抬头、独坐等里程碑追赶趋势 |

## 3. 临床试验快照实测统计（2026-11-26）

从 ClinicalTrials.gov API v2（`https://clinicaltrials.gov/api/v2/studies`）实测拉取，于入库阶段 100% 剔除健康受试者研究（`healthyVolunteers === true`）与预防性疫苗研究，并经 `node scripts/check-trial-snapshot.mjs .` 校验通过（`CHECK .../research/west-syndrome: records=35/35 sourceStatuses=3` → `PASS snapshot consistency: 1 snapshot(s)`）：

- **快照日期**：`2026-11-26`（拉取时间 UTC：`2026-11-26T00:00:00.000Z`）
- **去重并过滤后总条数**：**35 条**（JSONL、SQLite 与 `data/trials.json` 均为 35 条，3 条检索式状态均 `ok`）
- **中国/港澳台中心参与**：**0 条**
- **健康受试者/预防性疫苗排除**：快照入库阶段已过滤为 0 条，匹配引擎（`trial-match.js`）同时对健康人群与预防性疫苗研究执行硬性排除（`pct: 0, tier: '硬性条件不满足'`）

### 3.1 三组检索式命中明细

| `source_id` | 检索条件（`query.cond`） | API `totalCount` | 本次拉取 | 去重过滤保留 | 状态 |
|---|---|---:|---:|---:|---|
| `ctgov-is` | `Infantile Spasms` | 49 | 40 | 33 | `ok` |
| `ctgov-west` | `West Syndrome` | 108 | 40 | 0 | `ok` |
| `ctgov-iess` | `Epileptic Spasms / IESS` | 15 | 15 | 2 | `ok` |

### 3.2 快照产物与完整性校验

- `data/trials.json`（35 条真实 IESS 试验，供工作台直接读取）
- `research/west-syndrome/trials.jsonl`
- `research/west-syndrome/trials.sqlite`
- `research/west-syndrome/manifest.json`
- `research/west-syndrome/SUMMARY.md`

## 4. 刷新与过期策略

- 建议每 30–90 天重新拉取 ClinicalTrials.gov API v2 并运行 `node scripts/check-trial-snapshot.mjs .` 刷新快照；
- 超过 90 天未刷新时，界面在「临床试验」与「设置 · 临床参考数据包」中温和提示快照日期已较久，建议点击官方 ClinicalTrials.gov 链接核对最新招募状态。
