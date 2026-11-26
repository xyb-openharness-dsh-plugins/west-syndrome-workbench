# 小痉宝 WestPal · West 综合征/婴儿癫痫痉挛综合征工作台 临床与数据规范（CLINICAL_SPEC v0.1.1）

> **诚实声明与边界原则**：
> - **0 患者访谈 / 0 临床审核**：本文档中所有患儿与家庭旅程、指标参考区间、成串痉挛发作识别、2021 BASED（Burden of Amplitudes and Epileptiform Discharges）脑电图高度失律分级（0–5 分）、病因与基因分型（`TSC1/TSC2`、`CDKL5`、`STXBP1`、`ARX`、`HIE` 等）、ACTH / 大剂量泼尼松龙 / 氨己烯酸（Vigabatrin, VGB） / 生酮饮食（Ketogenic Diet）治疗路径、14 天黄金早期诊疗窗口、氨己烯酸视网膜毒性（ERG/视野）与脑 MRI T2/DWI 基底节可逆性高信号监测、ACTH 高血压/低血钾/高血糖/感染与减毒活疫苗禁忌安全红线及 22 节病种百科，均基于公开临床指南（ILAE 2022 新生儿与婴儿发作性癫痫综合征分类位置声明、AAN/CNS 2012 婴儿痉挛症循证指南、ICISS 2017 国际协作婴儿痉挛研究、中国抗癫痫协会 CAAE《婴儿痉挛症诊疗中国专家共识》）及 ClinicalTrials.gov API v2 真实快照（35 条）整理，**尚未经过真实患儿家长访谈或小儿神经科/癫痫专科医生逐条审核**。
> - **原话照录，绝不替代临床决策**：工作台仅作病历归档、成串痉挛日志、视频脑电图（V-EEG）BASED 评分记录、激素/氨己烯酸安全监测趋势对照及复诊沟通提纲准备，**不自动给出 IESS 或高度失律诊断、不自动做电-临床缓解（Electroclinical Remission）判定、不建议自行启停或增减 ACTH/泼尼松龙/氨己烯酸、不替代小儿神经急诊/PICU 抢救、不宣称临床试验入组资格**。

---

## 1. 疾病背景与权威临床指南参考体系

**West 综合征 / 婴儿癫痫痉挛综合征（West Syndrome / Infantile Epileptic Spasms Syndrome, IESS；国家第二批罕见病目录第 86 号 [罕见病 #86] / 国家罕见病目录合并总序 #509；Orphanet 编码 `ORPHA:3451`，ICD-10 `G40.4`）**是婴幼儿期最常见且最具紧迫性的发育性癫痫性脑病（Developmental and Epileptic Encephalopathy, **DEE**）之一。发病高峰集中在 **3–12 月龄**（90% 在 1 岁以内起病，范围 1–24 月龄），活产儿发病率约为 `2–5 / 10,000`。

1841 年英国医生 William James West 首次在一封致《柳叶刀》（*The Lancet*）的信中描述了自己 4 个月大儿子的成串点头拥抱样发作；传统上将**①癫痫性痉挛发作（Epileptic spasms，常在刚醒或欲睡时成串出现）、②发作间期脑电图高度失律（Hypsarrhythmia）、③精神运动发育停滞或倒退**三者并存称为 **West 综合征三联征**。2022 年国际抗癫痫联盟（ILAE）正式将该综合征统一命名为**婴儿癫痫痉挛综合征（Infantile Epileptic Spasms Syndrome, IESS）**——即使婴儿起病初期脑电图尚未呈现典型高度失律，或发育倒退尚未完全显现，只要存在婴儿期癫痫性痉挛发作结合特征性脑电异常，即应纳入 IESS 紧急诊疗路径，以免延误 **14 天黄金治疗窗口**。

### 1.1 核心临床指南、分级标准与共识清单

| 机构 / 组织 | 指南 / 临床研究名称 | 版本 / 年份 | 核心临床覆盖域 | 官方 / 公开权威 URL |
|---|---|---|---|---|
| **ILAE（国际抗癫痫联盟）** | *ILAE classification and definition of epilepsy syndromes with onset in neonates and infants: Position statement by the ILAE Task Force on Nosology and Definitions*（Zuberi SM et al., *Epilepsia*） | 2022 现行分类（PMID: 35503712） | 正式确立 **IESS（婴儿癫痫痉挛综合征）** 涵盖经典 West 综合征与尚不具备典型三联征的婴儿痉挛；强调病因学六维分类（结构性、遗传性、感染性、代谢性、免疫性、未知）与早期干预预防发育性脑病 | `https://pubmed.ncbi.nlm.nih.gov/35503712/` |
| **AAN / CNS（美国神经病学学会 / 儿童神经病学学会）** | *Evidence-based guideline update: Medical treatment of infantile spasms*（Go CY et al., *Neurology*）& CNS 治疗路径 | 2012 循证更新（PMID: 22689735） | 确立促肾上腺皮质激素（ACTH）与氨己烯酸（Vigabatrin，尤其合并结节性硬化症 TSC 时作为首选一线）的一线循证地位；明确**诊断及启动一线有效治疗的延迟越短（≤7–14 天），远期发育商（DQ）预后越佳** | `https://pubmed.ncbi.nlm.nih.gov/22689735/` |
| **UKISS & ICISS（英国/国际协作婴儿痉挛研究组）** | *Safety and effectiveness of hormonal treatment versus hormonal treatment with vigabatrin for infantile spasms (ICISS): a randomised, multicentre, open-label trial*（O'Callaghan FJK et al., *Lancet Neurol*） | 2017 / 2018 随访（PMID: 27838190 / 30075918） | 大样本随机对照证实激素（大剂量口服泼尼松龙 `40–60 mg/d` 或肌注四克肽/ACTH）单用或联合氨己烯酸在第 14–42 天实现电-临床缓解的疗效，确立**第 14 天早期疗效评估时间窗** | `https://pubmed.ncbi.nlm.nih.gov/27838190/` |
| **BASED 脑电图评分研究组** | *2021 revised Burden of Amplitudes and Epileptiform Discharges (BASED) score*（Mytinger JR et al., *Epilepsy Res* / *Pediatr Neurol*） | 2015 首创 / 2021 修订版（PMID: 33784539） | **BASED 脑电图评分（0–5 分离散量表）**：显著提升不同脑电图医生对高度失律（Hypsarrhythmia）及治疗后脑电缓解（如评分由 `≥4 分` 降至 `≤3 分` 且无临床痉挛）的判读一致性 | `https://pubmed.ncbi.nlm.nih.gov/33784539/` |
| **TSC 国际共识工作组** | *Updated International Tuberous Sclerosis Complex Diagnostic Criteria and Surveillance and Management Recommendations*（Northrup H, Krueger DA et al., *Pediatr Neurol*） | 2021 更新版（PMID: 34656498） | 确立 **`TSC1/TSC2` 结节性硬化症相关 IESS 必须以氨己烯酸（Vigabatrin 100–150 mg/kg/d）为绝对一线首选**；规范心脏横纹肌瘤、脑室管膜下巨细胞星形细胞瘤（SEGA）及 mTOR 抑制剂（依维莫司（Everolimus））跨期管理 | `https://pubmed.ncbi.nlm.nih.gov/34656498/` |
| **中国抗癫痫协会（CAAE） / 中华医学会儿科学分会神经学组** | 《婴儿痉挛症诊疗中国专家共识》及《儿童生酮饮食疗法临床应用专家共识》 | 2019–2023 中国现行规范 | 结合国内天然注射用 ACTH（`1–2.5 IU/kg/d` 静脉滴注或肌注 2–4 周后序贯口服泼尼松减停）、大剂量口服泼尼松/泼尼松龙、氨己烯酸（喜保宁）及一线失败后生酮饮食（KD）、维生素 B6 大剂量试验性排除吡哆醇依赖性癫痫（`ALDH7A1`）的本土实践 | `https://www.orpha.net/en/disease/detail/3451` |

---

## 2. 病因与遗传学分型、患儿档案数据模型（Etiology, Genetics & Profile Schema）

约 60%–70% 的 IESS 患儿可通过高分辨头颅 MRI（含髓鞘化序列）、全外显子组测序（WES）/全基因组测序（WGS）、染色体微阵列（CMA）与血尿串联质谱代谢筛查明确潜在病因。病因不仅决定远期神经发育底色，更**直接决定一线首选药物路径**：

### 2.1 IESS 核心病因与遗传基因谱系（必须在档案与专护中结构化支持）

| 病因分类 | 代表性疾病 / 致病基因 | 典型临床与影像/脑电特征 | 一线治疗与靶向关联要点（仅作文献照录） |
|---|---|---|---|
| **结构性-遗传性（皮质发育与神经皮肤综合征）** | **`TSC1`（9q34，编码 Hamartin）**<br>**`TSC2`（16p13.3，编码 Tuberin）**<br>结节性硬化症（Tuberous Sclerosis Complex, TSC） | 占 IESS 全部病例的 **7%–15%**；皮肤色素脱失斑（叶状白斑，Wood 灯下显著）、心脏横纹肌瘤、脑皮质结节（Cortical tubers）与室管膜下结节（SEN）；痉挛常呈局灶起源不对称性 | **【指南铁律】氨己烯酸（Vigabatrin, VGB `100–150 mg/kg/d`）为绝对首选一线**（有效率高达 75%–95%，远优于单用激素）；二线或合并局灶发作/SEGA 时评估 ACTH/泼尼松龙、mTOR 抑制剂（依维莫司）或致痫结节切除术 |
| **早发遗传性发育性癫痫性脑病（DEE 基因）** | **`CDKL5`（Xp22.13，CDKL5 缺乏症 CDD）** | 常见于女婴，生后 `< 3 个月` 即起病（经典“三阶段癫痫”），极早期伴严重肌张力低下、皮质视觉障碍（CVI）、手部刻板动作；高度失律可较晚出现或不典型 | 传统激素与氨己烯酸短期反应后易复发；常需尽早评估**生酮饮食（Ketogenic Diet）**、加那索龙（Ganaxolone，FDA 批准用于 CDKL5 相关发作）或多药联合 |
| **突触囊泡释放与脑发育关键基因** | **`STXBP1`（9q34.11，编码 Munc18-1）** | 新生儿或婴儿早期起病（大田原综合征 Ohtahara syndrome 向 IESS 移行），常伴全面发育迟缓、共济失调、震颤及头颅 MRI 胼胝体薄/髓鞘化延迟 | 对 ACTH/泼尼松龙及左乙拉西坦、氨己烯酸、生酮饮食反应存在个体差异，需严密追踪发育商（`DEV_DQ_SCORE`）与吞咽肌张力康复 |
| **中间神经元迁移与转录因子基因** | **`ARX`（Xp21.3，X 连锁无脑回/婴儿痉挛）** | 男性重症多见，与 GABA 能中间神经元发育及迁移障碍直接相关；部分伴胼胝体发育不全、肌张力障碍或外生殖器异常 | 属于经典的“中间神经元病（Interneuronopathy）”，常呈药物难治性，需早期联合激素、氨己烯酸与生酮饮食并加强遗传咨询 |
| **其他重要遗传与染色体病因** | **`SCN2A`、`SCN8A`、`KCNQ2`、`ALG13`、`FOXG1`、`MECP2`、`UBE3A`、21-三体（Down 综合征）** | 21-三体合并 IESS 患儿通常在 4–10 月龄起病，脑电呈对称性高度失律 | 21-三体相关 IESS 对 **ACTH 或大剂量泼尼松龙反应良好**；而钠/钾通道基因需医生结合功能获得（GoF）或功能丧失（LoF）谨慎选择伴随抗癫痫发作药（ASM） |
| **获得性围产期结构性脑损伤** | **`HIE`（新生儿缺氧缺血性脑病）**<br>早产儿脑室周围白质软化（PVL）、围产期脑卒中、先天性 TORCH（CMV）感染后脑软化 | 有明确窒息复苏、亚低温治疗或新生儿惊厥史；头颅 MRI 可见基底节/丘脑损伤、多囊脑软化或脑萎缩；常在生后 **4–8 个月** 转化为成串痉挛 | 一线首选 **ACTH 或大剂量口服泼尼松龙**（或 ICISS 激素+氨己烯酸联合方案）；若为单侧局灶性皮质发育不良（FCD）或脑穿通畸形且药物失败，需尽早转诊儿童癫痫外科评估手术根治可能 |
| **先天性代谢障碍（必排可治病因）** | **`ALDH7A1` / `PNPO`（吡哆醇/磷酸吡哆醛依赖性癫痫）**、苯丙酮尿症（PKU）、生物素酶缺乏症、GLUT1 缺乏症（`SLC2A1`） | 常规抗癫痫药无效，可伴代谢性酸中毒、特殊尿味或低血糖/脑脊液低糖 | 初诊不明原因婴儿痉挛常由专科医生先行**大剂量维生素 B6（吡哆醇）试验**排除吡哆醇依赖；GLUT1 缺乏症首选**生酮饮食** |

### 2.2 核心患儿档案字段结构（`subjects` + `iess_clinical_profile`）

| 字段分类 | 字段键名 (`key`) | 中文名称 | 枚举 / 数据格式示例 | 临床意义与规范说明 |
|---|---|---|---|---|
| **起病与当前月龄** | `onset_age_months` / `current_age_months` | 首次痉挛起病月龄 / 当前月龄 | 如 `起病 4.5 月龄 / 当前 7.5 月龄` | 聚焦 **14 天黄金诊疗延迟（Lead time to treatment）**：从家长首次发现点头/拥抱样成串动作到启动一线有效治疗（ACTH/泼尼松龙/VGB）的天数越短（目标 `≤ 7–14 天`），远期智力发育越佳 |
| **病因与基因分型（医生原话）** | `etiology_genetics` | IESS 六维病因与致病基因原话 | `结构性-遗传性：TSC2 致病性杂合变异 (结节性硬化症)` / `获得性结构性：重度围产期 HIE 后脑损伤` / `遗传性 DEE：CDKL5 / STXBP1 / ARX 变异` / `病因未知 (MRI 与 WES 阴性)` | 直接决定一线路径（TSC 首选氨己烯酸；非 TSC 首选 ACTH/大剂量泼尼松龙或联合方案），**仅照录基因报告与病历原话，工作台不自动解读 VUS 意义未明变异** |
| **痉挛发作表型** | `spasm_semiology` | 痉挛发作动作类型与觉醒规律 | `屈曲型 (点头哈腰抱球样)` / `伸展型` / `混合型` / `不对称/局灶伴眼偏转` + `睡醒后/入睡前成串发作` | 帮助家长与肠绞痛、胃食管反流（Sandifer 综合征）、良性睡眠肌阵挛及惊跳反射相鉴别，指导拍摄标准家庭发作视频 |
| **V-EEG 脑电图与 BASED 分级原话** | `veeg_based_note` | 视频脑电图高度失律与 BASED 评分原话 | 如 `起病基线 V-EEG 典型高度失律 (BASED 5分) → ACTH+VGB 治疗第14天复查 BASED 2分 (电-临床缓解)` | 必须清醒+睡眠全程视频脑电图（V-EEG）方能确认**电-临床缓解（Electroclinical remission：连续 28 天无痉挛发作且睡眠期脑电图高度失律完全消失，BASED 降至 ≤2–3 分）** |
| **头颅 MRI 与氨己烯酸基底节监测** | `mri_vigabatrin_status` | 头颅 MRI 结构与 VGB 相关 T2/DWI 监测原话 | `多发皮质结节与室管膜下结节 (TSC)；VGB 治疗 3 个月 MRI 丘脑/基底节 T2 未见异常高信号` / `双侧基底节与枕顶叶 HIE 软化灶` | 服用氨己烯酸（Vigabatrin）婴儿中约 20%–30% 可在头颅 MRI T2/FLAIR/DWI 出现**丘脑、苍白球、齿状核或脑干可逆性对称性高信号（VABAM）**，多无症状且减停后消退，但若伴锥体外系运动障碍需紧急复诊 |
| **眼底 / ERG 视网膜监测状态** | `erg_visual_status` | 氨己烯酸眼科视野/视网膜电图（ERG）状态 | `VGB 基线眼底与闪光 ERG 正常，计划每 3–6 个月复查，累计疗程拟控制在 6–9 个月内` / `未使用氨己烯酸` | 氨己烯酸存在**不可逆双侧同心圆性外周视野缺损（视网膜锥/杆细胞毒性）**风险，与累积剂量和疗程（尤其 `> 6–12 个月`）正相关 |
| **ACTH / 激素安全与活疫苗状态** | `acth_vaccine_status` | ACTH/激素期四防线与减毒活疫苗禁忌状态 | `ACTH/泼尼松龙期每日监测血压、空腹血糖、血钾与感染；激素治疗期及停药后 3 个月内严禁接种卡介苗/麻腮风/轮状病毒等减毒活疫苗` | 强提醒儿保门诊与家长：**ACTH 及大剂量激素强烈抑制细胞免疫，接种减毒活疫苗可致播散性疫苗株感染，且极易发生不发热的隐匿性重症肺炎/败血症** |

### 2.3 预置 A / B 双演示儿科档案（Demo Profiles）

1. **档案 A（安安 · 7.5 月龄女婴 · 4.5 月龄起病 · `TSC2` 结节性硬化症相关 IESS · 氨己烯酸一线达标 + 短期泼尼松龙强化后电-临床缓解期）**：
   - **患儿背景**：生后皮肤见 4 处叶状色素脱失斑（Wood 灯阳性），胎儿期心脏超声提示小型心肌横纹肌瘤（生后自行退缩）；`4.5 月龄` 起在晨起刚醒时出现成串点头、双上肢向前拥抱样屈曲痉挛（每日 `6 串`，每串 15–25 下，发作后哭闹），原本已会翻身和逗笑突然停滞。
   - **黄金窗口确诊与治疗**：起病第 4 天即于小儿神经专科完成 4 小时清醒+睡眠视频脑电图（V-EEG），报告**不对称性高度失律（`BASED_EEG_SCORE` = `5 分`）**，头颅 MRI 见双侧额顶叶多发皮质结节（Cortical tubers）与室管膜下小结节（无室管膜间孔巨细胞星形细胞瘤 SEGA 梗阻），家系全外显子组测序确认 **`TSC2` 基因新生致病性移码变异**。
   - **当前随访状态**：遵 TSC 国际指南首选启动**氨己烯酸（Vigabatrin / 喜保宁）**，3 天内由 `50 mg/kg/d` 滴定至 **`125 mg/kg/d`（当前体重 8.0 kg，日剂量 `VGB_DAILY_DOSE` = `1000 mg/d`）**，第 2 周短期联合口服泼尼松龙强化（现已阶梯减停完毕）。治疗第 14 天实现**每日痉挛串数 `DAILY_SPASM_CLUSTERS` = `0 串/d`**，复查 V-EEG 高度失律消失（**`BASED_EEG_SCORE` 降至 `2 分`**）；随访血压 `SYSTOLIC_BP` `88 mmHg`、空腹血糖 `FASTING_GLUCOSE` `4.6 mmol/L`、血清钾 `SERUM_POTASSIUM` `4.3 mmol/L`、伴随左乙拉西坦谷浓度 `ASM_TROUGH_LEVEL` `18.5 μg/mL`；3 个月复查闪光视网膜电图（ERG）与头颅 MRI T2 基底节均无异常，Gesell 发育商（`DEV_DQ_SCORE`）由起病低谷 `62 分` 稳步回升至 `78 分`。
2. **档案 B（辰辰 · 10 月龄男婴 · 5.5 月龄起病 · 围产期重度 `HIE` 结构性脑损伤合并 `STXBP1` 候选背景评估 · ACTH 静脉疗程转口服泼尼松阶梯减停 + 生酮饮食准备期）**：
   - **患儿背景**：出生时重度窒息史（Apgar 1 分钟 2 分，新生儿期行亚低温治疗，头颅 MRI 示双侧基底节丘脑及顶枕叶缺氧缺血性脑损伤 `HIE` 软化灶；外院基因 panel 检出 `STXBP1` 待家系验证条目原话）；`5.5 月龄` 起出现睡醒后成串点头拥抱样痉挛（高峰期每日 `9 串`），V-EEG 示典型高度失律（**`BASED_EEG_SCORE` = `5 分`**），发育商 `DEV_DQ_SCORE` `48 分`（不能独坐、追视减弱）。
   - **当前治疗与高危监测重点**：住院接受**注射用促肾上腺皮质激素（ACTH `2.0 IU/kg/d` 静脉滴注 14 天，后减量维持至 28 天）**，序贯转换口服醋酸泼尼松（当前 `15 mg/d` 阶梯减量中）并联合氨己烯酸（`VGB_DAILY_DOSE` = `850 mg/d`）与丙戊酸钠（谷浓度 `ASM_TROUGH_LEVEL` = `68.0 μg/mL`）。ACTH 冲击第 10 天曾出现**一过性高血压（`SYSTOLIC_BP` 升至 `116 mmHg`）与轻度低钾血症（`SERUM_POTASSIUM` 降至 `3.2 mmol/L`）**、空腹血糖 `FASTING_GLUCOSE` `6.1 mmol/L`，经儿科医生予口服氯化钾缓释液补钾、低盐喂养及血压监护后平稳回落（当前 `SYSTOLIC_BP` `96 mmHg`、`SERUM_POTASSIUM` `4.0 mmol/L`、`FASTING_GLUCOSE` `4.9 mmol/L`）；痉挛发作由 `9 串/d` 降至 **`1 串/d`**，复查 V-EEG **`BASED_EEG_SCORE` = `3 分`**，正在儿科神经与临床营养科联合门诊评估启动 **3:1 经典生酮饮食（Ketogenic Diet）** 以争取彻底清除残余痉挛。

---

## 3. 4 组 × 8 项核心指标体系（Normal Ranges, Safety Thresholds & Discrete BASED Rule）

工作台严格围绕 IESS 的四大临床生命线（**电-临床缓解核心疗效轴**、**ACTH/大剂量激素代谢与心血管安全防线轴**、**氨己烯酸累积暴露与伴随抗癫痫药浓度轴**、**神经发育里程碑追赶轴**）配置 **4 组 8 项核心指标**，完整支撑 194px 定高 3D 翻转指标卡与 5 刻度归一化「一图秀」（其中 **`BASED_EEG_SCORE` 为离散量表评分指标 `discrete: true`，在一图秀中严格渲染为离散圆点无连线**）：

| 组别 | 指标代码 (`key`) | 指标名称 | 标准单位 | 临床目标 / 正常参考区间（以各院儿科标准为准） | 关键临床关注与安全警戒线 | 临床意义与复诊解读口径（仅作信息整理，不作自动诊断） |
|---|---|---|---|---|---|---|
| **第一组：电-临床缓解核心组（痉挛与高度失律轴）** | `DAILY_SPASM_CLUSTERS` | **每日痉挛串数（Daily Spasm Clusters）** | `串/d` | **达标目标：`0 串/d`**<br>（连续 ≥28 天 `0 串/d` 为临床无发作核心指标） | - **起病/复发活动期：`≥ 1 串/d`**（常每日 `3–15 串`，每串数下至数十下，多集中在**刚睡醒或快入睡**时）<br>- **14 天早期疗效评估窗**：一线激素/氨己烯酸治疗满 **14 天**若仍 `≥ 1 串/d`，指南要求立即复诊升级或转换方案 | 家属每日居家观察与视频打卡的核心量化指标。注意：**单看肉眼无点头并不等于彻底缓解**，部分婴儿经治疗后转为极其隐蔽的“微痉挛（眼球上翻、呼吸停顿）”或睡眠期持续高度失律，必须结合 V-EEG 复查确认。 |
| **第一组：电-临床缓解核心组（痉挛与高度失律轴）** | `BASED_EEG_SCORE` | **BASED 脑电图评分（2021 BASED Score · 离散型）** | `分` | **脑电缓解目标：`0 – 2 分`**<br>（或由基线 `≥4 分` 降至 `≤3 分` 且无痉挛） | - **`4 – 5 分`**：明确存在**高度失律（Hypsarrhythmia）**或极高波幅（`>200–300 μV`）多灶性棘慢波背景（`5 分` 为典型重度高度失律）<br>- **`3 分`**：中度异常放电，若仍残存痉挛需警惕复发<br>- **【图表渲染硬规范】**：属于阶段性 V-EEG 报告离散分级（**`discrete: true` 离散指标，范围 0–5 整数**），在一图秀中**仅渲染离散圆点，严禁连成折线**！ | 2021 修订版 BASED（Burden of Amplitudes and Epileptiform Discharges）评分是国际公认量化高度失律严重度与治疗后“电-临床双缓解”的金标准。持续高度失律哪怕没有明显肉眼抽搐，也会日夜破坏婴儿突触发育。 |
| **第二组：ACTH / 大剂量激素安全防线组** | `SYSTOLIC_BP` | **收缩压（ACTH 防线 · Systolic BP）** | `mmHg` | 婴儿安静状态常见参考：<br>`70 – 100 mmHg` | - **`> 105 – 110 mmHg`（高于同月龄 P95）**：**ACTH / 大剂量泼尼松龙相关性婴儿高血压预警**，需加密测量并请医生评估是否限钠、利尿或降压<br>- **`≥ 120 mmHg`**：重度高血压红旗，需急诊防范高血压脑病、心力衰竭与心肌肥厚！ | ACTH 与大剂量糖皮质激素具有显著水钠潴留效应，约 15%–30% 患儿在治疗第 1–3 周出现血压升高甚至**可逆性室间隔/心肌肥厚**。测量时须使用**婴儿专用尺寸袖带**在安静或睡眠状态下复测。 |
| **第二组：ACTH / 大剂量激素安全防线组** | `FASTING_GLUCOSE` | **空腹血糖（Fasting Blood Glucose）** | `mmol/L` | 婴儿常见正常参考：<br>`3.9 – 6.1 mmol/L` | - **`> 7.0 mmol/L`（或随机血糖 `> 11.1 mmol/L`、尿糖阳性）**：**类固醇性高血糖预警**（ACTH/大剂量泼尼松龙促进糖异生与胰岛素抵抗）<br>- **`< 3.3 mmol/L`**（尤其在生酮饮食启动期或激素过快减停期）：**低血糖红旗**（伴出冷汗、嗜睡、面色苍白，需立即按医嘱纠正） | 兼顾**ACTH/大剂量激素期类固醇高血糖监测**与**二线生酮饮食（Ketogenic Diet）治疗期防低血糖安全监测**（生酮期常要求血糖维持在 `3.5–4.5 mmol/L` 且血酮 `2.0–4.0 mmol/L`）。 |
| **第三组：电解质与氨己烯酸暴露防线组** | `SERUM_POTASSIUM` | **血清钾（Serum Potassium, K⁺）** | `mmol/L` | 婴儿常见正常参考：<br>`3.5 – 5.3 mmol/L` | - **`< 3.5 mmol/L`**：**ACTH 盐皮质激素样促排钾导致的低钾血症预警**（需遵医嘱及时口服补钾，如 10% 氯化钾溶液）<br>- **`≤ 3.0 mmol/L`**：**重度低钾危象红旗**（可致腹胀肠麻痹、四肢肌无力、T 波低平/U 波及致命性室性心律失常，须立即急诊静脉/口服补钾并做心电监护！） | ACTH 刺激肾上腺皮质大量分泌皮质醇及醛固酮样物质，极易引发“保钠排钾”。在 ACTH 静脉滴注/肌注期间，每周 1–2 次复查电解质并常规预防性核对血钾是保障心脏安全的硬门禁。 |
| **第三组：电解质与氨己烯酸暴露防线组** | `VGB_DAILY_DOSE` | **氨己烯酸日剂量（Vigabatrin Daily Dose）** | `mg/d` | 有效维持区间参考：<br>按体重 `100 – 150 mg/kg/d` 折算（一般婴儿 `500 – 1500 mg/d`，未用药记 `0 mg/d`） | - **滴定规则**：通常起始 `50 mg/kg/d` 分 2 次口服，3–7 天内递增至 `100–150 mg/kg/d`<br>- **【视网膜与 MRI T2 累积毒性门禁】**：单日超量（`>150 mg/kg/d`）或持续用药 **`> 6–9 个月`** 会显著增加**不可逆周边视野缺损（视网膜毒性）**及**脑 MRI T2/DWI 丘脑/基底节异常高信号（VABAM）**风险！ | 氨己烯酸（喜保宁）通过不可逆抑制 GABA 转氨酶（GABA-T）升高脑内 GABA 浓度，是 `TSC1/TSC2` 结节性硬化相关 IESS 的特效首选。指南强调：若足量治疗 **2–4 周无效须及时减停**；若有效，通常在满 **6–9 个月** 时与医生评估逐步减停以最小化视网膜累积暴露。 |
| **第四组：伴随抗癫痫药浓度与神经发育追赶组** | `ASM_TROUGH_LEVEL` | **伴随抗癫痫药谷浓度（ASM Trough Level）** | `μg/mL` | 常见伴随药参考窗（以所服具体药物检验单为准）：<br>`10.0 – 100.0 μg/mL`<br>（如左乙拉西坦 `12–46`、丙戊酸 `50–100`、托吡酯 `5–20`） | - **低于有效窗下限**：提示漏服、婴儿高代谢清除率或剂量不足<br>- **高于中毒阈值（如丙戊酸 `>100–120 μg/mL`）**：警惕嗜睡、呕吐、血氨升高、血小板减少及**高危肝毒性**（`< 2 岁` 婴儿尤其未排除 `POLG` 线粒体病前使用丙戊酸须极度谨慎，严密监测肝功与血氨！） | 许多 IESS 患儿合并局灶性发作、肌阵挛或向 Lennox-Gastaut 综合征（LGS）转化倾向，需联合左乙拉西坦（LEV）、丙戊酸（VPA）、托吡酯（TPM）、氯巴占（CLB）或唑尼沙胺（ZNS）。清晨服药前空腹采血测**谷浓度**是精准调药的客观依据。 |
| **第四组：伴随抗癫痫药浓度与神经发育追赶组** | `DEV_DQ_SCORE` | **发育商 / 里程碑评分（Developmental Quotient, DQ）** | `分` | 正常发育参考：<br>`85 – 115 分`<br>（Gesell / Bayley 发育量表，`<70 分` 提示发育迟缓） | - **起病急性倒退红旗**：原本已获得的**眼神追视、社交微笑、抬头、翻身或独坐能力突然丧失**，伴眼神呆滞、嗜睡或极度哭闹烦躁<br>- **缓解期追赶信号**：当痉挛归零且 `BASED_EEG_SCORE` 降至 `≤2 分` 后，患儿眼神重新灵动、恢复逗笑与大运动里程碑，`DEV_DQ_SCORE` 企稳回升 | IESS 治疗的终极目标不仅是“止住点头”，更是**挽救认知与运动发育（终止癫痫性脑病损伤）**。在一图秀中将 `DEV_DQ_SCORE` 与 `DAILY_SPASM_CLUSTERS`、`BASED_EEG_SCORE` 同图对照，直观展现“消除高度失律→发育里程碑恢复追赶”的临床价值。 |

---

## 4. 治疗路径与专科安全红线（Treatment Pathways & Critical Safety Rules）

### 4.1 四大最高优先级临床安全铁律（CRITICAL SAFETY RULES）

> **【红线一：14 天黄金诊疗窗口与第 14 天早期疗效评估铁律】**
> - **诊断与启动零延误**：婴儿一旦出现成串点头、哈腰、双臂抱球样屈曲或伸展动作（尤其在刚睡醒或欲睡时成串发生，伴哭闹或眼神逗笑退化），**切勿误当成“缺钙、惊跳、肠绞痛或攒肚”等待观察**！必须在数日内完成包含睡眠期的视频脑电图（V-EEG）。从痉挛起病到启动一线有效治疗（ACTH / 大剂量泼尼松龙 / 氨己烯酸）的时间控制在 **7–14 天以内**，是决定远期智力发育商（`DEV_DQ_SCORE`）的最关键可干预因素。
> - **第 14 天硬核评估窗**：启动一线激素（ACTH 或大剂量泼尼松龙）或氨己烯酸治疗满 **14 天** 时，必须评估是否达到早期临床无痉挛并复查睡眠 V-EEG（`BASED_EEG_SCORE`）。若第 14 天仍有成串痉挛或脑电高度失律未缓解，必须立即由小儿神经科医生调整/升级方案（如激素未联合 VGB 者加用 VGB、口服激素无效者转换 ACTH，或启动生酮饮食），绝不无效拖延数月！
>
> **【红线二：氨己烯酸（Vigabatrin, VGB）视网膜视野毒性（ERG）与脑 MRI T2/DWI 基底节监测铁律】**
> - **视网膜不可逆周边视野缺损防线**：氨己烯酸可引起双侧同心圆性外周视野缺损（婴儿无法主诉“视野变窄”，常表现为撞到侧面物体或需转头视物），风险随累积剂量及用药超过 **6–12 个月** 显著上升。用药基线及每 3–6 个月须进行小儿眼科眼底与**视网膜电图（ERG，如 30Hz 闪烁光反应）**评估；若足量使用 2–4 周对痉挛无效，应及时遵医嘱减停；若有效，通常在持续无发作满 **6–9 个月** 时由医生评估缓慢阶梯减停。
> - **脑 MRI T2/DWI 对称性高信号（VABAM）防线**：约 20%–30% 服用氨己烯酸的婴儿在头颅 MRI 的 T2/FLAIR 及弥散加权成像（DWI）上会出现**双侧丘脑、苍白球、齿状核或脑干被盖部对称性高信号**（髓鞘内水肿），绝大多数无临床症状且在减停 VGB 后完全可逆消退；但若患儿出现**新发肌张力障碍、震颤、舞蹈样动作、极度嗜睡或心动过缓**，须立即就医复查 MRI 并由医生下调或停用氨己烯酸！
>
> **【红线三：ACTH / 大剂量泼尼松龙“四防”生命监测与严禁接种减毒活疫苗铁律】**
> - **四防监测（防高血压与心肌肥厚、防低血钾、防高血糖、防隐匿性重症感染）**：ACTH（及大剂量泼尼松龙）治疗期间，家长与医护必须高频追踪 **`SYSTOLIC_BP`（收缩压，警惕 `>105–110 mmHg` 及心率增快/心脏杂音）**、**`SERUM_POTASSIUM`（血清钾，警惕 `<3.5 mmol/L` 低钾麻痹与心律失常）**、**`FASTING_GLUCOSE`（空腹血糖与尿糖）** 及大便潜血/胃黏膜保护。
> - **隐匿性感染红旗**：大剂量激素会强烈压制发热反应——**患儿发生重症细菌性肺炎、败血症、尿路感染或肺孢子菌肺炎（PJP）时可能完全不发烧**，仅表现为呼吸增快、吃奶量骤减、反应差、哭声弱或体温不升，一旦出现须立即急诊查血常规、CRP、PCT 与胸片！
> - **减毒活疫苗绝对禁忌**：在 ACTH 或大剂量糖皮质激素治疗期间，以及**停用大剂量免疫抑制剂量激素后至少 1–3 个月内（以儿科神经与免疫接种门诊评估为准），严禁接种卡介苗（BCG）、麻腮风（MMR）、水痘、口服轮状病毒、乙脑减毒活疫苗、脊灰减毒活疫苗（OPV）等一切减毒活疫苗**！
> - **严禁自行骤停激素与氨己烯酸**：ACTH 或大剂量泼尼松龙疗程结束后必须按医嘱在 2–4 周内阶梯递减停药，**私自断药可引发致命性肾上腺皮质危象（休克、低血糖、低血钠）与暴发性痉挛状态反跳**！
>
> **【红线四：基因导向精准选药与生酮饮食/外科转诊边界】**
> - **结节性硬化症（`TSC1/TSC2`）首选氨己烯酸**；在未排除 **`POLG` 线粒体脑病** 或尿素循环障碍的 `< 2 岁` 婴儿中慎用丙戊酸（防急性肝衰竭）；在 **`SCN1A`** Loss-of-Function 背景下禁用钠通道阻滞剂（卡马西平、奥卡西平、拉莫三嗪、苯妥英钠，会显著诱发或加重痉挛与肌阵挛）。
> - 当两药一线标准方案（激素 + 氨己烯酸）均未能在 4–6 周内控制痉挛时，应立即评估**生酮饮食（Ketogenic Diet）**，并对头颅 MRI 提示单侧局灶性皮质发育不良（FCD）、Sturge-Weber 综合征、单侧脑软化或致痫性皮质结节的患儿启动**小儿癫痫外科术前评估**。

### 4.2 核心治疗路径与随访安全监测表

| 治疗路径类别 | 药物 / 方案名称 | 适用人群与指南地位（ILAE 2022 / AAN-CNS 2012 / ICISS 2017 / 中国共识） | 常见临床方案参考（仅照录医嘱，不作处方推荐） | 核心不良反应与安全监测要点 |
|---|---|---|---|---|
| **一线激素路径 A：促肾上腺皮质激素（ACTH）** | **天然注射用 ACTH（国内常用）**<br>或合成四克肽（Tetracosactide / Cosyntropin） | **非 TSC 病因 IESS 的经典一线金标准**（AAN/CNS A/B 级推荐；国内多在住院监护下实施） | 国内常用天然 ACTH `1.0 – 2.5 IU/kg/d`（常从低中剂量 `1–1.5 IU/kg/d` 或 `20–25 IU/d` 起始）静脉滴注（维持 ≥6h）或肌注，疗程 2–4 周；随后**序贯转换为口服泼尼松/泼尼松龙**在 2–4 周内阶梯减停 | - **高血压（`SYSTOLIC_BP`）与可逆性肥厚型心肌病**（用药前及第 2–4 周查心脏超声，每日测血压）<br>- **低钾血症（`SERUM_POTASSIUM` `<3.5 mmol/L`）与水钠潴留**（定期查电解质，常规口服补钾/补钙与维 D）<br>- **高血糖（`FASTING_GLUCOSE`）**、胃肠道出血、极度烦躁哭闹与睡眠颠倒、脑室短暂轻度增宽（假性脑萎缩，停药后可逆）<br>- **隐匿性重症感染与禁打减毒活疫苗** |
| **一线激素路径 B：大剂量口服泼尼松龙 / 泼尼松** | **醋酸泼尼松龙（Prednisolone）**<br>或醋酸泼尼松（Prednisone） | **非 TSC 病因 IESS 的一线等效便捷方案**（UKISS / ICISS 标准方案，适合门诊启动或无法住院静滴 ACTH 的患儿） | UKISS/ICISS 常用大剂量：`40 mg/d`（分 3–4 次口服，或 `4–8 mg/kg/d`）；若第 7–14 天仍有痉挛可由医生上调至 `60 mg/d`；满 14 天达标后每 5 天阶梯递减（`40→30→20→10→5 mg/d`）在 15–20 天内减停 | - 与 ACTH 类似的库欣外貌（满月脸）、烦躁易激惹、食欲亢进、血压升高、血糖波动、低钾及感染风险<br>- 需同步服用胃黏膜保护剂、钙剂与维生素 D<br>- **严禁家长因孩子哭闹或满月脸自行提前停药** |
| **一线 GABA 能靶向路径：氨己烯酸（Vigabatrin, VGB）** | **氨己烯酸散 / 片（Vigabatrin / 喜保宁 Sabril）** | - **`TSC1/TSC2` 结节性硬化症相关 IESS 绝对一线首选**<br>- 非 TSC 患儿的一线单药备选，或与激素联用（**ICISS 激素 + 氨己烯酸双联一线方案**，可缩短达无痉挛时间） | 起始 `50 mg/kg/d` 分早晚 2 次温水冲服，3–7 天内滴定至目标剂量 **`100 – 150 mg/kg/d`**（记录于 `VGB_DAILY_DOSE`） | - **双侧同心圆性视野缺损 / 视网膜毒性**（定期眼科眼底 + 闪光 ERG 监测；有效者常在 **6–9 个月** 评估减停，2–4 周无效及早停用）<br>- **头颅 MRI T2/DWI 基底节/丘脑/脑干可逆性高信号（VABAM）**（关注有新发震颤、肌张力障碍或嗜睡）<br>- 初期嗜睡、肌张力减低或睡眠变化 |
| **二线及基因特异性路径：生酮饮食（Ketogenic Diet, KD）** | **经典生酮饮食（3:1 或 4:1 脂肪:非脂肪比例）** | - **一线激素与氨己烯酸失败（难治性 IESS）的首选非药物/代谢一线转化方案**<br>- **`SLC2A1`（GLUT1 缺乏症）、`PDHA1`（丙酮酸脱氢酶缺乏）绝对首选**；对 `CDKL5`、`STXBP1`、`TSC` 难治性痉挛疗效显著 | 营养师与小儿神经科指导下配制生酮配方奶（如 3:1 液态生酮奶），无需禁食平稳过渡，维持血 β-羟丁酸在 **`2.0 – 4.0 mmol/L`** 且血糖 **`≥ 3.5 mmol/L`** | - **启动前必做血尿串联质谱代谢筛查**（**严禁用于脂肪酸 β-氧化障碍、肉碱缺乏或卟啉病患儿**，否则会诱发致命性代谢危象！）<br>- 启动期严密监测**空腹血糖（防低血糖 `<3.3 mmol/L`）**、血酮、代谢性酸中毒（补充枸橼酸钾钠防肾结石）、血脂、生长曲线与微量元素 |
| **伴随抗癫痫发作药（ASMs）与病因靶向药** | **托吡酯（TPM）、丙戊酸钠（VPA）、唑尼沙胺（ZNS）、氯巴占（CLB）、左乙拉西坦（LEV）、维生素 B6**<br>**依维莫司（Everolimus）/ 加那索龙（Ganaxolone）** | - 二三线辅助控制残余痉挛或合并的局灶性发作/肌阵挛<br>- **大剂量维生素 B6**：初诊短期试验性排除 `ALDH7A1` 吡哆醇依赖性癫痫<br>- **依维莫司（mTORi）**：TSC 难治性癫痫/SEGA；**加那索龙**：`CDKL5` 缺乏症 | 按婴儿公斤体重滴定，定期清晨服药前空腹采血复查 **`ASM_TROUGH_LEVEL`（伴随药血药谷浓度）** | - **托吡酯 / 唑尼沙胺**：注意**少汗症/无汗性高热**（夏季防暑多饮水）、代谢性酸中毒与肾结石<br>- **丙戊酸钠**：`< 2 岁` 婴儿严密查肝功、血氨、血小板与纤维蛋白原（排除 `POLG` 线粒体病）<br>- **氯巴占**：注意呼吸道分泌物增多与嗜睡（尤其吞咽功能弱的 `STXBP1`/`HIE` 婴儿防呛咳误吸） |
| **致痫灶切除与神经调控外科路径** | **局灶皮质切除术 / 半球离断术 / 迷走神经刺激术（VNS）** | 药物（激素 + VGB）难治且头颅 MRI / PET-CT 明确显示**单侧局灶性结构病灶**（如 FCD、单侧脑软化、Sturge-Weber、TSC 主致痫结节） | 多模态术前评估（高密度 V-EEG + 3.0T 癫痫序列 MRI + FDG-PET 与 MRI 融合定位） | 尽管表现为双侧对称点头痉挛与全脑高度失律，**约 15%–25% 难治性 IESS 实质由单一局灶皮质病灶驱动**；精准切除致痫灶后不仅可实现无发作，更能立即阻断高度失律对健侧大脑半球的发育破坏 |

---

## 5. 22 节病种百科大纲（22-Section Disease Primer Outline）

工作台除顶栏「`?` 疾病概要」四段标准整页面板（`definition` → `evidence` → `landscape` → `trend`，严格遵守 36 号规范与 L13 非肿瘤慢性病出口句）外，在专护知识库与 `docs/DISEASE-PRIMER.md` 中完整构建 **22 节 West 综合征 / 婴儿癫痫痉挛综合征（IESS）临床百科大纲**，并附真实可核验的官方指南与患者组织 URL：

### 第一部分：识破婴儿成串痉挛与黄金 14 天窗口（第 1–5 节）
1. **第 1 节 · 什么是 West 综合征 / 婴儿癫痫痉挛综合征（IESS）？**：从 1841 年 West 医生写给《柳叶刀》的家书，到 2022 年 ILAE 国际最新命名（国家罕见病目录第 86 号 / 合并总序 #509 · `ORPHA:3451`）。
2. **第 2 节 · 经典 West 三联征与 ILAE 2022 诊断新理念**：成串癫痫性痉挛（Epileptic spasms）+ 脑电图高度失律（Hypsarrhythmia）+ 精神运动发育停滞或倒退；为什么现在不等“三联征齐备”就要立刻按 IESS 紧急干预？
3. **第 3 节 · 家长第一眼识别指南：如何区分“成串点头抱球痉挛”与正常惊跳、肠绞痛、胃食管反流？**：抓住**“刚睡醒或快入睡时成串发生（每串数下至数十下，间隔 5–10 秒一下）、伴眼神凝视或发作后哭闹”**的核心特征，以及如何用手机拍摄高质量就诊视频。
4. **第 4 节 · 为什么说“前 14 天是挽救大脑发育的黄金时间窗”？**：解读 AAN/CNS 与 ICISS 临床证据——从首次痉挛到启动有效一线治疗的延迟（Lead time to treatment）每缩短一周，对远期发育商（`DEV_DQ_SCORE`）意味着什么？
5. **第 5 节 · 初诊必做的“三大基石检查”**：4–24 小时清醒+睡眠视频脑电图（V-EEG）、3.0T 婴儿髓鞘化序列头颅 MRI（伴 Wood 灯皮肤叶状白斑排查），以及全外显子组基因测序（WES）与血尿串联质谱代谢筛查。

### 第二部分：读懂脑电图 BASED 评分与病因基因密码（第 6–10 节）
6. **第 6 节 · 什么是“高度失律（Hypsarrhythmia）”？大脑里的“持续电风暴”**：为什么说即使孩子白天点头次数减少，只要睡眠期脑电图仍处于高度失律，大脑皮层的突触连接依然在持续受损？
7. **第 7 节 · 读懂 2021 修订版 BASED 脑电图评分（0–5 分离散量表）**：详解 `BASED_EEG_SCORE` 0–5 分的分级含义——为什么 `4–5 分` 代表高度失律活动期，而治疗后降至 `≤2 分`（或由 `≥4` 降至 `≤3`）且连续 28 天无临床痉挛才算真正的**“电-临床双缓解（Electroclinical Remission）”**？
8. **第 8 节 · 结构性与神经皮肤病因：`TSC1 / TSC2`（结节性硬化症）与围产期 `HIE` 脑损伤**：为什么 `TSC1/TSC2` 宝宝皮肤会有叶状白斑、心脏会有横纹肌瘤，且一线治疗必须首选氨己烯酸（Vigabatrin）？围产期缺氧缺血性脑病（`HIE`）宝宝在 4–8 月龄该如何提前预警痉挛转化？
9. **第 9 节 · 早发遗传性发育性癫痫性脑病基因解码：`CDKL5`、`STXBP1`、`ARX` 与 21-三体**：不同致病基因背后的突触/中间神经元机制、临床表型特征、精准选药避坑（如钠通道基因的药物取舍）及家系遗传咨询要点。
10. **第 10 节 · 绝不能漏掉的“可治性代谢病因”**：为什么初诊常需做大剂量维生素 B6（吡哆醇）试验排查 `ALDH7A1 / PNPO` 吡哆醇依赖性癫痫？`SLC2A1`（GLUT1 葡萄糖转运体缺乏症）、生物素酶缺乏与苯丙酮尿症的特效靶向疗法。

### 第三部分：三大一线标准武器与第 14 天评估节点（第 11–15 节）
11. **第 11 节 · 一线武器一：促肾上腺皮质激素（ACTH）住院冲击与序贯减停全流程**：国内天然 ACTH 静脉滴注/肌注的剂量阶梯、疗程（2–4 周）以及如何平稳衔接成口服泼尼松逐步减停。
12. **第 12 节 · 一线武器二：大剂量口服泼尼松龙 / 泼尼松（UKISS / ICISS 方案）**：`40–60 mg/d` 口服高剂量方案与 ACTH 的疗效对比、居家分次喂药技巧、严禁自行断药的肾上腺危象防线。
13. **第 13 节 · 一线武器三：氨己烯酸（Vigabatrin / 喜保宁）与 ICISS 双联方案**：GABA 转氨酶抑制机制、`50 → 100–150 mg/kg/d` 快速滴定规范、`TSC1/TSC2` 特效缓解率，以及激素+氨己烯酸双联方案的适用场景。
14. **第 14 节 · 关键节点：治疗第 14 天（Day 14）早期疗效评估怎么做？**：如果第 14 天痉挛完全停止且睡眠 V-EEG 高度失律消失，下一步如何巩固？如果第 14 天仍有残余痉挛或 BASED 仍 `≥4 分`，如何毫不犹豫启动二线转换？
15. **第 15 节 · 二线王牌与外科希望：生酮饮食（Ketogenic Diet）、伴随抗癫痫药与致痫灶切除术**：3:1/4:1 液态生酮配方奶喂养与血酮/血糖监测；托吡酯、丙戊酸、氯巴占、唑尼沙胺及加那索龙（`CDKL5`）、依维莫司（`TSC`）的定位；哪些宝宝可以通过局灶皮质切除术彻底告别痉挛？

### 第四部分：激素与氨己烯酸生命安全防线（第 16–19 节）
16. **第 16 节 · ACTH / 大剂量激素期“四防”居家与病房护理手册**：①防高血压与可逆性心肌肥厚（婴儿专用袖带测 `SYSTOLIC_BP`）；②防低钾血症（`SERUM_POTASSIUM` `<3.5 mmol/L` 补钾与心电安全）；③防类固醇高血糖（`FASTING_GLUCOSE`）；④防胃肠黏膜损伤与骨质脱钙（补钙+维 D）。
17. **第 17 节 · 氨己烯酸（VGB）两大专属监测：视网膜电图（ERG）/视野与头颅 MRI T2 基底节信号**：如何看懂眼科 30Hz 闪光 ERG 报告？为什么脑 MRI 报告写“双侧丘脑/苍白球/脑干 T2 及 DWI 对称高信号”时不必恐慌，但出现新发震颤或嗜睡时必须立刻找医生减停？为什么推荐将总疗程控制在 **6–9 个月** 以内？
18. **第 18 节 · 激素免疫抑制期的“无热隐匿感染”识别与疫苗接种红绿灯**：为什么打 ACTH 或吃大剂量泼尼松的宝宝得了重症肺炎可能完全不发烧？**激素期及停药后 1–3 个月内严禁接种卡介苗、麻腮风、水痘、轮状病毒等减毒活疫苗**的硬核清单。
19. **第 19 节 · 发育商（`DEV_DQ_SCORE`）追踪与早期神经康复干预**：当脑电高度失律解除后，如何科学开展小儿物理治疗（PT 大运动：抬头、翻身、独坐）、作业治疗（OT 精细抓握）、皮质视觉障碍（CVI）视觉刺激与吞咽喂养训练？

### 第五部分：长期随访日历、家庭急救与官方权威名录（第 20–22 节）
20. **第 20 节 · IESS 首年分阶段随访与复查日历**：诱导期（第 1–14 天：每日记 `DAILY_SPASM_CLUSTERS`、测血压、每周查电解质血钾与血糖，第 14 天复查睡眠 V-EEG `BASED_EEG_SCORE`）、激素减停与 VGB 维持期（第 1–6 个月：每 1–3 个月复查 V-EEG、第 3/6 个月查 ERG 与 MRI T2、监测 `ASM_TROUGH_LEVEL`）及 1–2 岁发育里程碑评估（防范向 Lennox-Gastaut 综合征转化）。
21. **第 21 节 · 家庭急诊直通红旗卡（Offline Emergency Card）**：一页纸汇总必须立即前往儿科急诊的 6 类危险信号（痉挛串数突然暴增或单次惊厥持续 >5 分钟、ACTH 期呼吸急促/面色苍白/精神极差提示隐匿败血症或肺炎、收缩压 `≥115–120 mmHg` 伴心率过快、血钾 `≤3.0 mmol/L` 或四肢软瘫腹胀、呕吐咖啡样物/黑便、氨己烯酸期新发锥体外系震颤或极度嗜睡）。
22. **第 22 节 · 国内外官方临床指南、注册登记库与患者公益组织权威名录（Real Official URLs）**：
    - **ILAE 2022 Classification and Definition of Epilepsy Syndromes in Neonates and Infants (IESS Position Statement — PubMed)**: `https://pubmed.ncbi.nlm.nih.gov/35503712/`
    - **AAN / CNS 2012 Evidence-Based Guideline Update: Medical Treatment of Infantile Spasms (PubMed)**: `https://pubmed.ncbi.nlm.nih.gov/22689735/`
    - **ICISS 2017 International Collaborative Infantile Spasms Study — Hormonal Treatment + Vigabatrin (Lancet Neurol / PubMed)**: `https://pubmed.ncbi.nlm.nih.gov/27838190/`
    - **2021 Revised BASED (Burden of Amplitudes and Epileptiform Discharges) EEG Score — Mytinger et al. (PubMed)**: `https://pubmed.ncbi.nlm.nih.gov/33784539/`
    - **2021 Updated International Tuberous Sclerosis Complex (TSC1/TSC2) Diagnostic & Management Recommendations (PubMed)**: `https://pubmed.ncbi.nlm.nih.gov/34656498/`
    - **Orphanet — West Syndrome / Infantile Epileptic Spasms Syndrome (ORPHA:3451)**: `https://www.orpha.net/en/disease/detail/3451`
    - **InfantEpilepsy / Infantile Spasms Action Network (ISAN · STOP Infantile Spasms 国际婴儿痉挛早期识别行动联盟)**: `https://www.infantilespasms.org/`
    - **Child Neurology Foundation — Infantile Spasms (IESS) Family Education Hub**: `https://www.childneurologyfoundation.org/disorder/infantile-spasms/`
    - **TSC Alliance — Infantile Spasms in Tuberous Sclerosis Complex**: `https://www.tscalliance.org/`
    - **ClinicalTrials.gov — Infantile Spasms & West Syndrome Official Registry**: `https://clinicaltrials.gov/search?cond=Infantile%20Spasms`

---

## 6. ClinicalTrials.gov API v2 真实临床试验快照统计（2026-11-26）

本工作台通过 ClinicalTrials.gov API v2（`https://clinicaltrials.gov/api/v2/studies`）拉取真实 West 综合征 / 婴儿癫痫痉挛综合征（IESS / Infantile Spasms）临床试验，并在入库阶段 100% 过滤剔除健康受试者研究（`healthyVolunteers === true`）与预防性疫苗研究，同步生成 `data/trials.json` 与 `research/west-syndrome/` 四件套（`trials.jsonl`、`trials.sqlite`、`manifest.json`、`SUMMARY.md`）：

- **快照日期**：`2026-11-26`（UTC: `2026-11-26T00:00:00.000Z`）
- **去重且剔除健康受试者/预防性疫苗后真实试验总数**：**35 条**（健康受试者残留 **0 条**，预防性疫苗残留 **0 条**）
- **含中国/港澳台研究中心试验**：**0 条**
- **3 组检索式命中明细（`source_statuses`）**：
  1. `ctgov-is` (`Infantile Spasms`): API `totalCount = 49`，拉取 40 条，去重过滤保留 33 条，状态 `ok`
  2. `ctgov-west` (`West Syndrome`): API `totalCount = 108`，拉取 40 条，去重合并后新增 0 条，状态 `ok`
  3. `ctgov-iess` (`Epileptic Spasms / IESS`): API `totalCount = 15`，拉取 15 条，去重过滤新增 2 条，状态 `ok`
- **快照一致性校验**：`node scripts/check-trial-snapshot.mjs .` → `CHECK .../research/west-syndrome: records=35/35 sourceStatuses=3` → `PASS snapshot consistency: 1 snapshot(s)`。

---

## 7. 给 `@west-builder` 的 v0.1.1 深度重构与红线交接清单

1. **版本与 SQLite 数据库文件升级（彻底切断 v0.1.0 BRBNS 污染旧库）**：
   - 将 `VERSION` 与 `package.json` 的 `"version"` 升级为 **`"0.1.1"`**；
   - 在 `lib/identity.js` 中设置 `PLUGIN_ID = 'west-main'`、`API_PREFIX = 'west'`、`HOME_DIR = '.dsh-west'`、**`DB_FILE = 'west_syndrome_v011.sqlite'`**、`UI_ENTRY = '/west/index.html'`；
   - 在 `scripts/migrate-public.mjs` 与 `public/app.js` 两处**必须 100% 一致使用 `window.WEST_APP`**；
   - `dsh/index.js` 注册 `/west` 与 `/api/west`，包名 `@xyb-community/west-syndrome-workbench`，`cordis.patch.yml` 使用 `dshHomePath('west')`。
2. **零 BRBNS 残留红线（全仓扫描 0 命中）**：
   - 重写 `schema/0001_initial.sql`、`schema/schema.sql`、`schema/freeze-contract.md`、`lib/db.mjs`、`prototypes/v0.1/demo-data.js`、`prototypes/v0.1/app.js`、`prototypes/v0.1/primer-data.js`、`prototypes/v0.1/trial-match.js`、`prototypes/v0.1/index.html`；
   - 建立真正属于 IESS / West 综合征的数据表（`west_genetics_etiology`、`eeg_mri_assessments`、`treatment_courses`、`spasm_cluster_logs`、`acth_steroid_safety_logs`、`vigabatrin_vision_logs`、`dev_milestone_logs` 等），确保 `readBootstrap(db)` 返回完整的 `METRIC_DEFS`、`METRIC_GROUPS` 和 `profiles`（子表记录齐全）；
   - 执行 `grep -rnE "贫血|铁蛋白|内镜|西罗莫司|消化道|静脉畸形|纤维蛋白原|D-二聚体|LIC|BRBNS" public/ prototypes/ lib/ dsh/ schema/` **必须返回 0 命中**！
3. **4 组 8 项核心指标键名与离散 `BASED_EEG_SCORE` 铁律**：
   - 第一组（电-临床缓解核心组）：`DAILY_SPASM_CLUSTERS`（每日痉挛串数，`串/d`）、`BASED_EEG_SCORE`（BASED 脑电图评分，`分`，**`discrete: true` 范围 0–5，在一图秀中严格渲染为离散圆点无连线！**）
   - 第二组（ACTH / 大剂量激素安全防线组）：`SYSTOLIC_BP`（收缩压（ACTH 防线），`mmHg`）、`FASTING_GLUCOSE`（空腹血糖，`mmol/L`）
   - 第三组（电解质与氨己烯酸暴露防线组）：`SERUM_POTASSIUM`（血清钾，`mmol/L`）、`VGB_DAILY_DOSE`（氨己烯酸日剂量，`mg/d`）
   - 第四组（伴随抗癫痫药浓度与神经发育追赶组）：`ASM_TROUGH_LEVEL`（伴随抗癫痫药谷浓度，`μg/mL`）、`DEV_DQ_SCORE`（发育商/里程碑评分，`分`）
4. **工程门禁与视觉肉眼验收**：
   - `package.json` `check` 首两项必为 `node scripts/check-frontend-syntax.mjs . && node scripts/check-css-classes.mjs .`（未定义 CSS 类 ≤ 2）；
   - `src/client.js` 直接渲染 React `conversation`（严禁 `h(conversation)`）；
   - 治疗历程顶/底双 `data-action="add-treatment"` 按钮 + 专科 `<dialog>` 持久化写入 SQLite；
   - 临床试验匹配 `trial-match.js` 对健康受试者/预防性疫苗研究执行硬性排除（`pct: 0, tier: '硬性条件不满足'`）并配回归测试；
   - 跑通 `npm run build`、`npm run check`、`npm run audit`（0 fail）、`probe:page-view`、`probe:primer`，截取 10 张实渲截图并用 `read_file` 亲自肉眼验收无任何 BRBNS 残留、布局整齐。
