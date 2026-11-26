# 小痉宝 WestPal · 研发与验收计划（DEV-PLAN v0.1.1）

> **诚实声明**：本研发计划基于 M0–M1 规格基线（`docs/CLINICAL_SPEC.md`、`docs/SPEC.md`）与 M4 临床试验实测快照（35 条真实 IESS 试验）编排，**0 患者访谈 / 0 临床审核**；外部推广前须补齐真实患儿家长访谈与小儿神经科专科医生审核里程碑。

## 1. 里程碑总览（M0–M6）

| 里程碑 | 目标与产出 | 负责角色 | 核心验收门禁 | 状态 |
|---|---|---|---|---|
| **M0 病种研究与规格冻结** | 完成 `docs/CLINICAL_SPEC.md`、`docs/DISEASE-PRIMER.md` 及 10 份 M0–M1 原创 IESS 病种文档（`docs/SPEC.md`、`docs/DEV-REQUIREMENTS.md`、`docs/DEV-REQUIREMENTS-2026-11-26.md`、`docs/DIFF-MATRIX.md`、`docs/PATIENT-FLOW.md`、`docs/SCENARIOS.md`、`docs/USER-RESEARCH.md`、`docs/INTERACTION-DESIGN.md`、`docs/CLINICAL-DATA.md`、`docs/DEV-PLAN.md`），零 BRBNS 残留，完整定义 `TSC1/TSC2`、`CDKL5`、`STXBP1`、`ARX`、`HIE` 病因谱系与 4 组 8 项指标 | `west-analyst` | `check-derivative-leftovers.mjs`、文档完整性与诚实声明核对 | **已完成** |
| **M4 临床试验真实快照** | 升级校验 `research/west-syndrome/` 四件套（`trials.jsonl`、`trials.sqlite`、`manifest.json`、`SUMMARY.md`）与 `data/trials.json`（35 条真实 IESS / Infantile Spasms 临床试验，0 健康受试者、0 预防性疫苗，含 `source_statuses` 与 `raw_json` 兼容） | `west-analyst` | `node scripts/check-trial-snapshot.mjs .` 返回 `PASS` | **已完成** |
| **M1–M2 v0.1.1 领域重构与疾病概要** | 升级版本至 `0.1.1`（`DB_FILE = 'west_syndrome_v011.sqlite'`），彻底重写 `schema/`、`lib/db.mjs`、`prototypes/v0.1/` 与 `public/`，100% 清除 BRBNS 残留；实现 9 大一级菜单、A/B 双婴儿档案、4 组 8 项 194px 3D 翻转卡与 5 刻度一图秀（`BASED_EEG_SCORE` 离散 0–5 分圆点无连线）、14 天黄金窗口与 ACTH/氨己烯酸安全专护、疾病概要与临床试验四段链路 | `west-builder` | `probe-page-view.mjs`、`probe-disease-primer.mjs`、`check-css-classes.mjs`、`check-frontend-syntax.mjs` | 待执行 |
| **M3 生产前端与 DSH 宿主装配** | 完善 `window.WEST_APP`（`scripts/migrate-public.mjs` 与 `public/app.js` 严格一致）、`dsh/index.js`（`/west` 与 `/api/west` 路由 + SQLite 治疗事件落库 + 试验匹配）、`src/client.js`（直接渲染 `conversation`）及 `lib/client.js` | `west-builder` | `check-host-contract.mjs`、`check-trial-chain.mjs`、`check-trial-matching.mjs`、`check-wording.mjs` | 待执行 |
| **M5 全链路测试、截图墙与打包** | 补齐 `test/*.test.mjs` 回归用例（含健康受试者/预防性疫苗硬性排除 `pct: 0` 与私密三出口隔离测试），跑通 `npm run build`、`npm run check`、`npm run audit`（0 fail）、无头浏览器探针，截取 10 张实渲截图入 `docs/screenshots/` 并用 `read_file` 肉眼审阅 | `west-builder` / `west-auditor` | `npm run check`、`npm run audit`、探针全绿 + 10 张截图肉眼视觉验收通过 | 待执行 |
| **M6 临床与患儿家庭验证（发布前置）** | 开展 ≥5 组 IESS 患儿家庭（含 `TSC1/TSC2`、围产期 `HIE` 与早发 DEE 基因家庭）可用性访谈 + ≥1 位小儿神经科/癫痫中心医生文案与边界审核，更新 `USER-RESEARCH.md` 与 `RELEASE.md` | 项目团队 | 访谈记录与医生审核签字归档 | 待排期（当前 0 访谈 / 0 审核） |

## 2. 文件所有权与并发边界

- **Analyst 边界（本次已完成）**：维护 `docs/CLINICAL_SPEC.md`、`docs/DISEASE-PRIMER.md`、`docs/` 10 份原创 M0–M1 文档、`data/trials.json` 与 `research/west-syndrome/` 四件套。
- **Builder 边界（交接给 `@west-builder`）**：基于 `docs/CLINICAL_SPEC.md`、`docs/SPEC.md` 与 `research/west-syndrome/`（35 条真实快照）将 `VERSION` / `package.json` 升至 `0.1.1`（`west_syndrome_v011.sqlite`），100% 重写 `schema/`、`lib/`、`prototypes/`、`public/`、`src/`、`dsh/` 与 `test/`，彻底清除 BRBNS 残留。

## 3. 风险与缓解措施

1. **v0.1.0 BRBNS 模板残留与旧 SQLite 缓存风险**：
   - 将 `DB_FILE` 升级为 `west_syndrome_v011.sqlite`，确保 DSH Desktop 加载全新的 IESS 专病数据库；
   - 每次构建后强制执行 `grep -rnE "贫血|铁蛋白|内镜|西罗莫司|消化道|静脉畸形|纤维蛋白原|D-二聚体|LIC|BRBNS" public/ prototypes/ lib/ dsh/ schema/`（必须 0 命中）及 `node scripts/check-derivative-leftovers.mjs .`。
2. **医疗越界话术与 L13 口径风险**：统一执行 `node scripts/check-wording.mjs .` 与 `node scripts/check-primer-links.mjs`，确保 `primer-data.js` 采用非肿瘤慢性病登记出口句且不出现自动诊断高度失律或调激素指令。
3. **临床试验数据口径一致性**：前端与后端统一读取同源 35 条真实 IESS 快照，并在匹配引擎中对健康受试者与预防性疫苗研究执行硬性排除（`pct: 0, tier: '硬性条件不满足'`）。
