# 变更记录

只增不删；每条写清"改了什么 + 为什么 + 用户可见结果"。版本号与 VERSION、package.json 三处必须一致。

## 0.1.1 — 2026-11-26

- 彻底重写 `schema/`（25 张 West 综合征 / IESS 规范表）、`lib/db.mjs`（升级 `west_syndrome_v011.sqlite`）、`dsh/`、`src/client.js` 与 `prototypes/v0.1/`（同步 `public/`），清除全部 v0.1.0 BRBNS 模板残留。
- 落地 4 组 8 项核心指标（`DAILY_SPASM_CLUSTERS`、`BASED_EEG_SCORE` 离散 0–5 分无连线、`SYSTOLIC_BP`、`FASTING_GLUCOSE`、`SERUM_POTASSIUM`、`VGB_DAILY_DOSE`、`ASM_TROUGH_LEVEL`、`DEV_DQ_SCORE`）、ACTH/激素四防与禁活疫苗专护、氨己烯酸 ERG/MRI 监测及 35 条真实 IESS 临床试验离线快照检索匹配。

## 0.1.0 — 2026-11-25

- 由社区脚手架 dsh-wb-cli@1.10.0-rc.64 (cc620a5+dirty) 初始化，仅有注册骨架与健康接口，无业务功能。
