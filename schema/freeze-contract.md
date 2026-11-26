# Schema 冻结契约（小痉宝 WestPal v0.1.1）

- **病种**：West 综合征 / 婴儿癫痫痉挛综合征（IESS，罕见病 #86 / 国家目录 #509）
- **数据库文件**：`west_syndrome_v011.sqlite`（共 25 张规范化表）
- **核心专病表**：`west_genetics_etiology`、`eeg_mri_assessments`、`treatment_courses`、`spasm_cluster_logs`、`acth_steroid_safety_logs`、`vigabatrin_vision_logs`、`dev_milestone_logs`
- **迁移账本**：
  - `0001_initial.sql`：`5ce7077c2afd0541e719f985f256afb6b348a2c319b21b90dcdd6717da3c2925`
- **冻结原则**：
  1. `schema/0001_initial.sql` 与 `schema/schema.sql` 保持完全同步；后续演进仅新增 `0002_*.sql` 迁移，不回改已落库结构。
  2. 全库零判读列（不设自动诊断、分期推算、危险度或入组资格列）。
  3. 缺失值统一存 `NULL`，严禁用 `0` 或空串冒充。
  4. `feelings_logs` 默认 `is_private = 1`，三出口（看板摘要、复诊导出、AI 上下文）统一经 `lib/privacy.mjs` 强制过滤。
