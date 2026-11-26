/* 小痉宝 WestPal · West 综合征 / 婴儿癫痫痉挛综合征（IESS）虚构合成示例数据（0 患者访谈 · 0 临床审核） */
;(function (global) {
  'use strict'
  global.DEMO_DATA = {
    TODAY: '2026-11-26',
    TRIAL_SNAPSHOT_META: {
      snapshotDate: '2026-11-26',
      totalCount: 35,
      chinaSiteCount: 0,
      source: 'ClinicalTrials.gov API v2'
    },
    METRIC_GROUPS: [
      {
        key: 'spasm_eeg',
        title: '一、电-临床缓解核心组（痉挛与高度失律轴）',
        desc: '14 天黄金诊疗窗口与电-临床双缓解：每日成串痉挛串数（目标 0 串/d）与 2021 BASED 脑电图评分（0–5 分离散节点，一图秀不连线）'
      },
      {
        key: 'steroid_safety',
        title: '二、ACTH / 大剂量激素安全防线组',
        desc: 'ACTH 与大剂量泼尼松龙期每日监测安静收缩压（警惕 >105–110 mmHg）与空腹血糖（警惕 >7.0 激素高血糖或生酮期 <3.3 低血糖）'
      },
      {
        key: 'electrolyte_vgb',
        title: '三、电解质与氨己烯酸暴露防线组',
        desc: 'ACTH 促排钾警戒（<3.5 mmol/L 预警、≤3.0 危象）与氨己烯酸日剂量（100–150 mg/kg/d，满 6–9 月评估减停并随访 ERG/MRI）'
      },
      {
        key: 'asm_dev',
        title: '四、伴随抗癫痫药浓度与神经发育追赶组',
        desc: '联合伴随抗癫痫药清晨服药前谷浓度与高度失律解除后的 Gesell/Bayley 发育商（DQ）追赶趋势'
      }
    ],
    METRIC_DEFS: [
      {
        key: 'DAILY_SPASM_CLUSTERS',
        title: '每日痉挛串数',
        shortTitle: '每日痉挛串数',
        unit: '串/d',
        decimals: 0,
        category: 'spasm_eeg',
        chartMode: 'curve',
        changeMode: 'abs',
        color: '#c84b31',
        ctcaeTerm: '癫痫性痉挛',
        normal: [0, 0],
        refText: '达标目标 0 串/d（连续 ≥28 天无痉挛）；第 14 天仍 ≥1 串/d 需复诊评估升级方案',
        note: '记录刚睡醒或欲睡前成串点头/拥抱样动作串数，建议留存家庭视频供医生核对。',
        discrete: false
      },
      {
        key: 'BASED_EEG_SCORE',
        title: 'BASED 脑电图评分（2021版）',
        shortTitle: 'BASED 评分',
        unit: '分',
        decimals: 0,
        category: 'spasm_eeg',
        chartMode: 'discrete_node',
        changeMode: 'abs',
        color: '#7c3aed',
        ctcaeTerm: null,
        normal: [0, 2],
        refText: '0–5 分离散量表：4–5 分提示高度失律，≤2 分且无痉挛为电-临床缓解参考',
        note: '清醒+睡眠期视频脑电图（V-EEG）报告离散评分，一图秀严格仅画离散圆点不连线。',
        discrete: true
      },
      {
        key: 'SYSTOLIC_BP',
        title: '收缩压（ACTH 防线）',
        shortTitle: '收缩压',
        unit: 'mmHg',
        decimals: 0,
        category: 'steroid_safety',
        chartMode: 'curve',
        changeMode: 'abs',
        color: '#b45309',
        ctcaeTerm: '高血压',
        normal: [70, 100],
        refText: '婴儿安静参考 70–100 mmHg；>105–110 mmHg 预警激素性高血压，≥120 mmHg 急诊红旗',
        note: 'ACTH 或大剂量泼尼松龙期须用婴儿专用袖带在安静/睡眠时测量。',
        discrete: false
      },
      {
        key: 'FASTING_GLUCOSE',
        title: '空腹血糖',
        shortTitle: '空腹血糖',
        unit: 'mmol/L',
        decimals: 1,
        category: 'steroid_safety',
        chartMode: 'curve',
        changeMode: 'pct',
        color: '#0f766e',
        ctcaeTerm: '高血糖/低血糖',
        normal: [3.9, 6.1],
        refText: '常见参考 3.9–6.1 mmol/L；>7.0 警惕类固醇高血糖，生酮期 <3.3 警惕低血糖',
        note: '兼顾 ACTH/激素期高血糖防线与生酮饮食启动期低血糖监测。',
        discrete: false
      },
      {
        key: 'SERUM_POTASSIUM',
        title: '血清钾',
        shortTitle: '血清钾',
        unit: 'mmol/L',
        decimals: 2,
        category: 'electrolyte_vgb',
        chartMode: 'curve',
        changeMode: 'abs',
        color: '#2563eb',
        ctcaeTerm: '低钾血症',
        normal: [3.5, 5.3],
        refText: '常见参考 3.5–5.3 mmol/L；<3.5 预警低钾，≤3.0 有肌无力与心律失常危象风险',
        note: 'ACTH 盐皮质激素样促排钾易致低钾，每周 1–2 次复查电解质。',
        discrete: false
      },
      {
        key: 'VGB_DAILY_DOSE',
        title: '氨己烯酸日剂量',
        shortTitle: 'VGB 日剂量',
        unit: 'mg/d',
        decimals: 0,
        category: 'electrolyte_vgb',
        chartMode: 'curve',
        changeMode: 'pct',
        color: '#0891b2',
        ctcaeTerm: '视野缺损监测',
        normal: [500, 1500],
        refText: '按体重 100–150 mg/kg/d 折算（一般婴儿 500–1500 mg/d）；有效满 6–9 月评估减停',
        note: 'TSC1/TSC2 相关 IESS 绝对一线首选；须同步随访闪光 ERG/眼底及脑 MRI T2 基底节。',
        discrete: false
      },
      {
        key: 'ASM_TROUGH_LEVEL',
        title: '伴随抗癫痫药谷浓度',
        shortTitle: 'ASM 谷浓度',
        unit: 'μg/mL',
        decimals: 1,
        category: 'asm_dev',
        chartMode: 'curve',
        changeMode: 'pct',
        color: '#4f46e5',
        ctcaeTerm: '血药浓度监测',
        normal: [10, 100],
        refText: '依具体伴随药参考窗（左乙拉西坦 12–46、丙戊酸 50–100、托吡酯 5–20 μg/mL）',
        note: '清晨服药前空腹采血；<2 岁用丙戊酸须严防肝毒性与高血氨。',
        discrete: false
      },
      {
        key: 'DEV_DQ_SCORE',
        title: '发育商 / 里程碑评分',
        shortTitle: '发育商 DQ',
        unit: '分',
        decimals: 0,
        category: 'asm_dev',
        chartMode: 'curve',
        changeMode: 'abs',
        color: '#059669',
        ctcaeTerm: null,
        normal: [85, 115],
        refText: 'Gesell/Bayley 正常参考 85–115 分（<70 分提示发育迟缓）',
        note: '追踪高度失律解除后眼神追视、社交逗笑、抬头与独坐里程碑追赶趋势。',
        discrete: false
      }
    ],
    DEFAULT_SEL: ['DAILY_SPASM_CLUSTERS', 'BASED_EEG_SCORE', 'SYSTOLIC_BP', 'DEV_DQ_SCORE'],
    profiles: [
      {
        id: 'demo-west-tsc-vgb',
        name: '安安（7.5 月龄 · 演示）',
        ageYears: 1,
        ageGroup: 'infant',
        meta: '7.5 月龄女婴 · TSC2 结节性硬化相关 IESS · 氨己烯酸一线达标期',
        headline: '4.5 月龄起病 West 综合征（TSC2 新生移码变异）· 起病第 4 天启动氨己烯酸 1000 mg/d，痉挛归零且 BASED 降至 2 分，DQ 稳步追赶至 78 分',
        anchorLabel: '氨己烯酸一线启动',
        anchorDate: '2026-08-20',
        actionPlan: '1) 氨己烯酸维持 1000 mg/d（125 mg/kg/d 分 2 次口服），每 3 个月复查小儿眼科眼底与闪光 ERG，满 6–9 个月评估缓慢减停；2) 左乙拉西坦维持 30 mg/kg/d；3) 激素已减停满 2 个月，停药满 3 个月后由儿保与小儿神经科联合评估补种减毒活疫苗；4) 持续早期康复训练并每 2 个月复评 Gesell 发育商。',
        dashKeys: ['DAILY_SPASM_CLUSTERS', 'BASED_EEG_SCORE', 'VGB_DAILY_DOSE', 'DEV_DQ_SCORE'],
        genetics: [
          {
            specimenDate: '2026-08-24',
            etiologyCategory: 'structural_genetic_tsc',
            geneVariantText: 'TSC2 c.2714G>A (p.Arg905Gln) 新生致病性杂合变异（结节性硬化症）',
            sequencingMethodText: '家系全外显子组测序（Trio-WES）+ 染色体微阵列（CMA）+ 血尿串联质谱代谢筛查（正常）',
            onsetAgeMonths: 4.5,
            leadTimeDays: 4,
            spasmSemiologyText: '屈曲型（晨起刚醒时成串点头、双上肢向前拥抱样屈曲，每串 15–25 下，发作后哭闹）',
            neurocutaneous: {
              skinSpots: '躯干与下肢 4 处叶状色素脱失斑（Wood 灯阳性）',
              cardiac: '胎儿期小型心肌横纹肌瘤，生后 6 月龄心超示已明显退缩、无梗阻',
              brainTubers: '双侧额顶叶多发皮质结节与室管膜下小结节，无 SEGA 梗阻'
            },
            metabolicB6: {
              b6Trial: '初诊住院期完成大剂量维生素 B6 试验，无即刻脑电逆转',
              tandemMs: '血尿串联质谱与乳酸/血氨均未见异常'
            },
            vaccineGuard: {
              liveVaccineHold: true,
              note: '短期口服泼尼松龙已于 2026-09-25 减停；停药后 3 个月内（至 2026-12-25）暂缓接种卡介苗/麻腮风/轮状病毒等减毒活疫苗'
            },
            geneticsOrg: '某儿童医学中心小儿神经与遗传室',
            reportRef: 'Trio-WES-2026-0824'
          }
        ],
        eegMriAssessments: [
          {
            assessedOn: '2026-08-19',
            modality: 'veeg_sleep',
            basedScore: 5,
            hypsarrhythmiaFlag: true,
            sleepRecordedFlag: true,
            mriVabamFlag: false,
            reportNoteVerbatim: '4 小时清醒+睡眠视频脑电图：监测到 3 串屈曲型癫痫性痉挛，发作间期呈不对称性典型高度失律，2021 BASED 评分 5 分。',
            scanOrg: '某儿童医学中心神经电生理室',
            note: '起病第 4 天完成基线 V-EEG'
          },
          {
            assessedOn: '2026-08-21',
            modality: 'brain_mri_3t',
            basedScore: null,
            hypsarrhythmiaFlag: false,
            sleepRecordedFlag: false,
            mriVabamFlag: false,
            reportNoteVerbatim: '3.0T 头颅 MRI 癫痫序列：双侧额顶叶多发皮质结节及室管膜下钙化小结节，符合结节性硬化症影像改变；双侧基底节及丘脑信号正常。',
            scanOrg: '某儿童医学中心影像科',
            note: '氨己烯酸用药前基线 MRI'
          },
          {
            assessedOn: '2026-09-03',
            modality: 'veeg_sleep',
            basedScore: 3,
            hypsarrhythmiaFlag: false,
            sleepRecordedFlag: true,
            mriVabamFlag: false,
            reportNoteVerbatim: '第 14 天复查 4 小时 V-EEG：监测全程未见临床痉挛发作；睡眠期高度失律基本消退，双侧额区仍见散在多灶棘慢波，BASED 评分 3 分。',
            scanOrg: '某儿童医学中心神经电生理室',
            note: '14 天黄金评估窗达临床无发作'
          },
          {
            assessedOn: '2026-10-18',
            modality: 'veeg_sleep',
            basedScore: 2,
            hypsarrhythmiaFlag: false,
            sleepRecordedFlag: true,
            mriVabamFlag: false,
            reportNoteVerbatim: '治疗 2 个月复查 V-EEG：清醒及睡眠背景节律明显改善，未见高度失律及痉挛发作，BASED 评分 2 分。',
            scanOrg: '某儿童医学中心神经电生理室',
            note: '电-临床双改善趋势'
          },
          {
            assessedOn: '2026-11-18',
            modality: 'mri_vgb_t2',
            basedScore: null,
            hypsarrhythmiaFlag: false,
            sleepRecordedFlag: false,
            mriVabamFlag: false,
            reportNoteVerbatim: 'VGB 用药满 3 个月头颅 MRI 复查：既有 TSC 皮质结节稳定；双侧丘脑、苍白球及脑干 T2/DWI 未见氨己烯酸相关异常对称高信号（VABAM 阴性）。',
            scanOrg: '某儿童医学中心影像科',
            note: '3 个月基底节安全随访阴性'
          }
        ],
        treatments: [
          {
            courseKind: 'vigabatrin',
            title: '氨己烯酸一线（1000 mg/d）',
            regimenText: 'TSC2 首选：50 mg/kg/d 起始，3 天滴定至 125 mg/kg/d（当前体重 8.0 kg，早晚各 500 mg 温水冲服）',
            startDate: '2026-08-20',
            endDate: null,
            sessionCount: 98,
            cycleCount: 3,
            cumulativeNote: '已累计用药 3.2 个月，闪光 ERG 与 MRI T2 均正常；拟满 6–9 个月评估缓慢减停',
            statusText: '进行中',
            org: '小儿神经专科门诊'
          },
          {
            courseKind: 'prednisolone',
            title: '短期泼尼松龙强化与阶梯减停',
            regimenText: '口服醋酸泼尼松龙 40 mg/d 强化 14 天，随后每 5 天阶梯递减（30→20→10→5 mg/d）平稳停药',
            startDate: '2026-08-27',
            endDate: '2026-09-25',
            sessionCount: 30,
            cycleCount: 1,
            cumulativeNote: '期间血压/血钾/血糖平稳，停药后 3 个月内暂缓减毒活疫苗',
            statusText: '已完成',
            org: '小儿神经专科门诊'
          },
          {
            courseKind: 'asm_adjunct',
            title: '左乙拉西坦伴随维持',
            regimenText: '左乙拉西坦口服溶液 30 mg/kg/d 分 2 次口服，预防 TSC 局灶性发作',
            startDate: '2026-09-05',
            endDate: null,
            sessionCount: null,
            cycleCount: 3,
            cumulativeNote: '谷浓度稳定在 18.5 μg/mL（参考窗 12–46）',
            statusText: '进行中',
            org: '小儿神经专科门诊'
          }
        ],
        labs: [
          { metricKey: 'DAILY_SPASM_CLUSTERS', date: '2026-08-19', value: 6, unit: '串/d', carePhase: '基线评估期', method: '家庭视频计数', org: '家长自录', note: '晨起刚醒连发 6 串，每串 15–25 下' },
          { metricKey: 'DAILY_SPASM_CLUSTERS', date: '2026-08-26', value: 2, unit: '串/d', carePhase: '14天一线窗口期', method: '家庭视频计数', org: '家长自录', note: 'VGB 加量第 6 天串数明显减少' },
          { metricKey: 'DAILY_SPASM_CLUSTERS', date: '2026-09-03', value: 0, unit: '串/d', carePhase: '14天一线窗口期', method: '家庭视频计数', org: '小儿神经科', note: '第 14 天起肉眼痉挛归零' },
          { metricKey: 'DAILY_SPASM_CLUSTERS', date: '2026-10-18', value: 0, unit: '串/d', carePhase: '氨己烯酸维持期', method: '家庭视频计数', org: '家长自录', note: '连续无痉挛 45 天' },
          { metricKey: 'DAILY_SPASM_CLUSTERS', date: '2026-11-24', value: 0, unit: '串/d', carePhase: '氨己烯酸维持期', method: '家庭视频计数', org: '家长自录', note: '连续无痉挛 82 天' },

          { metricKey: 'BASED_EEG_SCORE', date: '2026-08-19', value: 5, unit: '分', carePhase: '基线评估期', method: '清醒+睡眠V-EEG(2021 BASED)', org: '神经电生理室', note: '不对称性典型高度失律' },
          { metricKey: 'BASED_EEG_SCORE', date: '2026-09-03', value: 3, unit: '分', carePhase: '14天一线窗口期', method: '清醒+睡眠V-EEG(2021 BASED)', org: '神经电生理室', note: '高度失律消退，残余多灶棘慢波' },
          { metricKey: 'BASED_EEG_SCORE', date: '2026-10-18', value: 2, unit: '分', carePhase: '氨己烯酸维持期', method: '清醒+睡眠V-EEG(2021 BASED)', org: '神经电生理室', note: '背景改善，符合电-临床缓解参考' },

          { metricKey: 'SYSTOLIC_BP', date: '2026-08-20', value: 84, unit: 'mmHg', carePhase: '基线评估期', method: '婴儿袖带血压', org: '儿科病房', note: '安静睡眠测量' },
          { metricKey: 'SYSTOLIC_BP', date: '2026-09-05', value: 98, unit: 'mmHg', carePhase: '激素强化期', method: '婴儿袖带血压', org: '门诊复测', note: '泼尼松龙期轻度偏高，仍在 105 以下' },
          { metricKey: 'SYSTOLIC_BP', date: '2026-10-18', value: 86, unit: 'mmHg', carePhase: '氨己烯酸维持期', method: '婴儿袖带血压', org: '儿保门诊', note: '停激素后恢复基线' },
          { metricKey: 'SYSTOLIC_BP', date: '2026-11-22', value: 88, unit: 'mmHg', carePhase: '氨己烯酸维持期', method: '婴儿袖带血压', org: '门诊复测', note: '平稳' },

          { metricKey: 'FASTING_GLUCOSE', date: '2026-08-20', value: 4.4, unit: 'mmol/L', carePhase: '基线评估期', method: '静脉空腹血糖', org: '检验科', note: '正常' },
          { metricKey: 'FASTING_GLUCOSE', date: '2026-09-05', value: 5.5, unit: 'mmol/L', carePhase: '激素强化期', method: '静脉空腹血糖', org: '检验科', note: '泼尼松龙期正常窗内' },
          { metricKey: 'FASTING_GLUCOSE', date: '2026-11-22', value: 4.6, unit: 'mmol/L', carePhase: '氨己烯酸维持期', method: '静脉空腹血糖', org: '检验科', note: '平稳' },

          { metricKey: 'SERUM_POTASSIUM', date: '2026-08-20', value: 4.40, unit: 'mmol/L', carePhase: '基线评估期', method: '电解质', org: '检验科', note: '正常' },
          { metricKey: 'SERUM_POTASSIUM', date: '2026-09-05', value: 3.85, unit: 'mmol/L', carePhase: '激素强化期', method: '电解质', org: '检验科', note: '轻度回落仍在正常窗' },
          { metricKey: 'SERUM_POTASSIUM', date: '2026-11-22', value: 4.30, unit: 'mmol/L', carePhase: '氨己烯酸维持期', method: '电解质', org: '检验科', note: '平稳' },

          { metricKey: 'VGB_DAILY_DOSE', date: '2026-08-20', value: 400, unit: 'mg/d', carePhase: '14天一线窗口期', method: '医嘱剂量', org: '小儿神经科', note: '起始 50 mg/kg/d' },
          { metricKey: 'VGB_DAILY_DOSE', date: '2026-08-24', value: 1000, unit: 'mg/d', carePhase: '14天一线窗口期', method: '医嘱剂量', org: '小儿神经科', note: '目标 125 mg/kg/d' },
          { metricKey: 'VGB_DAILY_DOSE', date: '2026-11-22', value: 1000, unit: 'mg/d', carePhase: '氨己烯酸维持期', method: '医嘱剂量', org: '小儿神经科', note: '累计 3.2 个月，ERG 正常' },

          { metricKey: 'ASM_TROUGH_LEVEL', date: '2026-09-25', value: 16.8, unit: 'μg/mL', carePhase: '氨己烯酸维持期', method: 'LC-MS/MS(左乙拉西坦)', org: '临床药学室', note: '清晨服药前谷浓度' },
          { metricKey: 'ASM_TROUGH_LEVEL', date: '2026-11-22', value: 18.5, unit: 'μg/mL', carePhase: '氨己烯酸维持期', method: 'LC-MS/MS(左乙拉西坦)', org: '临床药学室', note: '参考窗 12–46 μg/mL 内' },

          { metricKey: 'DEV_DQ_SCORE', date: '2026-08-22', value: 62, unit: '分', carePhase: '基线评估期', method: 'Gesell发育量表', org: '小儿康复科', note: '起病期逗笑与翻身短暂倒退' },
          { metricKey: 'DEV_DQ_SCORE', date: '2026-10-18', value: 70, unit: '分', carePhase: '氨己烯酸维持期', method: 'Gesell发育量表', org: '小儿康复科', note: '恢复主动追视与咯咯笑' },
          { metricKey: 'DEV_DQ_SCORE', date: '2026-11-22', value: 78, unit: '分', carePhase: '氨己烯酸维持期', method: 'Gesell发育量表', org: '小儿康复科', note: '已可稳定独坐并双手抓握换手' }
        ],
        spasmClusterLogs: [
          { loggedOn: '2026-08-19', clusterCount: 6, spasmsPerCluster: 20, wakeTimingNote: '晨起刚醒及午睡醒来', semiologyNote: '屈曲点头+双臂抱球，发作后哭闹', videoFileRef: '2026-08-19-wake-cluster.mp4', emergencyFlag: false, note: '已交主治医生确认' },
          { loggedOn: '2026-09-03', clusterCount: 0, spasmsPerCluster: 0, wakeTimingNote: '全天觉醒及睡眠过渡期', semiologyNote: '未见点头或眼上翻动作', videoFileRef: '', emergencyFlag: false, note: '第 14 天达临床无痉挛' },
          { loggedOn: '2026-11-24', clusterCount: 0, spasmsPerCluster: 0, wakeTimingNote: '全天观察平稳', semiologyNote: '无成串痉挛，精神状态佳', videoFileRef: '', emergencyFlag: false, note: '连续无痉挛 82 天' }
        ],
        acthSteroidSafetyLogs: [
          { loggedOn: '2026-09-05', bpSystolicMmhg: 98, bpDiastolicMmhg: 58, fastingGlucoseMmol: 5.5, serumPotassiumMmol: 3.85, steroidRegimenText: '泼尼松龙 40 mg/d 强化第 10 天', infectionWatchFlag: false, vaccineHoldFlag: true, cardiacGiNote: '心超正常，大便潜血阴性，已常规补充维 D/钙', org: '小儿神经科', note: '无发热/呼吸急促，严禁接种活疫苗' },
          { loggedOn: '2026-11-22', bpSystolicMmhg: 88, bpDiastolicMmhg: 52, fastingGlucoseMmol: 4.6, serumPotassiumMmol: 4.30, steroidRegimenText: '已停用激素满 2 个月', infectionWatchFlag: false, vaccineHoldFlag: true, cardiacGiNote: '拟停激素满 3 个月（12 月底）后评估恢复减毒活疫苗', org: '小儿神经科', note: '四防指标全部平稳' }
        ],
        vigabatrinVisionLogs: [
          { assessedOn: '2026-08-22', vgbDailyDoseMg: 800, weightKg: 7.4, cumulativeMonths: 0.1, ergVisualNote: '基线小儿眼科眼底及 30Hz 闪烁 ERG 正常', mriT2BasalNote: '基线 3.0T MRI 基底节/丘脑信号正常', movementSleepNote: '初期轻度嗜睡，3 天后适应', org: '小儿眼科', note: '建档基线留存' },
          { assessedOn: '2026-11-18', vgbDailyDoseMg: 1000, weightKg: 8.0, cumulativeMonths: 3.2, ergVisualNote: '3 个月复查闪光 ERG 振幅正常，日常追视左右侧玩具敏捷无撞物', mriT2BasalNote: '头颅 MRI T2/DWI 双侧丘脑与苍白球未见 VABAM 高信号', movementSleepNote: '无震颤或肌张力障碍', org: '小儿眼科 / 影像科', note: '满 6 个月时再次复评 ERG 并讨论减停时机' }
        ],
        devMilestoneLogs: [
          { loggedOn: '2026-08-22', scaleKind: 'gesell', dqScore: 62, eyeContactNote: '起病期眼神略呆滞，逗笑减少', grossMotorNote: '原本会翻身，起病后短暂退步', rehabPlanNote: '待痉挛控制后启动居家视觉追视与俯卧抬头训练', org: '小儿康复科', note: '基线评估' },
          { loggedOn: '2026-11-22', scaleKind: 'gesell', dqScore: 78, eyeContactNote: '追视灵动，主动与父母互动咯咯笑', grossMotorNote: '可稳坐 5 分钟以上，双手准确抓握并换手', rehabPlanNote: '每周 2 次康复指导 + 居家感统与大运动练习', org: '小儿康复科', note: '较基线提升 16 分' }
        ],
        meds: [
          { name: '氨己烯酸散（Vigabatrin / 喜保宁）', schedule: '500 mg 早晚各 1 次（总 1000 mg/d，约 125 mg/kg/d）温水冲服', since: '2026-08-20', note: 'TSC2 一线首选；定期查 ERG 与 MRI' },
          { name: '左乙拉西坦口服溶液', schedule: '120 mg 早晚各 1 次（约 30 mg/kg/d）', since: '2026-09-05', note: '伴随抗癫痫维持，谷浓度 18.5 μg/mL' }
        ],
        visitPrep: [
          { kind: 'question', content: '氨己烯酸累计已服满 3.2 个月且连续 82 天无痉挛、BASED 降至 2 分，请问满 6 个月复查 V-EEG 与 ERG 后是否可以开始缓慢减停以减少视网膜累积暴露？', sourceRef: 'VGB_DAILY_DOSE / BASED_EEG_SCORE', addedOn: '2026-11-24' },
          { kind: 'question', content: '泼尼松龙已于 9 月 25 日减停，满 3 个月（12 月 25 日）后哪些减毒活疫苗（如麻腮风）可以安全补种？', sourceRef: '活疫苗禁忌防线', addedOn: '2026-11-24' },
          { kind: 'checklist', content: '携带本次 3.0T 头颅 MRI 光盘、3 个月闪光 ERG 报告及 Gesell 发育商（78 分）评估单', sourceRef: '复查资料核对', addedOn: '2026-11-25' }
        ],
        feelings: [
          { kind: 'spasm_anxiety', date: '2026-11-20', topic: '每次宝宝刚睡醒伸懒腰还是会紧张', body: '虽然已经快三个月没有点头抱球了，但每天早上安安刚睁眼动一下，我还是会心跳加速忍不住拿手机录下来。写在这里给自己减压，不放进复诊单。', author: '妈妈', private: true }
        ],
        reports: [
          { key: 'rep-wes-tsc2', title: '家系全外显子组测序（Trio-WES）基因报告', kind: '基因与病因报告', date: '2026-08-24', sourceState: '原件已登记', finding: '检出 TSC2 基因 c.2714G>A (p.Arg905Gln) 新生致病性杂合变异，符合结节性硬化症分子病因。' },
          { key: 'rep-veeg-1018', title: '4 小时清醒+睡眠视频脑电图（V-EEG）复查报告', kind: 'V-EEG(2021 BASED)', date: '2026-10-18', sourceState: '原件已登记', finding: '全程未见临床痉挛发作，睡眠期高度失律消失，2021 BASED 脑电图评分 2 分（较基线 5 分显著改善）。' },
          { key: 'rep-erg-1118', title: '小儿眼科眼底与 30Hz 闪烁视网膜电图（ERG）报告', kind: '氨己烯酸眼科随访', date: '2026-11-18', sourceState: '原件已登记', finding: 'VGB 用药满 3 个月双眼眼底及闪烁 ERG 波形振幅均在正常范围，建议满 6 个月复查。' }
        ],
        docs: [
          { name: '安安-Trio-WES-TSC2基因报告.pdf', type: '基因报告', date: '2026-08-24', state: '已核对' },
          { name: '安安-4小时睡眠V-EEG-BASED2分.pdf', type: '脑电图报告', date: '2026-10-18', state: '已核对' },
          { name: '安安-3个月眼科ERG与MRI随访.pdf', type: '安全随访报告', date: '2026-11-18', state: '已登记' }
        ],
        hospitals: [
          { name: '某儿童医学中心', dept: '小儿神经内科 / 癫痫中心', contact: '每 4–8 周门诊随访，V-EEG 预约窗口 2 楼' },
          { name: '某儿童医学中心', dept: '小儿眼科 / 神经康复科', contact: '每 3 个月复查闪光 ERG；每周 2 次康复评估' }
        ],
        savedTrials: [
          { nctId: 'NCT03347526', isSaved: true, tierLabel: '部分对得上', matchedCount: 2, checkedCount: 2, unknownCount: 1, userTrackState: '准备问', savedOn: '2026-11-25' }
        ]
      },
      {
        id: 'demo-west-hie-acth',
        name: '辰辰（10 月龄 · 演示）',
        ageYears: 1,
        ageGroup: 'infant',
        meta: '10 月龄男婴 · 围产期 HIE 脑损伤 · ACTH 转口服泼尼松减停 + 生酮饮食准备期',
        headline: '5.5 月龄起病 West 综合征（围产期重度 HIE + STXBP1 待验证）· ACTH 冲击期曾现一过性高血压 116 mmHg 与低血钾 3.2 mmol/L 经补钾已回稳，痉挛由 9 串/d 降至 1 串/d，拟启动 3:1 生酮饮食',
        anchorLabel: 'ACTH 静脉冲击启动',
        anchorDate: '2026-10-15',
        actionPlan: '1) 口服醋酸泼尼松当前 15 mg/d，严格按每周减量表阶梯减停，严禁私自骤停；2) 每日早晚安静时监测血压并每周复查电解质/空腹血糖；3) 激素期及停药后 3 个月内严禁接种任何减毒活疫苗，若呼吸急促/吃奶骤减/萎靡即便不发烧亦须立即急诊；4) 12 月初于小儿神经+临床营养联合门诊完成血尿串联质谱复核后启动 3:1 经典生酮饮食。',
        dashKeys: ['DAILY_SPASM_CLUSTERS', 'BASED_EEG_SCORE', 'SYSTOLIC_BP', 'SERUM_POTASSIUM'],
        genetics: [
          {
            specimenDate: '2026-10-12',
            etiologyCategory: 'acquired_hie',
            geneVariantText: '围产期重度缺氧缺血性脑病（HIE）后结构性脑损伤；外院 panel 检出 STXBP1 意义未明变异（待父母 Sanger 验证，原话照录）',
            sequencingMethodText: '新生儿亚低温病史 + 3.0T 头颅 MRI + 癫痫基因 Panel + 血尿串联质谱（排除脂肪酸氧化障碍，为生酮饮食前置核对）',
            onsetAgeMonths: 5.5,
            leadTimeDays: 18,
            spasmSemiologyText: '混合型（刚醒及困倦时点头伴上肢伸展外展，高峰期每日 9 串，每串 10–18 下）',
            neurocutaneous: {
              skinSpots: '皮肤未见色素脱失斑或牛奶咖啡斑',
              cardiac: 'ACTH 第 14 天复查心脏超声：室间隔轻度增厚临界值，停 ACTH 后复查已回落',
              brainTubers: '双侧基底节、丘脑及顶枕叶 HIE 软化灶（非 TSC 结节）'
            },
            metabolicB6: {
              b6Trial: '初诊静滴维生素 B6 试验 3 天无显著痉挛减少',
              tandemMs: '血尿串联质谱正常，已排除肉碱缺乏与脂肪酸 β-氧化障碍（满足生酮饮食代谢安全前提）'
            },
            vaccineGuard: {
              liveVaccineHold: true,
              note: '当前仍处于口服泼尼松阶梯减停期，严禁接种卡介苗/麻腮风/水痘/轮状病毒等一切减毒活疫苗'
            },
            geneticsOrg: '某省儿童医院小儿神经科',
            reportRef: 'MRI-HIE-2026-1012'
          }
        ],
        eegMriAssessments: [
          {
            assessedOn: '2026-10-14',
            modality: 'veeg_sleep',
            basedScore: 5,
            hypsarrhythmiaFlag: true,
            sleepRecordedFlag: true,
            mriVabamFlag: false,
            reportNoteVerbatim: '清醒+睡眠视频脑电图：监测到 4 串混合型痉挛发作，发作间期呈广泛性典型高度失律（波幅 >300 μV），2021 BASED 评分 5 分。',
            scanOrg: '某省儿童医院脑电图中心',
            note: 'ACTH 治疗前基线'
          },
          {
            assessedOn: '2026-10-29',
            modality: 'veeg_sleep',
            basedScore: 4,
            hypsarrhythmiaFlag: true,
            sleepRecordedFlag: true,
            mriVabamFlag: false,
            reportNoteVerbatim: 'ACTH 第 14 天复查 V-EEG：痉挛串数较前减少过半，睡眠期仍见局灶性高波幅棘慢波背景，BASED 评分 4 分，医生决定加用氨己烯酸联合强化。',
            scanOrg: '某省儿童医院脑电图中心',
            note: '14 天评估窗及时加用 VGB'
          },
          {
            assessedOn: '2026-11-20',
            modality: 'veeg_sleep',
            basedScore: 3,
            hypsarrhythmiaFlag: false,
            sleepRecordedFlag: true,
            mriVabamFlag: false,
            reportNoteVerbatim: '泼尼松减停期复查 V-EEG：典型高度失律消失，枕顶区仍见中度多灶放电，BASED 评分 3 分；临床残余每日 1 串轻度点头。',
            scanOrg: '某省儿童医院脑电图中心',
            note: '评估启动生酮饮食清除残余痉挛'
          }
        ],
        treatments: [
          {
            courseKind: 'acth',
            title: '天然 ACTH 静脉冲击（28天）',
            regimenText: '天然注射用 ACTH 2.0 IU/kg/d 静脉滴注（≥6h）14 天后半量维持至 28 天；同步口服补钾、护胃及每日测血压',
            startDate: '2026-10-15',
            endDate: '2026-11-11',
            sessionCount: 28,
            cycleCount: 1,
            cumulativeNote: '第 10 天出现一过性高血压 116 mmHg 与血钾 3.2 mmol/L，经限钠补钾后回稳',
            statusText: '已完成',
            org: '某省儿童医院神经病房'
          },
          {
            courseKind: 'prednisolone',
            title: '口服泼尼松阶梯减停',
            regimenText: '序贯醋酸泼尼松 20 mg/d → 当前 15 mg/d，按医嘱每 5–7 天递减，严禁骤停防肾上腺危象',
            startDate: '2026-11-12',
            endDate: null,
            sessionCount: 15,
            cycleCount: 1,
            cumulativeNote: '激素免疫抑制期严禁接种减毒活疫苗',
            statusText: '阶梯减停中',
            org: '某省儿童医院神经门诊'
          },
          {
            courseKind: 'vigabatrin',
            title: '氨己烯酸联合强化（850 mg/d）',
            regimenText: '第 14 天 V-EEG 仍 BASED 4 分时加用氨己烯酸，滴定至 850 mg/d（体重 8.5 kg，100 mg/kg/d）',
            startDate: '2026-10-30',
            endDate: null,
            sessionCount: 27,
            cycleCount: 1,
            cumulativeNote: '已预约用药满 3 个月复查眼科 ERG 与头颅 MRI',
            statusText: '进行中',
            org: '某省儿童医院神经门诊'
          },
          {
            courseKind: 'ketogenic_diet',
            title: '3:1 经典生酮饮食（计划启动）',
            regimenText: '血尿串联质谱已排除脂肪酸氧化障碍，计划 12 月初由临床营养科指导配制 3:1 生酮配方奶，维持血酮 2.0–4.0 mmol/L、血糖 ≥3.5 mmol/L',
            startDate: '2026-12-02',
            endDate: null,
            sessionCount: null,
            cycleCount: null,
            cumulativeNote: '争取彻底清除每日 1 串残余痉挛',
            statusText: '计划中',
            org: '小儿神经与临床营养联合门诊'
          }
        ],
        labs: [
          { metricKey: 'DAILY_SPASM_CLUSTERS', date: '2026-10-14', value: 9, unit: '串/d', carePhase: '基线评估期', method: '家庭视频计数', org: '家长自录', note: '高峰期每日 9 串' },
          { metricKey: 'DAILY_SPASM_CLUSTERS', date: '2026-10-29', value: 4, unit: '串/d', carePhase: 'ACTH冲击期', method: '家庭视频计数', org: '神经病房', note: '第 14 天减少过半，加用 VGB' },
          { metricKey: 'DAILY_SPASM_CLUSTERS', date: '2026-11-12', value: 2, unit: '串/d', carePhase: '激素阶梯减停期', method: '家庭视频计数', org: '家长自录', note: '转为晨起轻度点头' },
          { metricKey: 'DAILY_SPASM_CLUSTERS', date: '2026-11-24', value: 1, unit: '串/d', carePhase: '激素阶梯减停期', method: '家庭视频计数', org: '家长自录', note: '残余每日 1 串，筹备生酮饮食' },

          { metricKey: 'BASED_EEG_SCORE', date: '2026-10-14', value: 5, unit: '分', carePhase: '基线评估期', method: '清醒+睡眠V-EEG(2021 BASED)', org: '脑电图中心', note: '典型高度失律' },
          { metricKey: 'BASED_EEG_SCORE', date: '2026-10-29', value: 4, unit: '分', carePhase: 'ACTH冲击期', method: '清醒+睡眠V-EEG(2021 BASED)', org: '脑电图中心', note: '第 14 天评估加用 VGB' },
          { metricKey: 'BASED_EEG_SCORE', date: '2026-11-20', value: 3, unit: '分', carePhase: '激素阶梯减停期', method: '清醒+睡眠V-EEG(2021 BASED)', org: '脑电图中心', note: '典型高度失律消失，仍见多灶放电' },

          { metricKey: 'SYSTOLIC_BP', date: '2026-10-14', value: 86, unit: 'mmHg', carePhase: '基线评估期', method: '婴儿袖带血压', org: '神经病房', note: 'ACTH 前基线' },
          { metricKey: 'SYSTOLIC_BP', date: '2026-10-25', value: 116, unit: 'mmHg', carePhase: 'ACTH冲击期', method: '婴儿袖带血压', org: '神经病房', note: 'ACTH 第 10 天一过性高血压预警，予限钠及监护' },
          { metricKey: 'SYSTOLIC_BP', date: '2026-11-10', value: 102, unit: 'mmHg', carePhase: 'ACTH冲击期', method: '婴儿袖带血压', org: '神经病房', note: '减量后逐步回落' },
          { metricKey: 'SYSTOLIC_BP', date: '2026-11-23', value: 96, unit: 'mmHg', carePhase: '激素阶梯减停期', method: '婴儿袖带血压', org: '门诊复测', note: '已回归安全参考窗' },

          { metricKey: 'FASTING_GLUCOSE', date: '2026-10-14', value: 4.5, unit: 'mmol/L', carePhase: '基线评估期', method: '静脉空腹血糖', org: '检验科', note: '正常' },
          { metricKey: 'FASTING_GLUCOSE', date: '2026-10-25', value: 6.1, unit: 'mmol/L', carePhase: 'ACTH冲击期', method: '静脉空腹血糖', org: '检验科', note: '激素期临界偏高，尿糖阴性' },
          { metricKey: 'FASTING_GLUCOSE', date: '2026-11-23', value: 4.9, unit: 'mmol/L', carePhase: '激素阶梯减停期', method: '静脉空腹血糖', org: '检验科', note: '平稳，生酮前基线正常' },

          { metricKey: 'SERUM_POTASSIUM', date: '2026-10-14', value: 4.20, unit: 'mmol/L', carePhase: '基线评估期', method: '电解质', org: '检验科', note: '正常' },
          { metricKey: 'SERUM_POTASSIUM', date: '2026-10-25', value: 3.20, unit: 'mmol/L', carePhase: 'ACTH冲击期', method: '电解质', org: '检验科', note: 'ACTH 促排钾致低钾预警，立即按医嘱口服氯化钾' },
          { metricKey: 'SERUM_POTASSIUM', date: '2026-11-05', value: 3.80, unit: 'mmol/L', carePhase: 'ACTH冲击期', method: '电解质', org: '检验科', note: '补钾后恢复正常' },
          { metricKey: 'SERUM_POTASSIUM', date: '2026-11-23', value: 4.00, unit: 'mmol/L', carePhase: '激素阶梯减停期', method: '电解质', org: '检验科', note: '平稳' },

          { metricKey: 'VGB_DAILY_DOSE', date: '2026-10-30', value: 425, unit: 'mg/d', carePhase: 'ACTH冲击期', method: '医嘱剂量', org: '小儿神经科', note: '联合加用起始 50 mg/kg/d' },
          { metricKey: 'VGB_DAILY_DOSE', date: '2026-11-05', value: 850, unit: 'mg/d', carePhase: '激素阶梯减停期', method: '医嘱剂量', org: '小儿神经科', note: '维持 100 mg/kg/d' },

          { metricKey: 'ASM_TROUGH_LEVEL', date: '2026-11-20', value: 68.0, unit: 'μg/mL', carePhase: '激素阶梯减停期', method: '丙戊酸钠谷浓度', org: '检验科', note: '参考窗 50–100；同步复查肝功与血氨均正常' },

          { metricKey: 'DEV_DQ_SCORE', date: '2026-10-14', value: 48, unit: '分', carePhase: '基线评估期', method: 'Gesell发育量表', org: '小儿康复科', note: '尚不能独坐，追视弱' },
          { metricKey: 'DEV_DQ_SCORE', date: '2026-11-22', value: 55, unit: '分', carePhase: '激素阶梯减停期', method: 'Gesell发育量表', org: '小儿康复科', note: '眼神交流增多，扶坐稳度改善' }
        ],
        spasmClusterLogs: [
          { loggedOn: '2026-10-14', clusterCount: 9, spasmsPerCluster: 16, wakeTimingNote: '每次小睡醒来均成串发作', semiologyNote: '点头伴双上肢外展伸展', videoFileRef: '2026-10-14-baseline.mp4', emergencyFlag: false, note: '住院启动 ACTH' },
          { loggedOn: '2026-11-24', clusterCount: 1, spasmsPerCluster: 6, wakeTimingNote: '仅清晨醒后 1 串轻度点头', semiologyNote: '幅度较前明显减轻', videoFileRef: '2026-11-24-morning.mp4', emergencyFlag: false, note: '拟结合生酮饮食争取清零' }
        ],
        acthSteroidSafetyLogs: [
          { loggedOn: '2026-10-25', bpSystolicMmhg: 116, bpDiastolicMmhg: 68, fastingGlucoseMmol: 6.1, serumPotassiumMmol: 3.20, steroidRegimenText: 'ACTH 2.0 IU/kg/d 静滴第 10 天', infectionWatchFlag: false, vaccineHoldFlag: true, cardiacGiNote: '出现低钾 3.2 与高血压 116 mmHg，遵医嘱口服 10% 氯化钾补钾并限钠监测', org: '神经病房', note: '严密心电与血压监护' },
          { loggedOn: '2026-11-23', bpSystolicMmhg: 96, bpDiastolicMmhg: 58, fastingGlucoseMmol: 4.9, serumPotassiumMmol: 4.00, steroidRegimenText: '口服泼尼松 15 mg/d 阶梯减停中', infectionWatchFlag: false, vaccineHoldFlag: true, cardiacGiNote: '心超复查室间隔已回落，继续严防无热感染与禁活疫苗', org: '小儿神经门诊', note: '平稳' }
        ],
        vigabatrinVisionLogs: [
          { assessedOn: '2026-11-05', vgbDailyDoseMg: 850, weightKg: 8.5, cumulativeMonths: 0.2, ergVisualNote: '已建眼科基线，眼底正常，预约 2027-02 复查闪光 ERG', mriT2BasalNote: '已预约用药满 3 个月复查 MRI 基底节 T2/DWI', movementSleepNote: '无新发震颤或异常嗜睡', org: '小儿眼科', note: '按体重 100 mg/kg/d 维持' }
        ],
        devMilestoneLogs: [
          { loggedOn: '2026-10-14', scaleKind: 'gesell', dqScore: 48, eyeContactNote: '追视短暂，少笑', grossMotorNote: '竖头略晃，不能独坐', rehabPlanNote: '住院期以控制痉挛为主', org: '小儿康复科', note: '基线评估' },
          { loggedOn: '2026-11-22', scaleKind: 'gesell', dqScore: 55, eyeContactNote: '开始回应父母呼唤并露出笑容', grossMotorNote: '竖头稳，扶腰可坐片刻', rehabPlanNote: '已排期 12 月起每周 3 次 PT/OT 康复', org: '小儿康复科', note: '初步抬头追赶' }
        ],
        meds: [
          { name: '醋酸泼尼松片', schedule: '15 mg/d 分次口服（严格按医嘱每周阶梯递减，严禁骤停）', since: '2026-11-12', note: '同期禁打减毒活疫苗' },
          { name: '氨己烯酸散（Vigabatrin）', schedule: '425 mg 早晚各 1 次（总 850 mg/d）', since: '2026-10-30', note: '联合激素强化' },
          { name: '丙戊酸钠口服溶液', schedule: '按医嘱维持，谷浓度 68.0 μg/mL', since: '2026-10-20', note: '定期复查肝功与血氨' }
        ],
        visitPrep: [
          { kind: 'question', content: '目前泼尼松减至 15 mg/d 且每日仍残余 1 串轻度痉挛，12 月初启动 3:1 生酮饮食时，激素减停节奏和生酮启动期低血糖监测（<3.3 mmol/L）如何衔接？', sourceRef: 'DAILY_SPASM_CLUSTERS / FASTING_GLUCOSE', addedOn: '2026-11-24' },
          { kind: 'question', content: '丙戊酸钠与生酮饮食联合使用期间，肝功、血氨与血酮（2.0–4.0 mmol/L）多久复查一次？', sourceRef: 'ASM_TROUGH_LEVEL / 生酮饮食安全', addedOn: '2026-11-25' }
        ],
        feelings: [
          { kind: 'dev_worry', date: '2026-11-21', topic: '激素期夜里反复哭闹的疲惫', body: '打 ACTH 和吃泼尼松这段时间辰辰晚上很难睡稳，血压飙到 116 那天全家都吓坏了。好在血钾和血压都稳住了，盼着生酮饮食能把最后这一串痉挛也清掉。', author: '爸爸', private: true }
        ],
        reports: [
          { key: 'rep-hie-mri', title: '3.0T 头颅 MRI（HIE 软化灶与基底节评估）', kind: '头颅 MRI 报告', date: '2026-10-12', sourceState: '原件已登记', finding: '双侧基底节、丘脑及顶枕叶可见围产期缺氧缺血性脑病（HIE）陈旧性软化灶。' },
          { key: 'rep-veeg-1120', title: '泼尼松减停期 4 小时 V-EEG 复查报告', kind: 'V-EEG(2021 BASED)', date: '2026-11-20', sourceState: '原件已登记', finding: '典型高度失律消失，双侧顶枕区仍见多灶棘慢波，2021 BASED 评分 3 分（较基线 5 分下降）。' }
        ],
        docs: [
          { name: '辰辰-ACTH28天出院小结与减量表.pdf', type: '出院小结', date: '2026-11-11', state: '已核对' },
          { name: '辰辰-血尿串联质谱生酮前筛查.pdf', type: '代谢报告', date: '2026-11-18', state: '已核对' }
        ],
        hospitals: [
          { name: '某省儿童医院', dept: '小儿神经内科 / 癫痫病房', contact: '每周三上午复诊，急诊绿色通道 1 楼' },
          { name: '某省儿童医院', dept: '临床营养科（生酮饮食门诊）', contact: '已预约 2026-12-02 生酮配方奶启动指导' }
        ],
        savedTrials: [
          { nctId: 'NCT00968136', isSaved: true, tierLabel: '部分对得上', matchedCount: 2, checkedCount: 2, unknownCount: 1, userTrackState: '准备问', savedOn: '2026-11-25' }
        ]
      }
    ],
    TRIAL_SAMPLES: [
      {
        nctId: 'NCT03347526',
        title: 'A Novel Approach to Infantile Spasms',
        fullTitle: 'A Novel Approach to Infantile Spasms: Combined Cosyntropin Injectable Suspension, 1 mg/mL and Vigabatrin Induction Therapy',
        conditions: ['Infantile Spasm'],
        interventions: ['Cosyntropin Injectable Suspension, 1 mg/mL', 'Cosyntropin Injectable Suspension 1 MG/ML + vigabatrin', 'Vigabatrin'],
        phases: ['PHASE3'],
        studyType: '干预性研究',
        rawStudyType: 'INTERVENTIONAL',
        overallStatus: 'SUSPENDED',
        statusNote: '未核实，以官方登记页与主诊医生为准 · 快照 2026-11-26',
        hasChinaSite: false,
        healthyVolunteers: false,
        sourceUrl: 'https://clinicaltrials.gov/study/NCT03347526',
        snapshotDate: '2026-11-26',
        isWestSpecific: true
      },
      {
        nctId: 'NCT00968136',
        title: 'Short-term Ketogenic Diet as Compared With Conventional Long-term Trial in Refractory Infantile Spasms: A Randomized, Controlled Study',
        fullTitle: 'Short-term Ketogenic Diet as Compared With Conventional Long-term Trial in Refractory Infantile Spasms: A Randomized, Controlled Study',
        conditions: ['Infantile Spasms'],
        interventions: ['Ketogenic Diet'],
        phases: [],
        studyType: '观察性研究',
        rawStudyType: 'OBSERVATIONAL',
        overallStatus: 'COMPLETED',
        statusNote: '未核实，以官方登记页与主诊医生为准 · 快照 2026-11-26',
        hasChinaSite: false,
        healthyVolunteers: false,
        sourceUrl: 'https://clinicaltrials.gov/study/NCT00968136',
        snapshotDate: '2026-11-26',
        isWestSpecific: true
      },
      {
        nctId: 'NCT02299115',
        title: 'Prednisolone Versus Vigabatrin in the First-line Treatment of Infantile Spasms',
        fullTitle: 'Prednisolone vs. Vigabatrin in the First-line Treatment of Infantile Spasms',
        conditions: ['Infantile Spasms'],
        interventions: ['Prednisolone', 'Vigabatrin'],
        phases: ['PHASE3'],
        studyType: '干预性研究',
        rawStudyType: 'INTERVENTIONAL',
        overallStatus: 'WITHDRAWN',
        statusNote: '未核实，以官方登记页与主诊医生为准 · 快照 2026-11-26',
        hasChinaSite: false,
        healthyVolunteers: false,
        sourceUrl: 'https://clinicaltrials.gov/study/NCT02299115',
        snapshotDate: '2026-11-26',
        isWestSpecific: true
      },
      {
        nctId: 'NCT01367964',
        title: 'Prevention of West Syndrome With Low-dose Adrenocorticotropin Hormone (ACTH)',
        fullTitle: 'Early Treatment of Infants at High Risk of Developing West Syndrome With Low-dose Adrenocorticotropin Hormone (ACTH)',
        conditions: ['West Syndrome'],
        interventions: ['adrenocorticotropin hormone'],
        phases: ['NA'],
        studyType: '干预性研究',
        rawStudyType: 'INTERVENTIONAL',
        overallStatus: 'TERMINATED',
        statusNote: '未核实，以官方登记页与主诊医生为准 · 快照 2026-11-26',
        hasChinaSite: false,
        healthyVolunteers: false,
        sourceUrl: 'https://clinicaltrials.gov/study/NCT01367964',
        snapshotDate: '2026-11-26',
        isWestSpecific: true
      },
      {
        nctId: 'NCT06201897',
        title: 'Cortical Excitability in West Syndrome Using Transcranial Magnetic Stimulation',
        fullTitle: 'Comparison of Pre- and Post- Therapy Real Time Cortical Excitability in West Syndrome Using Transcranial Magnetic Stimulation: A Longitudinal Cohort Study',
        conditions: ['West Syndrome'],
        interventions: ['ACTH/Oral Steroids'],
        phases: ['PHASE2', 'PHASE3'],
        studyType: '干预性研究',
        rawStudyType: 'INTERVENTIONAL',
        overallStatus: 'UNKNOWN',
        statusNote: '未核实，以官方登记页与主诊医生为准 · 快照 2026-11-26',
        hasChinaSite: false,
        healthyVolunteers: false,
        sourceUrl: 'https://clinicaltrials.gov/study/NCT06201897',
        snapshotDate: '2026-11-26',
        isWestSpecific: true
      },
      {
        nctId: 'NCT01723787',
        title: 'Genetic Studies in Patients and Families With Infantile Spasms',
        fullTitle: 'Genetic Studies in Patients and Families With Infantile Spasms',
        conditions: ['Infantile Spasms'],
        interventions: [],
        phases: [],
        studyType: '观察性研究',
        rawStudyType: 'OBSERVATIONAL',
        overallStatus: 'COMPLETED',
        statusNote: '未核实，以官方登记页与主诊医生为准 · 快照 2026-11-26',
        hasChinaSite: false,
        healthyVolunteers: false,
        sourceUrl: 'https://clinicaltrials.gov/study/NCT01723787',
        snapshotDate: '2026-11-26',
        isWestSpecific: true
      },
      {
        nctId: 'NCT06700811',
        title: 'Ketogenic Diet for Prevention of Epileptic Spasms in Infantile Onset Genetic Epilepsies',
        fullTitle: 'Phase 1 Study of Ketogenic Diet for Prevention of Epileptic Spasms in Infantile Onset Genetic Epilepsies',
        conditions: ['Developmental and Epileptic Encephalopathies', 'Epileptic Spasms', 'Genetic Epilepsy', 'Neonatal and Infant Epilepsy'],
        interventions: ['Ketogenic diet'],
        phases: ['PHASE1'],
        studyType: '干预性研究',
        rawStudyType: 'INTERVENTIONAL',
        overallStatus: 'TERMINATED',
        statusNote: '未核实，以官方登记页与主诊医生为准 · 快照 2026-11-26',
        hasChinaSite: false,
        healthyVolunteers: false,
        sourceUrl: 'https://clinicaltrials.gov/study/NCT06700811',
        snapshotDate: '2026-11-26',
        isWestSpecific: true
      },
      {
        nctId: 'NCT04485104',
        title: 'Assessment of Adjunctive Cannabidiol Oral Solution (GWP42003-P) in Children With Tuberous Sclerosis Complex (TSC), Dravet Syndrome (DS), or Lennox-Gastaut Syndrome (LGS)',
        fullTitle: 'An Open-label, Single-arm Study to Assess the Safety, Pharmacokinetics, and Efficacy of Adjunctive Cannabidiol Oral Solution (GWP42003-P) in Participants With Tuberous Sclerosis Complex, Dravet Syndrome, or Lennox-Gastaut Syndrome',
        conditions: ['Seizure in Participants With Tuberous Sclerosis Complex'],
        interventions: ['GWP42003-P'],
        phases: ['PHASE3'],
        studyType: '干预性研究',
        rawStudyType: 'INTERVENTIONAL',
        overallStatus: 'TERMINATED',
        statusNote: '未核实，以官方登记页与主诊医生为准 · 快照 2026-11-26',
        hasChinaSite: false,
        healthyVolunteers: false,
        sourceUrl: 'https://clinicaltrials.gov/study/NCT04485104',
        snapshotDate: '2026-11-26',
        isWestSpecific: true
      },
      {
        nctId: 'NCT06315829',
        title: 'Artificial Intelligence-based Video Analysis to Detect Infantile Spasms',
        fullTitle: 'A Machine Learning Approach to Infantile Spasms Recognition in Video Recordings',
        conditions: ['Infantile Spasms'],
        interventions: ['Spasm Vision'],
        phases: [],
        studyType: '观察性研究',
        rawStudyType: 'OBSERVATIONAL',
        overallStatus: 'COMPLETED',
        statusNote: '未核实，以官方登记页与主诊医生为准 · 快照 2026-11-26',
        hasChinaSite: false,
        healthyVolunteers: false,
        sourceUrl: 'https://clinicaltrials.gov/study/NCT06315829',
        snapshotDate: '2026-11-26',
        isWestSpecific: true
      },
      {
        nctId: 'NCT01575639',
        title: 'Prednisolone in Infantile Spasms- High Dose Versus Usual Dose',
        fullTitle: 'Randomized Trial of High Dose (4mg/kg) Versus Usual Dose (2mg/kg) Oral Prednisolone in the Treatment of Infantile Spasms.',
        conditions: ['Infantile Spasms', 'West Syndrome'],
        interventions: ['Oral prednisolone'],
        phases: ['PHASE3'],
        studyType: '干预性研究',
        rawStudyType: 'INTERVENTIONAL',
        overallStatus: 'COMPLETED',
        statusNote: '未核实，以官方登记页与主诊医生为准 · 快照 2026-11-26',
        hasChinaSite: false,
        healthyVolunteers: false,
        sourceUrl: 'https://clinicaltrials.gov/study/NCT01575639',
        snapshotDate: '2026-11-26',
        isWestSpecific: true
      },
      {
        nctId: 'NCT03876444',
        title: 'Intravenous Methylprednisolone Versus Oral Prednisolone for Infantile Spasms',
        fullTitle: 'Intravenous Methylprednisolone Versus High Dose Oral Prednisolone for the Treatment of Infantile Spasms: a Randomized Open-labelled Trial',
        conditions: ['Infantile Spasm'],
        interventions: ['Intravenous Methylprednisolone', 'Oral Prednisolone'],
        phases: ['PHASE2', 'PHASE3'],
        studyType: '干预性研究',
        rawStudyType: 'INTERVENTIONAL',
        overallStatus: 'UNKNOWN',
        statusNote: '未核实，以官方登记页与主诊医生为准 · 快照 2026-11-26',
        hasChinaSite: false,
        healthyVolunteers: false,
        sourceUrl: 'https://clinicaltrials.gov/study/NCT03876444',
        snapshotDate: '2026-11-26',
        isWestSpecific: true
      },
      {
        nctId: 'NCT02551731',
        title: 'Cannabidiol Oral Solution for Treatment of Refractory Infantile Spasms',
        fullTitle: 'A Phase 2 Study to Assess the Efficacy and Safety of Cannabidiol Oral Solution for the Treatment of Refractory Infantile Spasms',
        conditions: ['Spasms, Infantile'],
        interventions: ['Cannabidiol Oral Solution'],
        phases: ['PHASE2'],
        studyType: '干预性研究',
        rawStudyType: 'INTERVENTIONAL',
        overallStatus: 'TERMINATED',
        statusNote: '未核实，以官方登记页与主诊医生为准 · 快照 2026-11-26',
        hasChinaSite: false,
        healthyVolunteers: false,
        sourceUrl: 'https://clinicaltrials.gov/study/NCT02551731',
        snapshotDate: '2026-11-26',
        isWestSpecific: true
      }
    ]
  }
})(typeof window !== 'undefined' ? window : globalThis)
