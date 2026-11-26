# 小痉宝 WestPal · 开发需求基线（DEV-REQUIREMENTS）

> **诚实声明**：本需求基线由桌面研究与公开指南推演形成（**0 患者访谈 / 0 临床审核**），具体临床口径须在进入生产推广前经小儿神经内科、脑电图室、小儿眼科、临床营养科（生酮饮食）医生及真实患儿家庭复核。强约束验收项同步冻结于 [DEV-REQUIREMENTS-2026-11-26.md](file:///Users/qinxiaoqiang/Downloads/west-syndrome-workbench/docs/DEV-REQUIREMENTS-2026-11-26.md)，详细临床规格见 [CLINICAL_SPEC.md](file:///Users/qinxiaoqiang/Downloads/west-syndrome-workbench/docs/CLINICAL_SPEC.md)。

## 1. 产品范围与功能需求（FR）

### FR-01 婴儿与家庭档案、六维病因基因与 V-EEG BASED 报告原话
- 支持记录患儿基础信息、痉挛起病月龄与当前月龄（聚焦 **14 天黄金诊疗延迟**）、IESS 病因与遗传学分型原话（结节性硬化症 **`TSC1` / `TSC2`**、早发 DEE 基因 **`CDKL5` / `STXBP1` / `ARX`**、围产期缺氧缺血性脑病 **`HIE`**、代谢性或未知病因）、成串痉挛动作表型（屈曲型/伸展型/混合型/不对称型及睡醒/入睡聚集规律）、视频脑电图（V-EEG）高度失律与 2021 BASED 评分原话、氨己烯酸眼科 ERG/视野与头颅 MRI T2 基底节监测状态，以及 ACTH/激素期减毒活疫苗禁忌核对状态。
- **A/B 双儿科档案与新建档案**：内置两个典型代表婴儿档案：
  - **档案 A（安安 · 7.5 月龄女婴，`4.5 月龄` 起病）**：`TSC2` 结节性硬化症相关 IESS（伴皮肤叶状白斑与脑皮质结节），起病 V-EEG 高度失律 `BASED_EEG_SCORE` = `5 分`、每日痉挛 `6 串/d`；首选氨己烯酸（`VGB_DAILY_DOSE` = `1000 mg/d`，`125 mg/kg/d`）+ 短期泼尼松龙强化后第 14 天达电-临床缓解（`DAILY_SPASM_CLUSTERS` = `0 串/d`，`BASED_EEG_SCORE` = `2 分`），闪光 ERG 与 MRI T2 基底节正常，发育商 `DEV_DQ_SCORE` 由 `62 分` 回升至 `78 分`。
  - **档案 B（辰辰 · 10 月龄男婴，`5.5 月龄` 起病）**：围产期重度 `HIE` 结构性脑损伤合并 `STXBP1` 候选评估背景，起病 `DAILY_SPASM_CLUSTERS` = `9 串/d`、`BASED_EEG_SCORE` = `5 分`；住院 ACTH `2.0 IU/kg/d` 静脉疗程中曾出现一过性高血压（`SYSTOLIC_BP` `116 mmHg`）与轻度低血钾（`SERUM_POTASSIUM` `3.2 mmol/L`），经补钾限钠后恢复正常（当前 `96 mmHg`、`4.0 mmol/L`），现序贯口服泼尼松减停 + 氨己烯酸 `850 mg/d` + 丙戊酸钠（`ASM_TROUGH_LEVEL` `68.0 μg/mL`），痉挛降至 `1 串/d`、`BASED_EEG_SCORE` = `3 分`，正联合营养科启动 3:1 生酮饮食评估。
  - 同时支持「＋ 新建档案」并持久化至 SQLite。
- **脑电、MRI 与基因报告原话区**：独立记录 4–24h 清醒+睡眠 V-EEG、3.0T 头颅 MRI（皮质结节/SEN、HIE 软化灶、氨己烯酸 T2/DWI 基底节信号）、全外显子测序（WES）与眼科闪光 ERG 的医生书面结论原话，强制标明“仅照录医生原话，工作台不做自动诊断或电-临床缓解判定”。

### FR-02 4 组 8 项核心指标（194px 定高 3D 翻转卡）与归一化一图秀
- 必须完整支持以下 4 组 8 项指标的录入、单位标注、194px 定高 3D 翻转卡展示（正面最新值+趋势、背面参考口径与临床警戒说明，`.fc-ref` 行高充裕不裁切）与一图秀叠加对比：
  1. **电-临床缓解核心组**：
     - `DAILY_SPASM_CLUSTERS`：每日痉挛串数（`串/d`，达标目标 `0 串/d`，关注刚醒/欲睡成串发作与第 14 天早期评估窗）。
     - `BASED_EEG_SCORE`：BASED 脑电图评分（`分`，2021 修订版 `0 – 5 分`，`4–5 分` 高度失律，缓解目标 `0–2 分`，**离散型指标 `discrete: true`**）。
  2. **ACTH / 大剂量激素安全防线组**：
     - `SYSTOLIC_BP`：收缩压（ACTH 防线）（`mmHg`，婴儿安静参考 `70 – 100 mmHg`，`> 105–110 mmHg` 警惕激素性高血压与心肌肥厚）。
     - `FASTING_GLUCOSE`：空腹血糖（`mmol/L`，常见参考 `3.9 – 6.1 mmol/L`，ACTH/激素期防 `> 7.0 mmol/L` 高血糖，生酮饮食期防 `< 3.3 mmol/L` 低血糖）。
  3. **电解质与氨己烯酸暴露防线组**：
     - `SERUM_POTASSIUM`：血清钾（`mmol/L`，常见参考 `3.5 – 5.3 mmol/L`，ACTH 排钾防 `< 3.5 mmol/L` 低钾血症与 `≤ 3.0 mmol/L` 心律失常危象）。
     - `VGB_DAILY_DOSE`：氨己烯酸日剂量（`mg/d`，按 `50 → 100–150 mg/kg/d` 滴定，婴儿常见 `500 – 1500 mg/d`，追踪 6–9 个月累积疗程防视野缺损与 MRI T2 高信号）。
  4. **伴随抗癫痫药浓度与神经发育追赶组**：
     - `ASM_TROUGH_LEVEL`：伴随抗癫痫药谷浓度（`μg/mL`，清晨服药前谷浓度参考 `10.0 – 100.0 μg/mL`，关注左乙拉西坦、丙戊酸、托吡酯治疗窗与肝功血氨安全）。
     - `DEV_DQ_SCORE`：发育商 / 里程碑评分（`分`，Gesell/Bayley 正常参考 `85 – 115 分`，追踪高度失律解除后的眼神追视、逗笑、翻身独坐追赶）。
- **多指标一图秀**：含横向指标选择胶囊、顶部系列图例、曲线末点右侧防重叠数值标注、5 档日期刻度与底部治疗泳道图例（叠加 ACTH 静脉疗程、大剂量泼尼松龙阶梯减停、氨己烯酸滴定、生酮饮食与伴随 ASM 区间）；**`BASED_EEG_SCORE` 必须渲染为离散散点（无连线）**；仅作视觉并排对照，严禁输出因果断言。

### FR-03 治疗历程与专科事件落库
- 治疗历程页顶部与底部均提供 `data-action="add-treatment"` 按钮，点击弹出专科 `<dialog>` 并持久化落库至本机 SQLite（`west_syndrome_v011.sqlite`）。
- 分类管理四类 IESS 专属治疗事件：
  - 一线激素冲击与序贯减停：注射用 ACTH（`1.0–2.5 IU/kg/d` IV/IM）、口服大剂量泼尼松龙/泼尼松（`40–60 mg/d` 起始后阶梯递减）（**弹窗内置醒目安全核对：每日测血压、查血钾与空腹血糖；严禁自行骤停激素；激素期及停药后 1–3 个月内严禁接种减毒活疫苗**）。
  - 一线 GABA 能靶向氨己烯酸（Vigabatrin / 喜保宁）：记录 `50 → 100–150 mg/kg/d` 滴定日剂量、眼科闪光 ERG 预约与满 6–9 个月减停评估节点。
  - 二线生酮饮食（Ketogenic Diet）与病因靶向药：3:1 / 4:1 生酮配方饮食（强调启动前必排脂肪酸 β-氧化障碍）、依维莫司（`TSC`）、加那索龙（`CDKL5`）、大剂量维生素 B6 试验。
  - 伴随抗癫痫发作药（ASMs）与外科/神经调控：左乙拉西坦、丙戊酸钠、托吡酯（注意少汗性高热）、氯巴占、唑尼沙胺及致痫灶切除术/VNS 评估。

### FR-04 14 天黄金窗口、ACTH 四防、氨己烯酸 ERG/MRI 与活疫苗禁令专护
- **14 天早期治疗窗口与电-临床双缓解核对卡**：清晰展示从起病到启动一线治疗的目标窗口（`≤ 7–14 天`）及治疗**第 14 天**临床无痉挛 + 睡眠 V-EEG 复查（`BASED_EEG_SCORE`）评估节点。
- **ACTH / 大剂量激素“四防”与隐匿感染急诊交底卡**：提供离线大字可出示的急诊交底卡（「患儿正在接受 ACTH/大剂量泼尼松龙治疗 IESS，发生重症肺炎或败血症时可能完全不发烧，请重点核查呼吸心率、血钾 `<3.5 mmol/L`、收缩压 `>110 mmHg`、血糖及胸片/血象」）。
- **氨己烯酸眼科 ERG / 头颅 MRI T2 基底节监测与活疫苗禁忌台账**：记录基线及每 3–6 个月闪光 ERG / 眼底结果、头颅 MRI T2/DWI 基底节/丘脑信号随访，以及「激素治疗期严禁接种卡介苗/麻腮风/水痘/轮状病毒等减毒活疫苗」核对单。

### FR-05 觉醒期成串痉挛日志、发育里程碑与私密感受隔离
- 痉挛与发育日志记录每日晨起醒后/午睡醒后/入睡前成串痉挛串数、每串下数、对称性、诱因与家庭手机视频编号，同步记录眼神追视、逗笑、抬头、翻身、独坐里程碑。
- **私密感受隔离区**：独立存储父母因婴儿每日成串抽搐、激素满月脸与哭闹、基因突变自责及担心智力落后的私密记录，在“复诊汇总导出”、`exportSummary` API 与 Agent 上下文中默认彻底排除（三出口隐私隔离）。

### FR-06 West 综合征 / IESS 临床试验四段链路
- 严格实现 35 号规范四段链路：
  1. **建档**：仅将家长已确认的疾病诊断（IESS / West Syndrome）、病因基因亚型（`TSC1/TSC2` / `CDKL5` / `STXBP1` / `ARX` / `HIE`）、既往一线暴露史（ACTH / 泼尼松龙 / 氨己烯酸 / 生酮饮食）与婴儿月龄纳入匹配，待确认字段按 `0` 计。
  2. **检索**：支持按关键词、干预方向（ACTH/Cosyntropin、Prednisolone、Vigabatrin、Ketogenic Diet、Ganaxolone、Cannabidiol、VNS/DBS）、招募状态、临床分期离线检索 `research/west-syndrome/` 与 `data/trials.json`（35 条真实快照）。
  3. **匹配**：展示三要素（研究目的 / 给药方式 / 用药方案与关键入排）+ `.tc-score` 符合度 `pct` 与评分方块四档分层；可对照项 `< 2` 时 `pct = null`；**健康人群与预防性疫苗研究硬性排除（`pct: 0, tier: '硬性条件不满足'`）**。
  4. **呈现与收藏**：支持收藏至 `saved_trial`、附带复诊讨论备注，并在列表顶部与卡片显著声明“登记状态未核实，不代表入组资格”。

### FR-07 复诊准备与疾病概要
- 复诊问题清单支持从近期 `DAILY_SPASM_CLUSTERS` 与 `BASED_EEG_SCORE` 变化、ACTH/泼尼松龙阶梯减量节点、血钾/血压波动、氨己烯酸满 6 个月 ERG/MRI 复查、生酮饮食评估及试验收藏一键生成问题草稿，导出小儿神经门诊友好的一页纸摘要。
- 顶栏提供单一 `#btn-primer`（带 `data-primer-open`，无重复 `?`）打开整页「疾病概要」面板（四段：定义、医学资料规范和指南情况、目前治疗全景概要、发展趋势，四段均带 `sources`，采用非肿瘤慢性病登记出口句），唯一源来自 `primer-data.js`。

## 2. 非功能需求（NFR）

- **离线优先**：所有本地档案读写、指标翻转卡、一图秀图表、ACTH/激素急诊交底卡、35 条试验检索均在无网环境下 100% 可用。
- **零 BRBNS 残留与文案红线零容忍**：全仓（`public/ prototypes/ lib/ dsh/ schema/ docs/`）严禁出现任何 BRBNS/蓝色橡皮疱样痣/贫血/铁蛋白/内镜/西罗莫司/消化道出血/静脉畸形/纤维蛋白原/D-二聚体/LIC 等残留词；通过 `scripts/check-wording.mjs` 与 `scripts/check-derivative-leftovers.mjs`。
- **CSS 与前端门禁**：`package.json` `check` 首两项必为 `node scripts/check-frontend-syntax.mjs . && node scripts/check-css-classes.mjs .`（未定义类 ≤ 2）；保留 `UI-COMPAT-BEGIN...END` 对齐层；桌面端隐藏 `.mobile-only`；工具栏防挤压 `min-width: 180px; flex-shrink: 0`。
- **构建与包体规范**：`VERSION` 与 `package.json` 升级至 `"0.1.1"`，`DB_FILE = 'west_syndrome_v011.sqlite'`；`window.WEST_APP` 在 `scripts/migrate-public.mjs` 与 `public/app.js` 严格一致；`public/index.html` 随包发布且含 `<link rel="icon" href="data:,">`；`src/client.js` 直接渲染 `conversation`（无 `h(conversation)`）；`dsh/index.js` 注册 `/west` 与 `/api/west`。
