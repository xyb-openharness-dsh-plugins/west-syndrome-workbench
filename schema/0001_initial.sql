/* West 综合征 / 婴儿癫痫痉挛综合征（IESS · 小痉宝 WestPal · 罕见病 #86 / 国家目录 #509）规范化数据模型（schema.sql / 0001_initial）
 *
 * 家族四条契约：
 *   1. 看法恒不为结论（viewpoints 只是家长/照护者视角记录，无 is_conclusion 列）；
 *   2. 显式 null ≠ 0：未知日期、缺失测量值一律 NULL，不用空串或 0 冒充；
 *   3. 更正只新增版本，不覆盖（事实表带 ver 与 superseded_by，历史行保留）；
 *   4. 事实四层不合并（原始文件 / 导入候选 / 核对事实 / 指标观测分表存放）。
 *
 * IESS / West 综合征数据层红线（0 判读列）：
 *   A. 全库不设任何判读类、分期推算类、危险度类或入选资格类列名；
 *   B. 病因与致病基因（TSC1/TSC2、CDKL5、STXBP1、ARX、HIE 等）、V-EEG BASED 评分（0–5 分离散量表）与头颅 MRI 报告仅原话照录，工作台绝不推算；
 *   C. 每日痉挛串数、BASED 脑电图评分、收缩压、空腹血糖、血清钾、氨己烯酸日剂量、伴随抗癫痫药谷浓度与发育商仅存客观数值与自带参考区间，不作自动判定；
 *   D. 临床试验匹配仅存核对项数（matched_count / checked_count / unknown_count），pct 读时计算；
 *   E. 私密记录三出口隔离：所有含隐私敏感风险的表均设 is_private（feelings_logs 缺省为 1），
 *      读模型看板摘要 / 复诊导出 / AI 上下文三出口共用同一 filterPublicRecords() 强制排除 is_private=1。
 */

PRAGMA foreign_keys = ON;

/* ---------- 一、档案与页面目录（4） ---------- */

CREATE TABLE IF NOT EXISTS subjects (
  profile_key   TEXT PRIMARY KEY,
  name          TEXT NOT NULL,
  age_years     INTEGER,
  age_group     TEXT,            -- infant / toddler / pediatric
  meta          TEXT,            -- 侧栏第二行（如 7.5 月龄 · TSC2 结节性硬化相关 IESS · 氨己烯酸达标随访）
  headline      TEXT,            -- 看板顶部客观事实摘要
  anchor_date   TEXT,            -- 首次痉挛起病或一线启动锚点（YYYY-MM-DD，无则 NULL）
  anchor_label  TEXT,            -- 如「14天黄金窗 · 氨己烯酸一线启动」「ACTH 静脉冲击启动起点」
  action_plan   TEXT,            -- 主治医生行动计划【原话照录】，界面不生成；无则 NULL
  dash_keys     TEXT,            -- JSON 数组：看板快捷卡键序
  created_on    TEXT,
  is_demo       INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS section_titles (
  profile_key TEXT NOT NULL REFERENCES subjects(profile_key),
  key         TEXT NOT NULL,
  title       TEXT NOT NULL,
  ord         INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (profile_key, key)
);

CREATE TABLE IF NOT EXISTS metric_defs (
  key           TEXT PRIMARY KEY,
  title         TEXT NOT NULL,
  category      TEXT NOT NULL,   -- spasm_eeg / steroid_safety / electrolyte_vgb / asm_dev
  unit          TEXT NOT NULL,
  decimals      INTEGER NOT NULL DEFAULT 1,
  chart_mode    TEXT NOT NULL DEFAULT 'curve', -- curve（数值平滑曲线） / discrete_node（BASED 0–5 离散节点不连线）
  change_mode   TEXT NOT NULL DEFAULT 'pct',   -- pct（相对百分比） / abs（绝对差值）
  color         TEXT NOT NULL,
  ctcae_term    TEXT,            -- 关联不良事件术语（如 高血压 / 低钾血症 / 高血糖），无则 NULL
  note          TEXT,
  ord           INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS metric_group_titles (
  profile_key TEXT NOT NULL REFERENCES subjects(profile_key),
  category    TEXT NOT NULL,
  title       TEXT NOT NULL,
  ord         INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (profile_key, category)
);

/* ---------- 二、核心化验与监测指标（1） ---------- */

/* 痉挛串数、BASED 脑电评分、血压、血糖、血钾、VGB 日剂量、ASM 谷浓度与发育商时序 */
CREATE TABLE IF NOT EXISTS lab_results (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  metric_key    TEXT NOT NULL REFERENCES metric_defs(key),
  measured_on   TEXT,            -- YYYY-MM-DD，未知则 NULL
  care_phase    TEXT,            -- 基线评估期 / 14天一线窗口期 / ACTH冲击期 / 激素阶梯减停期 / 氨己烯酸维持期 / 生酮饮食期
  value         REAL,            -- 数值型测量值
  value_text    TEXT,            -- 补充文本，与 value 可并存或二选一
  unit          TEXT,
  ref_low       REAL,            -- 本张检验/评估单自带参考下限
  ref_high      REAL,            -- 本张检验/评估单自带参考上限
  method        TEXT,            -- 家庭视频计数 / 清醒+睡眠V-EEG(2021 BASED) / 婴儿袖带血压 / 静脉空腹血糖 / 电解质 / 医嘱剂量 / LC-MS/MS / Gesell发育量表
  org           TEXT,            -- 儿科神经中心/检验科或「家长自录」
  report_id     TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  note          TEXT,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

/* ---------- 三、West 综合征 / IESS 专属临床实体（7） ---------- */

/* 1. IESS 病因学分类、致病基因（TSC1/TSC2/CDKL5/STXBP1/ARX/HIE）与起病窗口原话照录 */
CREATE TABLE IF NOT EXISTS west_genetics_etiology (
  id                          INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key                 TEXT NOT NULL REFERENCES subjects(profile_key),
  specimen_date               TEXT,            -- 基因/代谢/病因评估报告日期
  etiology_category           TEXT NOT NULL,   -- structural_genetic_tsc / genetic_dee / acquired_hie / metabolic / unknown
  gene_variant_text           TEXT,            -- 如 TSC2 c.2714G>A (p.Arg905Gln) 新生杂合变异 / STXBP1 待验证 / 围产期 HIE
  sequencing_method_text      TEXT,            -- 如 家系全外显子组测序(Trio-WES) + CMA + 血尿串联质谱
  onset_age_months            REAL,            -- 首次痉挛起病月龄
  lead_time_days              INTEGER,         -- 起病至启动一线治疗天数（关注 ≤14 天黄金窗口）
  spasm_semiology_text        TEXT,            -- 痉挛动作表型原话（屈曲点头抱球样 / 伸展型 / 混合型 / 不对称局灶）
  neurocutaneous_json         TEXT,            -- JSON 对象：皮肤叶状白斑、心脏横纹肌瘤、头颅结节等原话
  metabolic_b6_json           TEXT,            -- JSON 对象：大剂量维生素 B6 试验与血尿代谢筛查原话
  vaccine_guard_json          TEXT,            -- JSON 对象：激素期及停药后减毒活疫苗禁忌提醒状态
  genetics_org                TEXT,
  report_ref                  TEXT,
  is_private                  INTEGER NOT NULL DEFAULT 0,
  ver                         INTEGER NOT NULL DEFAULT 1,
  superseded_by               INTEGER,
  created_on                  TEXT
);

/* 2. 视频脑电图（V-EEG / 2021 BASED）与头颅 MRI（含氨己烯酸 T2/DWI 基底节监测）评估记录 */
CREATE TABLE IF NOT EXISTS eeg_mri_assessments (
  id                      INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key             TEXT NOT NULL REFERENCES subjects(profile_key),
  assessed_on             TEXT NOT NULL,
  modality                TEXT NOT NULL,   -- veeg_sleep / veeg_routine / brain_mri_3t / mri_vgb_t2 / cardiac_echo
  based_score             INTEGER,         -- 2021 BASED 脑电图评分（0–5 离散整数，非 V-EEG 为 NULL）
  hypsarrhythmia_flag     INTEGER DEFAULT 0, -- 报告是否提及高度失律（0 否 / 1 是）
  sleep_recorded_flag     INTEGER DEFAULT 1, -- V-EEG 是否包含完整睡眠期（0 否 / 1 是）
  mri_vabam_flag          INTEGER DEFAULT 0, -- MRI 是否提及 VGB 相关 T2/DWI 基底节对称高信号（0 否 / 1 是）
  report_note_verbatim    TEXT,            -- V-EEG 或 MRI 报告结论原话照录（不自动判定）
  scan_org                TEXT,
  note                    TEXT,
  is_private              INTEGER NOT NULL DEFAULT 0,
  ver                     INTEGER NOT NULL DEFAULT 1,
  superseded_by           INTEGER,
  created_on              TEXT
);

/* 3. ACTH、大剂量泼尼松龙、氨己烯酸、生酮饮食、伴随 ASM 与癫痫外科治疗历程 */
CREATE TABLE IF NOT EXISTS treatment_courses (
  id               INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key      TEXT NOT NULL REFERENCES subjects(profile_key),
  course_kind      TEXT NOT NULL,     -- acth / prednisolone / vigabatrin / ketogenic_diet / asm_adjunct / epilepsy_surgery / vitamin_b6 / other
  title            TEXT NOT NULL,     -- 简短标签（用于一图秀泳道，如 氨己烯酸一线 / ACTH静脉冲击 / 泼尼松龙阶梯减停 / 3:1生酮饮食）
  regimen_text     TEXT,              -- 完整医嘱方案原话
  start_date       TEXT NOT NULL,
  end_date         TEXT,              -- NULL 表示进行中
  session_count    INTEGER,           -- 注射/冲击天数或复查次数
  cycle_count      INTEGER,           -- 随访周数或疗程月数
  cumulative_note  TEXT,              -- 14天评估结果 / VGB 累计月数 / 激素减停阶梯说明等备注
  status_text      TEXT,              -- 已完成 / 进行中 / 计划中 / 阶梯减停中
  org              TEXT,
  note             TEXT,
  is_private       INTEGER NOT NULL DEFAULT 0,
  ver              INTEGER NOT NULL DEFAULT 1,
  superseded_by    INTEGER,
  created_on       TEXT
);

/* 4. 觉醒期成串痉挛发作与家庭视频打卡日志 */
CREATE TABLE IF NOT EXISTS spasm_cluster_logs (
  id                  INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key         TEXT NOT NULL REFERENCES subjects(profile_key),
  logged_on           TEXT NOT NULL,
  cluster_count       INTEGER,         -- 当日成串痉挛总串数（串/d）
  spasms_per_cluster  INTEGER,         -- 单串平均/最大点头抱球下数
  wake_timing_note    TEXT,            -- 发作时段（刚睡醒 / 欲睡前 / 喂奶后）
  semiology_note      TEXT,            -- 动作表现（点头拥抱屈曲 / 伸展 / 眼上翻 / 发作后哭闹）
  video_file_ref      TEXT,            -- 本地家庭视频文件名参考（如 2026-10-12-morning.mp4）
  emergency_flag      INTEGER DEFAULT 0, -- 是否出现持续惊厥 >5 分钟或急诊就医（0 否 / 1 是）
  note                TEXT,
  is_private          INTEGER NOT NULL DEFAULT 0,
  ver                 INTEGER NOT NULL DEFAULT 1,
  superseded_by       INTEGER
);

/* 5. ACTH / 大剂量泼尼松龙四防安全（血压、血钾、血糖、隐匿感染与活疫苗禁令）日志 */
CREATE TABLE IF NOT EXISTS acth_steroid_safety_logs (
  id                    INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key           TEXT NOT NULL REFERENCES subjects(profile_key),
  logged_on             TEXT NOT NULL,
  bp_systolic_mmhg      REAL,            -- 安静收缩压（mmHg，警惕 >105–110）
  bp_diastolic_mmhg     REAL,            -- 安静舒张压（mmHg）
  fasting_glucose_mmol  REAL,            -- 空腹血糖（mmol/L，警惕 >7.0 或生酮期 <3.3）
  serum_potassium_mmol  REAL,            -- 血清钾（mmol/L，警惕 <3.5 或 ≤3.0 危象）
  steroid_regimen_text  TEXT,            -- 当前 ACTH 或泼尼松龙剂量与减停阶段原话
  infection_watch_flag  INTEGER DEFAULT 0, -- 是否出现呼吸急促/吃奶骤减/萎靡等无热隐匿感染红旗（0 否 / 1 是）
  vaccine_hold_flag     INTEGER DEFAULT 1, -- 是否处于减毒活疫苗禁忌期（0 否 / 1 是）
  cardiac_gi_note       TEXT,            -- 心超室间隔厚度、补钾护胃与大便潜血观察备注
  org                   TEXT,
  note                  TEXT,
  is_private            INTEGER NOT NULL DEFAULT 0,
  ver                   INTEGER NOT NULL DEFAULT 1,
  superseded_by         INTEGER
);

/* 6. 氨己烯酸（Vigabatrin）累积疗程、视网膜 ERG/眼底与脑 MRI T2 基底节随访日志 */
CREATE TABLE IF NOT EXISTS vigabatrin_vision_logs (
  id                   INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key          TEXT NOT NULL REFERENCES subjects(profile_key),
  assessed_on          TEXT NOT NULL,
  vgb_daily_dose_mg    REAL,            -- 当日总剂量（mg/d）
  weight_kg            REAL,            -- 同期体重（kg，用于核对 mg/kg/d）
  cumulative_months    REAL,            -- 氨己烯酸累计用药月数（关注 6–9 个月评估窗口）
  erg_visual_note      TEXT,            -- 闪光 ERG / 眼底检查与日常追视撞物观察原话
  mri_t2_basal_note    TEXT,            -- 头颅 MRI T2/DWI 丘脑与基底节信号（VABAM）随访原话
  movement_sleep_note  TEXT,            -- 是否伴新发肌张力障碍、震颤或明显嗜睡
  org                  TEXT,
  note                 TEXT,
  is_private           INTEGER NOT NULL DEFAULT 0,
  ver                  INTEGER NOT NULL DEFAULT 1,
  superseded_by        INTEGER
);

/* 7. 神经发育商（DQ）与婴儿里程碑（追视、逗笑、抬头、翻身、独坐）追踪日志 */
CREATE TABLE IF NOT EXISTS dev_milestone_logs (
  id                 INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key        TEXT NOT NULL REFERENCES subjects(profile_key),
  logged_on          TEXT NOT NULL,
  scale_kind         TEXT NOT NULL,     -- gesell / bayley / parent_milestone
  dq_score           REAL,              -- 发育商评分（分，常见参考 85–115）
  eye_contact_note   TEXT,              -- 眼神追视与社交逗笑观察
  gross_motor_note   TEXT,              -- 抬头、翻身、独坐、抓握等大运动/精细运动观察
  rehab_plan_note    TEXT,              -- 小儿康复科/早期干预训练备注
  org                TEXT,
  note               TEXT,
  is_private         INTEGER NOT NULL DEFAULT 0,
  ver                INTEGER NOT NULL DEFAULT 1,
  superseded_by      INTEGER
);

/* ---------- 四、私密感受、复诊准备与临床试验（4） ---------- */

/* 私密与心理感受日志（缺省 is_private=1，强隔离） */
CREATE TABLE IF NOT EXISTS feelings_logs (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  kind          TEXT NOT NULL,   -- feel / spasm_anxiety / dev_worry / family
  noted_on      TEXT NOT NULL,
  topic         TEXT,            -- 痉挛发作焦虑 / 激素期夜哭照护压力 / 复查V-EEG前紧张 / 家庭沟通
  body          TEXT NOT NULL,
  author        TEXT,            -- 妈妈 / 爸爸 / 家长
  is_private    INTEGER NOT NULL DEFAULT 1,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

/* 复诊准备条目与问题清单 */
CREATE TABLE IF NOT EXISTS visit_prep_items (
  id                  INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key         TEXT NOT NULL REFERENCES subjects(profile_key),
  item_kind           TEXT NOT NULL, -- question / checklist / reminder
  content             TEXT NOT NULL,
  source_ref          TEXT,          -- 来源说明（如 14天V-EEG BASED评分 / ACTH血钾血压 / VGB满6个月评估）
  selected_for_export INTEGER NOT NULL DEFAULT 1,
  added_on            TEXT,
  answered_on         TEXT,          -- NULL = 待问
  is_private          INTEGER NOT NULL DEFAULT 0,
  ver                 INTEGER NOT NULL DEFAULT 1,
  superseded_by       INTEGER
);

/* 临床试验匹配线索与本地收藏（pct 只在展示层计算） */
CREATE TABLE IF NOT EXISTS trials_matches (
  id                INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key       TEXT NOT NULL REFERENCES subjects(profile_key),
  nct_id            TEXT NOT NULL,
  record_id         TEXT NOT NULL,
  snapshot_date     TEXT NOT NULL,
  tier_label        TEXT NOT NULL, -- 字段都对得上 / 部分对得上 / 需补充信息 / 硬性条件不满足
  matched_count     INTEGER NOT NULL DEFAULT 0,
  checked_count     INTEGER NOT NULL DEFAULT 0,
  unknown_count     INTEGER NOT NULL DEFAULT 0,
  evidence_json     TEXT,          -- JSON 数组：逐条判据三态证据链
  status_note       TEXT NOT NULL DEFAULT '登记状态，未核实',
  is_saved          INTEGER NOT NULL DEFAULT 0,
  user_track_state  TEXT,          -- 在跟 / 准备问 / 已归档
  saved_on          TEXT,
  note              TEXT,
  UNIQUE (profile_key, nct_id)
);

/* 家长/照护者看法（恒不为结论） */
CREATE TABLE IF NOT EXISTS viewpoints (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  scope         TEXT,
  body          TEXT NOT NULL,
  author        TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

/* ---------- 五、资料档案、用药、医院与导入闭环（9） ---------- */

CREATE TABLE IF NOT EXISTS reports (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  report_key    TEXT,
  title         TEXT NOT NULL,
  kind          TEXT,            -- 家系WES基因报告 / 清醒+睡眠V-EEG(BASED) / 头颅MRI(含VGB监测) / ACTH血压电解质化验 / 眼科ERG与发育量表
  reported_on   TEXT,
  source_state  TEXT,            -- 原件已登记 / 官方入口 / 未取得原件 / 仅题录
  key_finding   TEXT,            -- 报告原话摘录
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER,
  created_on    TEXT
);

CREATE TABLE IF NOT EXISTS hospitals (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  name          TEXT NOT NULL,
  dept          TEXT,
  contact       TEXT,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER,
  created_on    TEXT
);

CREATE TABLE IF NOT EXISTS documents (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  name          TEXT NOT NULL,
  doc_type      TEXT,
  doc_date      TEXT,
  state         TEXT,            -- 已登记 / 已核对 / 待核对
  file_path     TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  created_on    TEXT
);

CREATE TABLE IF NOT EXISTS meds (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  name          TEXT NOT NULL,
  schedule_text TEXT,            -- 处方医嘱原文照录
  since_on      TEXT,
  note          TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

CREATE TABLE IF NOT EXISTS profile_facts (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  fact_key      TEXT NOT NULL,
  fact_value    TEXT NOT NULL,
  fact_date     TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER,
  UNIQUE (profile_key, fact_key, ver)
);

CREATE TABLE IF NOT EXISTS import_batches (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  imported_on   TEXT,
  source_desc   TEXT,
  status        TEXT             -- pending / partial / done / failed
);

CREATE TABLE IF NOT EXISTS import_candidates (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  batch_id      INTEGER NOT NULL REFERENCES import_batches(id),
  target_table  TEXT NOT NULL,
  payload       TEXT NOT NULL,
  in_use        INTEGER NOT NULL DEFAULT 0, -- 核对采用才置 1；未采用不进事实层
  is_private    INTEGER NOT NULL DEFAULT 0,
  review_note   TEXT
);

CREATE TABLE IF NOT EXISTS import_conflicts (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  batch_id      INTEGER NOT NULL REFERENCES import_batches(id),
  candidate_id  INTEGER REFERENCES import_candidates(id),
  conflict_kind TEXT,            -- duplicate / unit_mismatch / method_mismatch
  detail        TEXT,
  resolved_on   TEXT
);

CREATE TABLE IF NOT EXISTS app_setting (
  key        TEXT PRIMARY KEY,
  value      TEXT,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

/* ---------- 六、查询索引 ---------- */

CREATE INDEX IF NOT EXISTS idx_lab_profile_metric ON lab_results(profile_key, metric_key, measured_on);
CREATE INDEX IF NOT EXISTS idx_west_genetics_profile ON west_genetics_etiology(profile_key, specimen_date);
CREATE INDEX IF NOT EXISTS idx_eeg_mri_profile ON eeg_mri_assessments(profile_key, assessed_on);
CREATE INDEX IF NOT EXISTS idx_treatments_profile ON treatment_courses(profile_key, start_date);
CREATE INDEX IF NOT EXISTS idx_spasm_cluster_profile ON spasm_cluster_logs(profile_key, logged_on);
CREATE INDEX IF NOT EXISTS idx_acth_safety_profile ON acth_steroid_safety_logs(profile_key, logged_on);
CREATE INDEX IF NOT EXISTS idx_vgb_vision_profile ON vigabatrin_vision_logs(profile_key, assessed_on);
CREATE INDEX IF NOT EXISTS idx_dev_milestone_profile ON dev_milestone_logs(profile_key, logged_on);
CREATE INDEX IF NOT EXISTS idx_feelings_profile ON feelings_logs(profile_key, noted_on, is_private);
CREATE INDEX IF NOT EXISTS idx_visits_profile ON visit_prep_items(profile_key, added_on);
CREATE INDEX IF NOT EXISTS idx_trials_profile ON trials_matches(profile_key, is_saved);
