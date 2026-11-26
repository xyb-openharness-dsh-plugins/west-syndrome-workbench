/* 虚构合成示例数据（0 患者访谈 · 0 临床审核） */
;(function (global) {
  'use strict'
  global.DEMO_DATA = {
    TODAY: '2026-11-26',
    METRIC_GROUPS: [
  {
    "key": "痉挛与脑电负荷",
    "title": "痉挛发作与脑电负荷",
    "desc": "14 天早期临床与脑电缓解窗：每日成串痉挛发作次数与 BASED 高度失律评分（离散节点，不连线）"
  },
  {
    "key": "ACTH/激素代谢安全",
    "title": "ACTH / 大剂量激素代谢与血压安全",
    "desc": "ACTH 与大剂量泼尼松期间每日监测收缩压（警惕 ≥105 mmHg）与空腹血糖"
  },
  {
    "key": "电解质与氨己烯酸安全",
    "title": "电解质与氨己烯酸（Vigabatrin）安全防线",
    "desc": "ACTH 致低钾警戒（<3.2 mmol/L）与氨己烯酸日剂量（≤150 mg/kg/d）及 ERG/视野随访"
  },
  {
    "key": "抗癫痫血药与发育里程碑",
    "title": "伴随抗癫痫血药与发育里程碑",
    "desc": "联合二线抗癫痫药物谷浓度与无痉挛后发育商 DQ 追赶评估"
  }
],
    METRIC_DEFS: [
  {
    "key": "DAILY_SPASM_CLUSTERS",
    "title": "每日痉挛串数",
    "shortTitle": "痉挛串数",
    "unit": "次/日",
    "category": "痉挛与脑电负荷",
    "color": "#c84b31",
    "normal": [
      0,
      0
    ],
    "refText": "理想控制为 0 次/日（无成串点头/拥抱样痉挛）；14 天早期评估窗",
    "note": "记录每日成串痉挛发作次数；刚醒或困倦期高发。",
    "discrete": false
  },
  {
    "key": "BASED_EEG_SCORE",
    "title": "BASED 脑电图评分",
    "shortTitle": "BASED 评分",
    "unit": "分",
    "category": "痉挛与脑电负荷",
    "color": "#7c3aed",
    "normal": [
      0,
      2
    ],
    "refText": "0–5 分；≥4 分提示高度失律（Hypsarrhythmia），≤2 分提示背景改善",
    "note": "视频脑电图负荷评分（离散节点，不连线）。",
    "discrete": true,
      "chartMode": "dots"
  },
  {
    "key": "SYSTOLIC_BP",
    "title": "收缩压（ACTH 防线）",
    "shortTitle": "收缩压",
    "unit": "mmHg",
    "category": "ACTH/激素代谢安全",
    "color": "#b45309",
    "normal": [
      70,
      95
    ],
    "refText": "婴儿期通常 <95 mmHg；ACTH/大剂量泼尼松期持续 ≥105 mmHg 须警报",
    "note": "ACTH 与大剂量激素期间每日监测血压。",
    "discrete": false
  },
  {
    "key": "FASTING_GLUCOSE",
    "title": "空腹血糖",
    "shortTitle": "空腹血糖",
    "unit": "mmol/L",
    "category": "ACTH/激素代谢安全",
    "color": "#0f766e",
    "normal": [
      3.3,
      5.6
    ],
    "refText": "正常 3.3–5.6 mmol/L；>7.0 mmol/L 需警惕激素性高血糖",
    "note": "激素冲击或减量期间配合电解质复查。",
    "discrete": false
  },
  {
    "key": "SERUM_POTASSIUM",
    "title": "血清钾",
    "shortTitle": "血钾",
    "unit": "mmol/L",
    "category": "电解质与氨己烯酸安全",
    "color": "#2563eb",
    "normal": [
      3.5,
      5.3
    ],
    "refText": "正常 3.5–5.3 mmol/L；<3.2 mmol/L 警惕 ACTH 致低钾血症",
    "note": "ACTH 治疗期定期监测血钾并遵医嘱补钾。",
    "discrete": false
  },
  {
    "key": "VGB_DAILY_DOSE",
    "title": "氨己烯酸日剂量",
    "shortTitle": "VGB 剂量",
    "unit": "mg/kg/d",
    "category": "电解质与氨己烯酸安全",
    "color": "#0891b2",
    "normal": [
      50,
      150
    ],
    "refText": "常用 50–150 mg/kg/d；须定期随访视网膜电图(ERG)与视野及基底节 MRI",
    "note": "TSC 相关 West 综合征首选之一，警惕不可逆向心性视野缺损。",
    "discrete": false
  },
  {
    "key": "ASM_TROUGH_LEVEL",
    "title": "伴随抗癫痫药谷浓度",
    "shortTitle": "ASM 谷浓度",
    "unit": "μg/mL",
    "category": "抗癫痫血药与发育里程碑",
    "color": "#4f46e5",
    "normal": [
      50,
      100
    ],
    "refText": "丙戊酸钠参考窗 50–100 μg/mL（托吡酯/左乙拉西坦依医嘱窗）",
    "note": "联合二线抗癫痫药物时追踪血药谷浓度。",
    "discrete": false
  },
  {
    "key": "DEV_DQ_SCORE",
    "title": "发育商/里程碑评分",
    "shortTitle": "发育商 DQ",
    "unit": "分",
    "category": "抗癫痫血药与发育里程碑",
    "color": "#059669",
    "normal": [
      85,
      115
    ],
    "refText": "≥85 正常范围；<70 提示发育迟缓，需早期康复干预",
    "note": "无痉挛且脑电改善后重点追踪抬头/独坐/眼神追视恢复。",
    "discrete": false
  }
],
    DEFAULT_SEL: ["DAILY_SPASM_CLUSTERS","SYSTOLIC_BP","SERUM_POTASSIUM","BASED_EEG_SCORE"],
    profiles: [
  {
    "id": "demo-west-tsc-vgb",
    "name": "安安（7月龄 · 演示）",
    "tag": "IESS · TSC2 突变 · 氨己烯酸",
    "headline": "7 月龄起病 West 综合征（TSC2 c.1832G>A）· 氨己烯酸 100mg/kg/d 痉挛清零 6 周",
    "anchorLabel": "距氨己烯酸启动",
    "anchorDate": "2026-10-12",
    "actionPlan": "1) 氨己烯酸 100 mg/kg/d 分两次口服，每 3 个月复查 ERG/眼科；2) 4 周后复查长程视频脑电图 BASED 评分；3) 如出现嗜睡/肌张力低下及时复查头颅 MRI。",
    "labs": [
      {
        "metricKey": "DAILY_SPASM_CLUSTERS",
        "date": "2026-10-12",
        "value": 12,
        "unit": "次/日",
        "carePhase": "基线发作期",
        "org": "小儿神经科"
      },
      {
        "metricKey": "DAILY_SPASM_CLUSTERS",
        "date": "2026-10-20",
        "value": 3,
        "unit": "次/日",
        "carePhase": "VGB 增量期",
        "org": "家庭日记"
      },
      {
        "metricKey": "DAILY_SPASM_CLUSTERS",
        "date": "2026-10-28",
        "value": 0,
        "unit": "次/日",
        "carePhase": "临床缓解期",
        "org": "家庭日记"
      },
      {
        "metricKey": "DAILY_SPASM_CLUSTERS",
        "date": "2026-11-20",
        "value": 0,
        "unit": "次/日",
        "carePhase": "维持随访期",
        "org": "家庭日记"
      },
      {
        "metricKey": "BASED_EEG_SCORE",
        "date": "2026-10-12",
        "value": 5,
        "unit": "分",
        "carePhase": "基线脑电",
        "org": "视频脑电中心"
      },
      {
        "metricKey": "BASED_EEG_SCORE",
        "date": "2026-11-15",
        "value": 1,
        "unit": "分",
        "carePhase": "复查脑电",
        "org": "视频脑电中心"
      },
      {
        "metricKey": "SYSTOLIC_BP",
        "date": "2026-10-12",
        "value": 82,
        "unit": "mmHg",
        "carePhase": "基线",
        "org": "儿科门诊"
      },
      {
        "metricKey": "SYSTOLIC_BP",
        "date": "2026-11-15",
        "value": 86,
        "unit": "mmHg",
        "carePhase": "随访",
        "org": "儿科门诊"
      },
      {
        "metricKey": "SERUM_POTASSIUM",
        "date": "2026-10-12",
        "value": 4.3,
        "unit": "mmol/L",
        "carePhase": "基线",
        "org": "检验科"
      },
      {
        "metricKey": "SERUM_POTASSIUM",
        "date": "2026-11-15",
        "value": 4.5,
        "unit": "mmol/L",
        "carePhase": "随访",
        "org": "检验科"
      },
      {
        "metricKey": "VGB_DAILY_DOSE",
        "date": "2026-10-12",
        "value": 50,
        "unit": "mg/kg/d",
        "carePhase": "起始",
        "org": "小儿神经科"
      },
      {
        "metricKey": "VGB_DAILY_DOSE",
        "date": "2026-10-20",
        "value": 100,
        "unit": "mg/kg/d",
        "carePhase": "维持",
        "org": "小儿神经科"
      },
      {
        "metricKey": "DEV_DQ_SCORE",
        "date": "2026-10-12",
        "value": 68,
        "unit": "分",
        "carePhase": "基线评估",
        "org": "儿保科"
      },
      {
        "metricKey": "DEV_DQ_SCORE",
        "date": "2026-11-20",
        "value": 84,
        "unit": "分",
        "carePhase": "缓解后追赶",
        "org": "儿保科"
      }
    ],
    "feelings": [{ "date": "2026-11-20", "kind": "feel", "topic": "随访日记", "body": "私密情绪与护理日记示例（仅本机可见）", "author": "家属", "private": true }],
      "treatments": [
      {
        "courseKind": "vigabatrin",
        "title": "氨己烯酸（Vigabatrin）100mg/kg/d",
        "startDate": "2026-10-12",
        "endDate": "2026-11-26",
        "regimenText": "50mg/kg/d 起始，3 天加至 100mg/kg/d；TSC2 首选靶向抑制 GABA 转氨酶",
        "statusText": "进行中"
      },
      {
        "courseKind": "rehab",
        "title": "视觉追踪与早教康复训练",
        "startDate": "2026-10-28",
        "endDate": "2026-11-26",
        "regimenText": "痉挛清零后启动大运动与社交微笑诱导训练",
        "statusText": "进行中"
      }
    ]
  },
  {
    "id": "demo-west-acth",
    "name": "乐乐（5月龄 · 演示）",
    "tag": "IESS · 隐源性 · ACTH 冲击",
    "headline": "5 月龄隐源性 West 综合征 · ACTH 14 天脉冲冲击后高度失律消失，转口服泼尼松减量",
    "anchorLabel": "距 ACTH 启动",
    "anchorDate": "2026-10-25",
    "actionPlan": "1) 严密监测血压（>100 mmHg 通知医生）与血钾（<3.5 补钾）；2) 激素阶梯减量期严禁骤停；3) 激素期内严禁接种减毒活疫苗。",
    "labs": [
      {
        "metricKey": "DAILY_SPASM_CLUSTERS",
        "date": "2026-10-25",
        "value": 18,
        "unit": "次/日",
        "carePhase": "ACTH 前",
        "org": "神经病房"
      },
      {
        "metricKey": "DAILY_SPASM_CLUSTERS",
        "date": "2026-11-05",
        "value": 0,
        "unit": "次/日",
        "carePhase": "ACTH 11天",
        "org": "神经病房"
      },
      {
        "metricKey": "BASED_EEG_SCORE",
        "date": "2026-10-25",
        "value": 5,
        "unit": "分",
        "carePhase": "高度失律",
        "org": "视频脑电"
      },
      {
        "metricKey": "BASED_EEG_SCORE",
        "date": "2026-11-12",
        "value": 1,
        "unit": "分",
        "carePhase": "失律消失",
        "org": "视频脑电"
      },
      {
        "metricKey": "SYSTOLIC_BP",
        "date": "2026-10-25",
        "value": 78,
        "unit": "mmHg",
        "carePhase": "基线",
        "org": "病房"
      },
      {
        "metricKey": "SYSTOLIC_BP",
        "date": "2026-11-05",
        "value": 98,
        "unit": "mmHg",
        "carePhase": "ACTH 血压偏高",
        "org": "病房"
      },
      {
        "metricKey": "SYSTOLIC_BP",
        "date": "2026-11-20",
        "value": 84,
        "unit": "mmHg",
        "carePhase": "减量后回落",
        "org": "门诊"
      },
      {
        "metricKey": "SERUM_POTASSIUM",
        "date": "2026-10-25",
        "value": 4.4,
        "unit": "mmol/L",
        "carePhase": "基线",
        "org": "检验科"
      },
      {
        "metricKey": "SERUM_POTASSIUM",
        "date": "2026-11-05",
        "value": 3.3,
        "unit": "mmol/L",
        "carePhase": "轻度低钾补钾中",
        "org": "检验科"
      }
    ],
    "treatments": [
      {
        "courseKind": "acth",
        "title": "ACTH 静脉/肌注 14 天冲击",
        "startDate": "2026-10-25",
        "endDate": "2026-11-08",
        "regimenText": "ACTH 脉冲方案联合补钾、护胃及血压监测",
        "statusText": "已完成"
      },
      {
        "courseKind": "steroid",
        "title": "口服泼尼松阶梯减停",
        "startDate": "2026-11-09",
        "endDate": "2026-11-26",
        "regimenText": "严格按周阶梯减量，严禁骤停或接种活疫苗",
        "statusText": "进行中"
      }
    ]
  }
],
    TRIAL_SAMPLES: [
  {
    "nctId": "NCT03347526",
    "title": "A Novel Approach to Infantile Spasms",
    "fullTitle": "A Novel Approach to Infantile Spasms: Combined Cosyntropin Injectable Suspension, 1 mg/mL and Vigabatrin Induction Therapy",
    "conditions": [
      "Infantile Spasm"
    ],
    "interventions": [
      "Cosyntropin Injectable Suspension, 1 mg/mL",
      "Cosyntropin Injectable Suspension 1 MG/ML + vigabatrin",
      "Vigabatrin"
    ],
    "phases": [
      "PHASE3"
    ],
    "studyType": "干预性研究",
    "rawStudyType": "INTERVENTIONAL",
    "overallStatus": "SUSPENDED",
    "statusNote": "未核实，以官方登记页与主诊医生为准 · 快照 2026-11-26",
    "hasChinaSite": false,
    "healthyVolunteers": false,
    "sourceUrl": "https://clinicaltrials.gov/study/NCT03347526",
    "snapshotDate": "2026-11-26",
    "isWestSpecific": true
  },
  {
    "nctId": "NCT00968136",
    "title": "Short-term Ketogenic Diet as Compared With Conventional Long-term Trial in Refractory Infantile Spasms: A Randomized, Controlled Study",
    "fullTitle": "Short-term Ketogenic Diet as Compared With Conventional Long-term Trial in Refractory Infantile Spasms: A Randomized, Controlled Study",
    "conditions": [
      "Infantile Spasms"
    ],
    "interventions": [],
    "phases": [],
    "studyType": "观察性研究",
    "rawStudyType": "OBSERVATIONAL",
    "overallStatus": "COMPLETED",
    "statusNote": "未核实，以官方登记页与主诊医生为准 · 快照 2026-11-26",
    "hasChinaSite": false,
    "healthyVolunteers": false,
    "sourceUrl": "https://clinicaltrials.gov/study/NCT00968136",
    "snapshotDate": "2026-11-26",
    "isWestSpecific": true
  },
  {
    "nctId": "NCT02299115",
    "title": "Prednisolone Versus Vigabatrin in the First-line Treatment of Infantile Spasms",
    "fullTitle": "Prednisolone vs. Vigabatrin in the First-line Treatment of Infantile Spasms",
    "conditions": [
      "Infantile Spasms"
    ],
    "interventions": [
      "Prednisolone",
      "Vigabatrin"
    ],
    "phases": [
      "PHASE3"
    ],
    "studyType": "干预性研究",
    "rawStudyType": "INTERVENTIONAL",
    "overallStatus": "WITHDRAWN",
    "statusNote": "未核实，以官方登记页与主诊医生为准 · 快照 2026-11-26",
    "hasChinaSite": false,
    "healthyVolunteers": false,
    "sourceUrl": "https://clinicaltrials.gov/study/NCT02299115",
    "snapshotDate": "2026-11-26",
    "isWestSpecific": true
  },
  {
    "nctId": "NCT01367964",
    "title": "Prevention of West Syndrome With Low-dose Adrenocorticotropin Hormone (ACTH)",
    "fullTitle": "Early Treatment of Infants at High Risk of Developing West Syndrome With Low-dose Adrenocorticotropin Hormone (ACTH)",
    "conditions": [
      "West Syndrome"
    ],
    "interventions": [
      "adrenocorticotropin hormone"
    ],
    "phases": [
      "NA"
    ],
    "studyType": "干预性研究",
    "rawStudyType": "INTERVENTIONAL",
    "overallStatus": "TERMINATED",
    "statusNote": "未核实，以官方登记页与主诊医生为准 · 快照 2026-11-26",
    "hasChinaSite": false,
    "healthyVolunteers": false,
    "sourceUrl": "https://clinicaltrials.gov/study/NCT01367964",
    "snapshotDate": "2026-11-26",
    "isWestSpecific": true
  },
  {
    "nctId": "NCT06201897",
    "title": "Cortical Excitability in West Syndrome Using Transcranial Magnetic Stimulation",
    "fullTitle": "Comparison of Pre- and Post- Therapy Real Time Cortical Excitability in West Syndrome Using Transcranial Magnetic Stimulation: A Longitudinal Cohort Study",
    "conditions": [
      "West Syndrome"
    ],
    "interventions": [
      "ACTH/Oral Steroids"
    ],
    "phases": [
      "PHASE2",
      "PHASE3"
    ],
    "studyType": "干预性研究",
    "rawStudyType": "INTERVENTIONAL",
    "overallStatus": "UNKNOWN",
    "statusNote": "未核实，以官方登记页与主诊医生为准 · 快照 2026-11-26",
    "hasChinaSite": false,
    "healthyVolunteers": false,
    "sourceUrl": "https://clinicaltrials.gov/study/NCT06201897",
    "snapshotDate": "2026-11-26",
    "isWestSpecific": true
  },
  {
    "nctId": "NCT01723787",
    "title": "Genetic Studies in Patients and Families With Infantile Spasms",
    "fullTitle": "Genetic Studies in Patients and Families With Infantile Spasms",
    "conditions": [
      "Infantile Spasms"
    ],
    "interventions": [],
    "phases": [],
    "studyType": "观察性研究",
    "rawStudyType": "OBSERVATIONAL",
    "overallStatus": "COMPLETED",
    "statusNote": "未核实，以官方登记页与主诊医生为准 · 快照 2026-11-26",
    "hasChinaSite": false,
    "healthyVolunteers": false,
    "sourceUrl": "https://clinicaltrials.gov/study/NCT01723787",
    "snapshotDate": "2026-11-26",
    "isWestSpecific": true
  },
  {
    "nctId": "NCT06700811",
    "title": "Ketogenic Diet for Prevention of Epileptic Spasms in Infantile Onset Genetic Epilepsies",
    "fullTitle": "Phase 1 Study of Ketogenic Diet for Prevention of Epileptic Spasms in Infantile Onset Genetic Epilepsies",
    "conditions": [
      "Developmental and Epileptic Encephalopathies",
      "Epileptic Spasms",
      "Genetic Epilepsy",
      "Neonatal and Infant Epilepsy"
    ],
    "interventions": [
      "Ketogenic diet"
    ],
    "phases": [
      "PHASE1"
    ],
    "studyType": "干预性研究",
    "rawStudyType": "INTERVENTIONAL",
    "overallStatus": "TERMINATED",
    "statusNote": "未核实，以官方登记页与主诊医生为准 · 快照 2026-11-26",
    "hasChinaSite": false,
    "healthyVolunteers": false,
    "sourceUrl": "https://clinicaltrials.gov/study/NCT06700811",
    "snapshotDate": "2026-11-26",
    "isWestSpecific": true
  },
  {
    "nctId": "NCT04485104",
    "title": "Assessment of Adjunctive Cannabidiol Oral Solution (GWP42003-P) in Children With Tuberous Sclerosis Complex (TSC), Dravet Syndrome (DS), or Lennox-Gastaut Syndrome (LGS) Who Experience Inadequately-controlled Seizures",
    "fullTitle": "An Open-label, Single-arm Study to Assess the Safety, Pharmacokinetics, and Efficacy of Adjunctive Cannabidiol Oral Solution (GWP42003-P) in Participants With Tuberous Sclerosis Complex (Age 1 Month to < 2 Years of Age), Dravet Syndrome (1 Year to < 2 Years of Age), or Lennox-Gastaut Syndrome (1 Year to < 2 Years of Age) Who Experience Inadequately-controlled Seizures",
    "conditions": [
      "Seizure in Participants With Tuberous Sclerosis Complex",
      "Seizure in Participants With Dravet Syndrome",
      "Seizure in Participants With Lennox-Gastaut Syndrome"
    ],
    "interventions": [
      "GWP42003-P"
    ],
    "phases": [
      "PHASE3"
    ],
    "studyType": "干预性研究",
    "rawStudyType": "INTERVENTIONAL",
    "overallStatus": "TERMINATED",
    "statusNote": "未核实，以官方登记页与主诊医生为准 · 快照 2026-11-26",
    "hasChinaSite": false,
    "healthyVolunteers": false,
    "sourceUrl": "https://clinicaltrials.gov/study/NCT04485104",
    "snapshotDate": "2026-11-26",
    "isWestSpecific": true
  },
  {
    "nctId": "NCT06315829",
    "title": "Artificial Intelligence-based Video Analysis to Detect Infantile Spasms",
    "fullTitle": "A Machine Learning Approach to Infantile Spasms Recognition in Video Recordings",
    "conditions": [
      "Infantile Spasms"
    ],
    "interventions": [
      "Spasm Vision"
    ],
    "phases": [],
    "studyType": "观察性研究",
    "rawStudyType": "OBSERVATIONAL",
    "overallStatus": "COMPLETED",
    "statusNote": "未核实，以官方登记页与主诊医生为准 · 快照 2026-11-26",
    "hasChinaSite": false,
    "healthyVolunteers": false,
    "sourceUrl": "https://clinicaltrials.gov/study/NCT06315829",
    "snapshotDate": "2026-11-26",
    "isWestSpecific": true
  },
  {
    "nctId": "NCT01575639",
    "title": "Prednisolone in Infantile Spasms- High Dose Versus Usual Dose",
    "fullTitle": "Randomized Trial of High Dose (4mg/kg) Versus Usual Dose (2mg/kg) Oral Prednisolone in the Treatment of Infantile Spasms.",
    "conditions": [
      "Infantile Spasms",
      "West Syndrome"
    ],
    "interventions": [
      "Oral prednisolone"
    ],
    "phases": [
      "PHASE3"
    ],
    "studyType": "干预性研究",
    "rawStudyType": "INTERVENTIONAL",
    "overallStatus": "COMPLETED",
    "statusNote": "未核实，以官方登记页与主诊医生为准 · 快照 2026-11-26",
    "hasChinaSite": false,
    "healthyVolunteers": false,
    "sourceUrl": "https://clinicaltrials.gov/study/NCT01575639",
    "snapshotDate": "2026-11-26",
    "isWestSpecific": true
  },
  {
    "nctId": "NCT03876444",
    "title": "Intravenous Methylprednisolone Versus Oral Prednisolone for Infantile Spasms",
    "fullTitle": "Intravenous Methylprednisolone Versus High Dose Oral Prednisolone for the Treatment of Infantile Spasms: a Randomized Open-labelled Trial",
    "conditions": [
      "Infantile Spasm"
    ],
    "interventions": [
      "Intravenous Methylprednisolone",
      "Oral Pednisolone"
    ],
    "phases": [
      "PHASE2",
      "PHASE3"
    ],
    "studyType": "干预性研究",
    "rawStudyType": "INTERVENTIONAL",
    "overallStatus": "UNKNOWN",
    "statusNote": "未核实，以官方登记页与主诊医生为准 · 快照 2026-11-26",
    "hasChinaSite": false,
    "healthyVolunteers": false,
    "sourceUrl": "https://clinicaltrials.gov/study/NCT03876444",
    "snapshotDate": "2026-11-26",
    "isWestSpecific": true
  },
  {
    "nctId": "NCT02551731",
    "title": "Cannabidiol Oral Solution for Treatment of Refractory Infantile Spasms",
    "fullTitle": "A Phase 2 Study to Assess the Efficacy and Safety of Cannabidiol Oral Solution for the Treatment of Refractory Infantile Spasms",
    "conditions": [
      "Spasms, Infantile"
    ],
    "interventions": [
      "Cannabidiol Oral Solution"
    ],
    "phases": [
      "PHASE2"
    ],
    "studyType": "干预性研究",
    "rawStudyType": "INTERVENTIONAL",
    "overallStatus": "TERMINATED",
    "statusNote": "未核实，以官方登记页与主诊医生为准 · 快照 2026-11-26",
    "hasChinaSite": false,
    "healthyVolunteers": false,
    "sourceUrl": "https://clinicaltrials.gov/study/NCT02551731",
    "snapshotDate": "2026-11-26",
    "isWestSpecific": true
  }
]
  }
})(typeof window !== 'undefined' ? window : globalThis)
