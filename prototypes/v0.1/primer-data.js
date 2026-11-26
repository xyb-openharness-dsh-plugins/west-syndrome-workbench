/* 36 号 · 疾病概要（West 综合征 / 婴儿癫痫痉挛综合征（Infantile Epileptic Spasms Syndrome, IESS · 罕见病 #86 / 国家目录 #509） · 小痉宝 WestPal）
 * 四段固定顺序：definition → evidence → landscape → trend
 * 仅陈述公开指南与实采事实，不作诊断或个体推荐。 */
window.DISEASE_PRIMER = {
  disease: "West 综合征 / 婴儿癫痫痉挛综合征（Infantile Epileptic Spasms Syndrome, IESS · 罕见病 #86 / 国家目录 #509）",
  brand: "小痉宝 WestPal",
  updated: '2026-11-26',
  disclaimer: '本概要基于公开医学指南与本地整理资料撰写（当前 0 患者访谈 · 0 临床审核），仅供背景认知与复诊沟通准备，不构成诊断或个体化治疗选择。',
  sections: [
    {
      id: 'definition',
      title: '1. 定义',
      intro: "West 综合征（又称婴儿癫痫痉挛综合征 IESS，ORPHA:3451）是婴儿期最常见的发育性癫痫性脑病之一，典型表现为三联征：成串发作的癫痫性痉挛、脑电图高度失律（Hypsarrhythmia）以及精神运动发育停滞或倒退。",
      points: [
      "常见病因：约 60%–70% 存在明确结构性、遗传性或代谢性病因，包括结节性硬化症（TSC1/TSC2）、CDKL5、STXBP1、ARX 基因突变，以及围产期缺氧缺血性脑病（HIE）等。",
      "14 天早期治疗窗口：国际指南强调确诊后应尽早启动一线标准治疗（激素类 ACTH / 大剂量泼尼松，或 TSC 患儿首选氨己烯酸 Vigabatrin），早期实现临床痉挛清零与脑电高度失律消失可显著改善远期神经发育预后。",
      "核心安全红线：ACTH/大剂量激素期须严密防高血压、低血钾、高血糖及机会感染并禁止骤停或打活疫苗；氨己烯酸期须警惕不可逆视野缺损（定期 ERG/眼科）及 MRI 基底节可逆性高信号。"
],
      sources: [
        { org: 'Orphanet 欧洲罕见病数据库', doc: "West syndrome / Infantile epileptic spasms syndrome (ORPHA:3451)", version: '公开条目', original: false, secondaryUrl: "https://www.orpha.net/en/disease/detail/3451", note: '国际罕见病权威编码与百科入口' },
        { org: "NINDS (NIH)", doc: "Infantile Spasms Information Page", version: '公开页面', original: false, secondaryUrl: "https://www.ninds.nih.gov/health-information/disorders/infantile-spasms", note: '美国国立神经疾病与卒中研究所公开科普页' }
      ]
    },
    {
      id: 'evidence',
      title: '2. 医学资料规范和指南情况',
      intro: '本工作台严格依据公开国际与国内权威指南整理客观字段结构，明确标注来源与原件状态，所有诊疗与用药决策均归主诊医生。',
      table: {
        head: ['机构', '文件', '版本 / 年份', '原件状态', '本台的用途'],
        rows: [
          ["ILAE","ILAE Classification & Definition of Epilepsy Syndromes in Neonates and Infants (IESS)","2022",{"url":"https://pubmed.ncbi.nlm.nih.gov/35503716/","kind":"hub","text":"PubMed 官方摘要入口 ↗","note":"PubMed 官方文献入口"}, '对齐核心诊断、分型与监测指标框架'],
          ["AAN / CNS","Evidence-based Guideline Update: Medical Treatment of Infantile Spasms","2012",{"url":"https://pubmed.ncbi.nlm.nih.gov/22689735/","kind":"hub","text":"PubMed 官方摘要入口 ↗","note":"PubMed 官方文献入口"}, '对齐一线治疗、安全防线与随访节点'],
          ['ClinicalTrials.gov', 'API v2 离线快照（35 条）', '2026-11-26', { url: "https://clinicaltrials.gov/search?cond=Infantile%20Spasms", kind: 'hub', text: '官方检索入口 ↗', note: '官方检索入口，本台仅保存离线快照供粗筛对账' }, '展示研究三要素与粗筛符合度（登记状态未核实）']
        ]
      },
      sources: [
        { org: 'ILAE', doc: 'ILAE Classification & Definition of Epilepsy Syndromes in Neonates and Infants (IESS)', version: '2022', entry: true, url: 'https://pubmed.ncbi.nlm.nih.gov/35503716/', note: 'PubMed 官方文献入口' },
        { org: 'AAN / CNS', doc: 'Evidence-based Guideline Update: Medical Treatment of Infantile Spasms', version: '2012', entry: true, url: 'https://pubmed.ncbi.nlm.nih.gov/22689735/', note: 'PubMed 官方文献入口' }
      ]
    },
    {
      id: 'landscape',
      title: '3. 治疗全景（按文献与指南中的手段类别排列）',
      intro: '以下按临床路径列出文献与指南中涉及的手段类别，仅作病历归档与医患沟通时的词汇对齐。',
      points: [
      "一线激素治疗：促肾上腺皮质激素（ACTH）或大剂量口服泼尼松龙方案（须严格监测血压、血钾、血糖并遵医嘱阶梯减停，期间禁忌接种减毒活疫苗）。",
      "一线 GABA 转氨酶抑制剂：氨己烯酸（Vigabatrin），结节性硬化症（TSC1/TSC2）合并 West 综合征的首选药物，须定期评估视网膜电图与视野。",
      "生酮饮食与二线抗癫痫药物：对激素或氨己烯酸反应不佳者由小儿神经专科评估生酮饮食、托吡酯、丙戊酸或唑尼沙胺。",
      "致痫灶外科与神经调控评估：单侧局限性皮层发育不良或 TSC 致痫结节经多学科术前评估后可考虑外科切除。",
      "以上是文献与指南里列出的手段类别，按受累器官与病情轻重排列，不代表任何一项适合你。选哪一个，这一句需要问你的医生。"
],
      sources: [
        { org: "NINDS (NIH)", doc: "Infantile Spasms Information Page", version: '公开入口', entry: true, url: "https://www.ninds.nih.gov/health-information/disorders/infantile-spasms", note: '美国国立卫生研究院官方疾病资料入口' }
      ]
    },
    {
      id: 'trend',
      title: '4. 疾病发展与近年的研究方向',
      intro: '以下仅陈述当前已发表文献与临床试验登记库中公开记录的研究方向与本台快照现状：',
      bullets: [
        'ClinicalTrials.gov 快照实采统计（2026-11-26）：本台离线快照共收录 35 条真实临床研究（已硬性剔除健康受试者与预防性疫苗研究），其中含中国研究中心 0 条；所有条目登记状态一律标为「未核实」。'
      ],
      sources: [
        { org: 'ClinicalTrials.gov', doc: '官方临床试验检索与离线快照', version: '2026-11-26 快照（35 条）', entry: true, url: "https://clinicaltrials.gov/search?cond=Infantile%20Spasms", note: '美国国立医学图书馆临床试验官方检索入口' }
      ]
    }
  ]
}
