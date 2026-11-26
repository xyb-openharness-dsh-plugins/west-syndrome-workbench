# 疾病概要 · West 综合征 / 婴儿癫痫痉挛综合征（IESS）

> 本项目实例文件，遵守 `docs/36-DISEASE-PRIMER.md` 规范。**0 患者访谈 / 0 临床审核**。

- 项目 / 品牌：小痉宝 WestPal（`@xyb-community/west-syndrome-workbench`）
- 病种：West 综合征 / 婴儿癫痫痉挛综合征（West Syndrome / Infantile Epileptic Spasms Syndrome, IESS · 罕见病 #86 / 国家目录 #509）
- 最后更新：2026-11-26
- 数据文件：`prototypes/v0.1/primer-data.js`（`window.DISEASE_PRIMER`）
- README 对应段：`## 疾病概要`

## 1 定义（`definition`）

West 综合征（West Syndrome），2022 年国际抗癫痫联盟（ILAE）统一命名为**婴儿癫痫痉挛综合征（Infantile Epileptic Spasms Syndrome, IESS）**，是婴幼儿期最典型的发育性癫痫性脑病（DEE）之一，列入中国《第二批罕见病目录》第 86 号（国家罕见病目录合并总序 #509，Orphanet `ORPHA:3451`）。本病发病高峰为 3–12 月龄（90% 在 1 岁内起病），经典临床表现由成串出现的癫痫性痉挛发作（常在刚睡醒或快入睡时表现为点头、哈腰或双上肢拥抱样屈曲/伸展动作）、发作间期脑电图高度失律（Hypsarrhythmia，可用 2021 修订版 BASED 评分 0–5 分量化）以及精神运动发育停滞或倒退组成。按 ILAE 2022 六维病因框架，约 60%–70% 患儿可查明病因，常见包括结构性-遗传性病因如结节性硬化症（`TSC1` / `TSC2`）、早发遗传性脑病基因（`CDKL5`、`STXBP1`、`ARX`、21-三体等）、围产期获得性脑损伤（如新生儿缺氧缺血性脑病 `HIE`）以及先天性代谢缺陷（如 `ALDH7A1` 吡哆醇依赖性癫痫、`SLC2A1` GLUT1 缺乏症）。

**来源**：
- ILAE Task Force on Nosology and Definitions · *ILAE classification and definition of epilepsy syndromes with onset in neonates and infants: Position statement*（Zuberi SM et al., *Epilepsia*） · 2022（PMID: 35503712） · 未取得原件，据 PubMed 公开摘要 · 页码待核
- 国家卫生健康委等六部门 · 《第二批罕见病目录》（第 86 号：West 综合征 / 婴儿痉挛症） · 2023 年版 · 已取得公开名录 · 第 86 项

## 2 医学资料规范和指南情况（`evidence`）

| 机构 | 文件 | 版本 / 年份 | 原件 | 本台的用途 |
|---|---|---|---|---|
| ILAE（国际抗癫痫联盟） | *ILAE classification and definition of epilepsy syndromes with onset in neonates and infants* | 2022（PMID: 35503712） | 未取得原件 | 对齐 IESS 命名、3–12 月龄发病特征与病因六维分类（结构、遗传、代谢等） |
| AAN / CNS（美国神经病学学会 / 儿童神经病学学会） | *Evidence-based guideline update: Medical treatment of infantile spasms* | 2012（PMID: 22689735） | 未取得原件 | 对齐 ACTH、氨己烯酸（Vigabatrin）一线循证定位与 14 天早期诊疗时间窗概念 |
| UKISS / ICISS 国际协作组 | *Safety and effectiveness of hormonal treatment versus hormonal treatment with vigabatrin for infantile spasms (ICISS)* | 2017（PMID: 27838190） | 未取得原件 | 对齐大剂量口服泼尼松龙/ACTH 单用或联合氨己烯酸路径及第 14 天早期疗效评估窗 |
| BASED 脑电图评分研究组 | *2021 revised Burden of Amplitudes and Epileptiform Discharges (BASED) score* | 2021（PMID: 33784539） | 未取得原件 | 对齐 `BASED_EEG_SCORE`（0–5 分离散评分）记录与电-临床缓解复查维度 |
| TSC 国际共识工作组 | *Updated International Tuberous Sclerosis Complex Diagnostic Criteria and Surveillance and Management Recommendations* | 2021（PMID: 34656498） | 未取得原件 | 对齐 `TSC1/TSC2` 相关 IESS 首选氨己烯酸及眼科 ERG / 头颅 MRI 监测维度 |
| 中国抗癫痫协会（CAAE） | 《婴儿痉挛症诊疗中国专家共识》与《儿童生酮饮食疗法临床应用专家共识》 | 2019–2023 | 未取得原件 | 对齐国内天然 ACTH 静脉/肌注序贯泼尼松减停、高血压/低血钾/高血糖监测、生酮饮食与活疫苗禁忌 |

**来源**：见上表逐行。

## 3 目前治疗全景概要（`landscape`）

按**病因分型与临床严重度/治疗阶段**分组，列举指南与文献记载的手段类别：

### 3.1 一线诱导缓解手段（黄金 14 天窗口启动）
- **促肾上腺皮质激素（ACTH）**：非结节性硬化症（非 TSC）患儿的经典一线激素手段，国内常在住院监护下静脉滴注或肌注 2–4 周后序贯口服泼尼松阶梯减停，期间需严密监测收缩压（`SYSTOLIC_BP`）、血清钾（`SERUM_POTASSIUM`）、空腹血糖（`FASTING_GLUCOSE`）与隐匿性感染。取舍属于医生判断。
- **大剂量口服泼尼松龙 / 泼尼松**：非 TSC 患儿的另一常用一线激素方案（如 UKISS/ICISS `40–60 mg/d` 口服 14 天后阶梯减停），疗程中及停药后 1–3 个月内严禁接种减毒活疫苗。取舍属于医生判断。
- **氨己烯酸（Vigabatrin, VGB）**：GABA 转氨酶不可逆抑制剂，指南列为 **`TSC1/TSC2` 结节性硬化症合并 IESS 的首选一线药物**（`100–150 mg/kg/d`），也可与激素联用（ICISS 双联方案）；用药期需定期监测视网膜电图（ERG）/视野及头颅 MRI T2/DWI 基底节信号，有效者常在满 6–9 个月时评估减停以控制累积暴露。取舍属于医生判断。

### 3.2 一线未缓解（第 14 天评估后）与二线/病因特异性手段
- **生酮饮食疗法（Ketogenic Diet, KD）**：高比例脂肪、低碳水化合物的医学配方营养疗法（如 3:1 或 4:1 生酮配方奶），用于一线激素与氨己烯酸未控制的难治性 IESS，且为 `SLC2A1`（GLUT1 缺乏症）等代谢病因的首选手段；启动前须排除脂肪酸 β-氧化障碍。取舍属于医生判断。
- **伴随抗癫痫发作药物（ASMs）与病因靶向药物**：包括托吡酯、丙戊酸钠、氯巴占、唑尼沙胺、左乙拉西坦，初诊排查 `ALDH7A1` 的大剂量维生素 B6 试验，以及针对 TSC 的 mTOR 抑制剂（依维莫司）和针对 `CDKL5` 缺乏症的加那索龙（Ganaxolone），常结合血药谷浓度（`ASM_TROUGH_LEVEL`）调整。取舍属于医生判断。

### 3.3 局灶结构性病灶外科与神经调控手段
- **致痫灶切除术 / 半球离断术与迷走神经刺激术（VNS）**：对药物难治且头颅 MRI / PET 明确为单侧局灶性皮质发育不良（FCD）、单侧脑软化或主致痫结节的患儿，由多学科癫痫外科评估手术或神经调控。取舍属于医生判断。

> 以上是文献与指南里列出的手段类别，按受累器官与病情轻重排列，不代表任何一项适合你。选哪一个，这一句需要问你的医生。

**来源**：
- AAN / CNS · *Evidence-based guideline update: Medical treatment of infantile spasms* · 2012（PMID: 22689735） · 未取得原件
- ICISS Collaborative Group · *Lancet Neurology* · 2017（PMID: 27838190） · 未取得原件
- TSC International Consensus Group · *Pediatric Neurology* · 2021（PMID: 34656498） · 未取得原件

## 4 发展趋势（`trend`）

- **2017-01（ICISS 国际多中心随机对照试验发表）**：O'Callaghan 等在 *Lancet Neurology*（PMID: 27838190）发表 377 例患儿随机对照结果，记录激素（泼尼松龙或四克肽）联合氨己烯酸在第 14–42 天实现无痉挛的比例为 72%（单用激素组为 57%）。
- **2021-03（2021 修订版 BASED 脑电图评分发表）**：Mytinger 等在 *Epilepsy Research*（PMID: 33784539）发表 2021 修订版 BASED（Burden of Amplitudes and Epileptiform Discharges）0–5 分脑电图分级标准，规范了高度失律与治疗后脑电缓解的客观评估。
- **2022-03（FDA 批准加那索龙 Ganaxolone 用于 CDKL5 缺乏症）**：美国 FDA 于 2022 年 3 月批准神经活性类固醇 GABAA 受体正向变构调节剂加那索龙（Ztalmy）用于 ≥2 岁 `CDKL5` 缺乏症（CDD，常见早发婴儿痉挛基因）相关癫痫发作。
- **2022-05（ILAE 正式确立 IESS 命名与分类标准）**：国际抗癫痫联盟（ILAE）在 *Epilepsia*（PMID: 35503712）发布新生儿与婴儿癫痫综合征分类位置声明，将经典 West 综合征与不完全具备三联征的婴儿痉挛统一命名为婴儿癫痫痉挛综合征（IESS）。
- **2026-11-26（ClinicalTrials.gov API v2 真实快照）**：本工作台收录 35 项真实 IESS / Infantile Spasms 注册临床研究（剔除健康受试者与预防性疫苗），涵盖合成 ACTH（Cosyntropin）、泼尼松龙、氨己烯酸、生酮饮食、加那索龙、大麻二酚（Cannabidiol）及脑深部电刺激/迷走神经刺激（DBS/VNS）研究。

**来源**：
- ClinicalTrials.gov API v2 · `research/west-syndrome/` 实测快照（35 条） · 2026-11-26
- ILAE Position Statement · *Epilepsia* 2022（PMID: 35503712）
- ICISS Trial · *Lancet Neurology* 2017（PMID: 27838190）
