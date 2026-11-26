# 小痉宝 WestPal · 用户研究与假设登记（USER-RESEARCH）

> **重要诚实声明（必读 · 0 患者访谈 / 0 临床审核）**：
> - **患者/家长访谈数**：`0 患者访谈`
> - **临床医生审核数**：`0 临床审核`
> - **当前证据等级**：**纯桌面研究推演（Desk Research & Guideline Synthesis）**。本文档严格区分「公开指南/文献事实」与「待验证用户假设」，绝不把推演包装成真实访谈结论。

## 1. 研究来源清单

| 来源类型 | 具体资料 | 获取状态 | 在本工作台中的用途 |
|---|---|---|---|
| 国际疾病分类与定义 | ILAE Position Statement: *Classification and definition of epilepsy syndromes with onset in neonates and infants*（Zuberi SM et al., *Epilepsia* 2022, PMID: 35503712） | **未取得原件**（据 PubMed 公开文献摘要） | 梳理婴儿癫痫痉挛综合征（IESS，含经典 West 综合征）定义、3–12 月龄发病特征及结构/遗传/代谢六维病因分类 |
| 国际循证治疗指南 | AAN / CNS Guideline Update: *Medical treatment of infantile spasms*（Go CY et al., *Neurology* 2012, PMID: 22689735）& ICISS Trial（O'Callaghan FJK et al., *Lancet Neurol* 2017, PMID: 27838190） | **未取得原件**（据 PubMed 公开文献摘要） | 对齐 ACTH、大剂量口服泼尼松龙、氨己烯酸（Vigabatrin）一线循证路径，以及 **14 天黄金诊疗延迟** 与 **第 14 天早期疗效评估窗** |
| 脑电图分级标准 | *2021 revised Burden of Amplitudes and Epileptiform Discharges (BASED) score*（Mytinger JR et al., *Epilepsy Res* 2021, PMID: 33784539） | **未取得原件**（据 PubMed 公开文献摘要） | 对齐 `BASED_EEG_SCORE`（`0–5 分` 离散量表：`4–5 分` 高度失律，`≤2 分` 或较基线显著下降且无痉挛为电-临床缓解参考） |
| 病因专病共识 | *Updated International Tuberous Sclerosis Complex Diagnostic Criteria and Surveillance and Management Recommendations*（Northrup H et al., *Pediatr Neurol* 2021, PMID: 34656498） | **未取得原件**（据 PubMed 公开文献摘要） | 确立 `TSC1/TSC2` 结节性硬化症相关 IESS 以氨己烯酸为绝对首选一线，以及眼科闪光 ERG 与头颅 MRI T2 随访要求 |
| 中国专家共识 | 中国抗癫痫协会（CAAE）《婴儿痉挛症诊疗中国专家共识》与《儿童生酮饮食疗法临床应用专家共识》 | **未取得原件**（据公开学术摘要） | 对齐国内天然 ACTH 静脉/肌注序贯泼尼松减停、高血压/低血钾/高血糖监测、生酮饮食转化与减毒活疫苗禁忌实践 |
| 临床试验注册库 | ClinicalTrials.gov API v2（2026-11-26 实测快照，去重并剔除健康受试者/预防性疫苗后 35 条，含中国中心 0 条） | **已取得真实快照** | 验证 IESS / Infantile Spasms 在研临床研究规模、干预方向与健康受试者硬性排除规则 |

## 2. 目标用户画像（桌面研究假设，待访谈验证）

### 画像 A｜`TSC1 / TSC2` 结节性硬化症相关 IESS 婴儿父母：黄金窗口启动氨己烯酸与眼脑安全守护（对应档案 A）
- **背景特征**：婴儿在 3–6 月龄因皮肤叶状白斑、心脏横纹肌瘤或突发晨起成串点头拥抱样动作就诊，V-EEG 提示高度失律（`BASED_EEG_SCORE` = `5 分`），基因确认 `TSC1` 或 `TSC2` 致病突变；首选氨己烯酸（Vigabatrin `100–150 mg/kg/d`）后痉挛迅速停止。
- **核心诉求（假设）**：
  - 准确记录氨己烯酸从 `50 mg/kg/d` 到 `100–150 mg/kg/d` 的滴定日剂量（`VGB_DAILY_DOSE`）与累积服药天数，到了第 3、6 个月准时提醒预约小儿眼科闪光视网膜电图（ERG）与头颅 MRI（排查 T2/DWI 基底节可逆高信号）；
  - 在一图秀里直观看到“每日痉挛串数归零 + 离散 BASED 脑电评分从 5 分降到 2 分 → 发育商（`DEV_DQ_SCORE`）从 62 分回升到 78 分”的正向反馈，缓解家庭焦虑；
  - 掌握短期联用泼尼松龙期间的血压、血糖、血钾与禁打减毒活疫苗红线。

### 画像 B｜围产期 `HIE` 结构性脑损伤或早发 DEE 基因（`CDKL5` / `STXBP1` / `ARX`）患儿父母：ACTH 冲击排险与二线生酮饮食衔接（对应档案 B）
- **背景特征**：婴儿有新生儿重度窒息 `HIE` 病史或检出 `STXBP1` / `CDKL5` / `ARX` 变异，5–6 月龄起每日成串痉挛高达 `8–10 串`，住院接受天然 ACTH 静脉滴注 2–4 周后序贯口服泼尼松减停，并联合氨己烯酸、丙戊酸钠/托吡酯，且因残余痉挛准备启动 3:1 经典生酮饮食。
- **核心诉求（假设）**：
  - 在 ACTH 冲击与大剂量泼尼松期，把收缩压（`SYSTOLIC_BP`）、血清钾（`SERUM_POTASSIUM`）和空腹血糖（`FASTING_GLUCOSE`）放在醒目位置对比，一旦血钾 `< 3.5 mmol/L` 或血压 `> 105–110 mmHg` 能及时配合医生补钾、限钠与复查心脏超声；
  - 追踪伴随抗癫痫药谷浓度（`ASM_TROUGH_LEVEL`）与生酮饮食期空腹血糖（防 `< 3.3 mmol/L` 低血糖）；
  - 备好无网秒开的「ACTH/大剂量激素无热隐匿感染与低钾高血压急诊交底卡」。

## 3. 证据与假设边界表（待后续真实访谈逐条核验）

| 编号 | 假设内容 | 依据来源 | 风险与验证计划 |
|---|---|---|---|
| H1 | 许多新手父母在婴儿白天肉眼点头减少后误以为“已经好了”，工作台将 `DAILY_SPASM_CLUSTERS` 与睡眠 V-EEG 离散 `BASED_EEG_SCORE`（0–5 分）并列为核心组，有助于帮助家长理解“睡眠期高度失律不消除仍会损伤发育”的电-临床双缓解标准 | ILAE 2022、Mytinger 2021 BASED 标准与 ICISS 2017 | 访谈 5 组 IESS 患儿父母及小儿神经科/脑电图医生验证表述清晰度 |
| H2 | 4 组 8 项指标（`DAILY_SPASM_CLUSTERS`, `BASED_EEG_SCORE`, `SYSTOLIC_BP`, `FASTING_GLUCOSE`, `SERUM_POTASSIUM`, `VGB_DAILY_DOSE`, `ASM_TROUGH_LEVEL`, `DEV_DQ_SCORE`）能完整覆盖 IESS 疗效、ACTH 安全防线、氨己烯酸暴露、伴随药浓度与发育追赶四大维度 | AAN/CNS 2012、TSC 2021 与中国婴儿痉挛共识推演 | 需小儿神经专家审核是否需在扩展明细中增加血酮（β-羟丁酸 mmol/L）、尿酮与碳酸氢根（HCO₃⁻）独立卡片 |
| H3 | 将 `BASED_EEG_SCORE` 设计为一图秀离散圆点（无连线，整数 0–5 分）符合阶段性视频脑电图检查的医学事实，避免在两次 V-EEG 间隔数周内虚构连续折线 | 16 号一图秀规范与 BASED 量表属性 | 在原型可用性测试中验证家长对连续痉挛串数曲线与离散脑电评分点同图展示的理解度 |
| H4 | 婴儿父母在复诊导出单中强烈希望彻底剔除关于基因遗传自责、夫妻照护争执与担心孩子智力残疾的私密日记 | 儿科罕见脑病家庭隐私推演 | 访谈验证复诊一页纸导出的最小客观字段集与三出口隔离 |

## 4. 下一步真实研究准入条件

在将本工作台用于任何外部患者家庭推广或临床试点前，必须补齐：
1. 至少 5 组 West 综合征 / IESS 患儿家庭的半结构化可用性访谈（覆盖 `TSC1/TSC2` 家庭、围产期 `HIE` 家庭、早发 DEE 基因家庭及生酮饮食家庭）；
2. 至少 1 位小儿神经内科/癫痫中心副主任及以上医师的医学边界、BASED 评分呈现方式、ACTH/氨己烯酸安全阈值与急诊提示文案逐条审核签字。
