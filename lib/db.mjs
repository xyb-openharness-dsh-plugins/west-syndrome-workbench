/**
 * 小痉宝 WestPal · 真实 SQLite 持久化层（对应 schema/schema.sql & 0001_initial.sql）
 *
 * 硬约束：
 *  1. 迁移只增不改（schema/00*.sql 按编号执行并记录 sha256 账本）；
 *  2. 裸 SELECT 一律 ORDER BY rowid 保证读序确定；
 *  3. 演示种子直接同源读取 public/demo-data.js（开发态回退 prototypes/v0.1/demo-data.js），杜绝两套数据漂移；
 *  4. 三出口私密隔离走 lib/privacy.mjs 的 filterPublicRecords / stripPrivateFromBootstrap；
 *  5. 全部事实写入支持版本字段 ver，新建真实档案写 is_demo = 0 与 A/B 演示档案并存。
 */
import { DatabaseSync } from 'node:sqlite'
import { readFileSync, readdirSync, existsSync, mkdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { runInNewContext } from 'node:vm'
import { filterPublicRecords, stripPrivateFromBootstrap, countPrivateRecords } from './privacy.mjs'

const HERE = dirname(fileURLToPath(import.meta.url))
export const ROOT_DIR = join(HERE, '..')
export const SCHEMA_DIR = join(ROOT_DIR, 'schema')

export function migrationFiles(dir = SCHEMA_DIR) {
  if (!existsSync(dir)) return []
  return readdirSync(dir).filter((f) => /^\d{4}_.*\.sql$/.test(f)).sort()
}

export function sha256(text) {
  return createHash('sha256').update(text).digest('hex')
}

export function openStore(file) {
  if (file !== ':memory:') mkdirSync(dirname(file), { recursive: true })
  const db = new DatabaseSync(file)
  db.exec('PRAGMA foreign_keys = ON;')
  db.exec('PRAGMA journal_mode = WAL;')
  migrate(db)
  return db
}

export function migrate(db, dir = SCHEMA_DIR) {
  db.exec(`CREATE TABLE IF NOT EXISTS schema_migrations (
    migration TEXT PRIMARY KEY,
    sha256 TEXT NOT NULL,
    applied_at TEXT NOT NULL DEFAULT (datetime('now'))
  );`)
  const applied = new Set(
    db.prepare('SELECT migration FROM schema_migrations ORDER BY rowid').all().map((r) => r.migration),
  )
  const files = migrationFiles(dir)
  let ran = 0
  for (const f of files) {
    if (applied.has(f)) continue
    const sql = readFileSync(join(dir, f), 'utf8')
    db.exec('BEGIN')
    try {
      db.exec(sql)
      db.prepare('INSERT INTO schema_migrations (migration, sha256) VALUES (?,?)').run(f, sha256(sql))
      db.exec('COMMIT')
      ran += 1
    } catch (error) {
      db.exec('ROLLBACK')
      throw new Error(`迁移 ${f} 失败：${error.message}`)
    }
  }
  return { ran, total: files.length }
}

export function closeStore(db) {
  try { db?.close?.() } catch { /* 已关闭 */ }
}

export function tableNames(db) {
  return db.prepare(`SELECT name FROM sqlite_master WHERE type='table'
    AND name NOT LIKE 'sqlite_%' AND name <> 'schema_migrations' ORDER BY name`).all().map((r) => r.name)
}

let _cachedSeed = null
export function loadDemoSeed() {
  if (_cachedSeed) return _cachedSeed
  const cands = [
    join(ROOT_DIR, 'public', 'demo-data.js'),
    join(ROOT_DIR, 'prototypes', 'v0.1', 'demo-data.js'),
  ]
  const file = cands.find((p) => existsSync(p))
  if (!file) throw new Error('找不到 demo-data.js（既无 public/ 也无 prototypes/v0.1/）')
  const code = readFileSync(file, 'utf8')
  const sandbox = { window: {} }
  sandbox.globalThis = sandbox.window
  runInNewContext(code, sandbox, { filename: file })
  if (!sandbox.window.DEMO_DATA) throw new Error('demo-data.js 未导出 DEMO_DATA')
  _cachedSeed = sandbox.window.DEMO_DATA
  return _cachedSeed
}

export function hasDemoData(db) {
  const row = db.prepare('SELECT COUNT(*) AS n FROM subjects WHERE is_demo = 1').get()
  return Number(row?.n || 0) > 0
}

const CHILD_TABLES = [
  'lab_results', 'west_genetics_etiology', 'eeg_mri_assessments', 'treatment_courses',
  'spasm_cluster_logs', 'acth_steroid_safety_logs', 'vigabatrin_vision_logs', 'dev_milestone_logs',
  'feelings_logs', 'visit_prep_items', 'trials_matches', 'viewpoints', 'reports',
  'hospitals', 'documents', 'meds', 'profile_facts', 'section_titles', 'metric_group_titles',
]

export function seedDemoData(db, { force = false } = {}) {
  if (!force && hasDemoData(db)) {
    const n = db.prepare('SELECT COUNT(*) AS n FROM subjects').get().n
    return { skipped: true, profiles: Number(n) }
  }
  const seed = loadDemoSeed()
  db.exec('BEGIN')
  try {
    if (force) {
      const demoKeys = db.prepare('SELECT profile_key FROM subjects WHERE is_demo = 1 ORDER BY rowid').all().map((r) => r.profile_key)
      for (const k of demoKeys) {
        for (const t of CHILD_TABLES) db.prepare(`DELETE FROM ${t} WHERE profile_key = ?`).run(k)
        db.prepare('DELETE FROM subjects WHERE profile_key = ?').run(k)
      }
    }

    const insMetric = db.prepare(`INSERT OR REPLACE INTO metric_defs
      (key, title, category, unit, decimals, chart_mode, change_mode, color, ctcae_term, note, ord)
      VALUES (?,?,?,?,?,?,?,?,?,?,?)`)
    ;(seed.METRIC_DEFS || []).forEach((m, idx) => {
      insMetric.run(
        m.key, m.title, m.category || m.group || 'spasm_eeg', m.unit, m.decimals ?? 1,
        m.chartMode || (m.discrete ? 'discrete_node' : 'curve'), m.changeMode || 'pct',
        m.color || '#1e5a8a', m.ctcaeTerm ?? null, m.note ?? null, idx,
      )
    })

    const insSubject = db.prepare(`INSERT OR REPLACE INTO subjects
      (profile_key, name, age_years, age_group, meta, headline, anchor_date, anchor_label, action_plan, dash_keys, created_on, is_demo)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`)
    const insGen = db.prepare(`INSERT INTO west_genetics_etiology
      (profile_key, specimen_date, etiology_category, gene_variant_text, sequencing_method_text,
       onset_age_months, lead_time_days, spasm_semiology_text, neurocutaneous_json, metabolic_b6_json,
       vaccine_guard_json, genetics_org, report_ref, is_private, ver, created_on)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,0,1,?)`)
    const insEegMri = db.prepare(`INSERT INTO eeg_mri_assessments
      (profile_key, assessed_on, modality, based_score, hypsarrhythmia_flag, sleep_recorded_flag,
       mri_vabam_flag, report_note_verbatim, scan_org, note, is_private, ver, created_on)
      VALUES (?,?,?,?,?,?,?,?,?,?,0,1,?)`)
    const insTreat = db.prepare(`INSERT INTO treatment_courses
      (profile_key, course_kind, title, regimen_text, start_date, end_date, session_count,
       cycle_count, cumulative_note, status_text, org, note, is_private, ver, created_on)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,0,1,?)`)
    const insLab = db.prepare(`INSERT INTO lab_results
      (profile_key, metric_key, measured_on, care_phase, value, value_text, unit, ref_low, ref_high, method, org, report_id, is_private, note, ver)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,1)`)
    const insSpasm = db.prepare(`INSERT INTO spasm_cluster_logs
      (profile_key, logged_on, cluster_count, spasms_per_cluster, wake_timing_note, semiology_note,
       video_file_ref, emergency_flag, note, is_private, ver)
      VALUES (?,?,?,?,?,?,?,?,?,?,1)`)
    const insActh = db.prepare(`INSERT INTO acth_steroid_safety_logs
      (profile_key, logged_on, bp_systolic_mmhg, bp_diastolic_mmhg, fasting_glucose_mmol, serum_potassium_mmol,
       steroid_regimen_text, infection_watch_flag, vaccine_hold_flag, cardiac_gi_note, org, note, is_private, ver)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,1)`)
    const insVgb = db.prepare(`INSERT INTO vigabatrin_vision_logs
      (profile_key, assessed_on, vgb_daily_dose_mg, weight_kg, cumulative_months, erg_visual_note,
       mri_t2_basal_note, movement_sleep_note, org, note, is_private, ver)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,1)`)
    const insDev = db.prepare(`INSERT INTO dev_milestone_logs
      (profile_key, logged_on, scale_kind, dq_score, eye_contact_note, gross_motor_note,
       rehab_plan_note, org, note, is_private, ver)
      VALUES (?,?,?,?,?,?,?,?,?,?,1)`)
    const insMed = db.prepare('INSERT INTO meds (profile_key, name, schedule_text, since_on, note, is_private, ver) VALUES (?,?,?,?,?,?,1)')
    const insPrep = db.prepare('INSERT INTO visit_prep_items (profile_key, item_kind, content, source_ref, selected_for_export, added_on, is_private, ver) VALUES (?,?,?,?,?,?,?,1)')
    const insFeel = db.prepare('INSERT INTO feelings_logs (profile_key, kind, noted_on, topic, body, author, is_private, ver) VALUES (?,?,?,?,?,?,?,1)')
    const insReport = db.prepare('INSERT INTO reports (profile_key, report_key, title, kind, reported_on, source_state, key_finding, is_private, ver, created_on) VALUES (?,?,?,?,?,?,?,?,1,?)')
    const insDoc = db.prepare('INSERT INTO documents (profile_key, name, doc_type, doc_date, state, is_private, created_on) VALUES (?,?,?,?,?,?,?)')
    const insHosp = db.prepare('INSERT INTO hospitals (profile_key, name, dept, contact, ver, created_on) VALUES (?,?,?,?,1,?)')
    const insTrial = db.prepare(`INSERT OR REPLACE INTO trials_matches
      (profile_key, nct_id, record_id, snapshot_date, tier_label, matched_count, checked_count, unknown_count, evidence_json, status_note, is_saved, user_track_state, saved_on, note)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)`)

    const today = seed.TODAY || '2026-11-26'
    for (const p of seed.profiles || []) {
      insSubject.run(
        p.id, p.name, p.ageYears ?? null, p.ageGroup ?? 'infant', p.meta ?? null, p.headline ?? null,
        p.anchorDate ?? null, p.anchorLabel ?? null, p.actionPlan ?? null,
        JSON.stringify(p.dashKeys || []), today, 1,
      )
      for (const g of p.genetics || []) {
        insGen.run(
          p.id, g.specimenDate ?? null, g.etiologyCategory || 'structural_genetic_tsc',
          g.geneVariantText ?? null, g.sequencingMethodText ?? null,
          g.onsetAgeMonths ?? null, g.leadTimeDays ?? null, g.spasmSemiologyText ?? null,
          JSON.stringify(g.neurocutaneous || {}), JSON.stringify(g.metabolicB6 || {}),
          JSON.stringify(g.vaccineGuard || {}), g.geneticsOrg ?? null, g.reportRef ?? null, today,
        )
      }
      for (const e of p.eegMriAssessments || []) {
        insEegMri.run(
          p.id, e.assessedOn, e.modality || 'veeg_sleep', e.basedScore ?? null,
          e.hypsarrhythmiaFlag ? 1 : 0, e.sleepRecordedFlag === false ? 0 : 1,
          e.mriVabamFlag ? 1 : 0, e.reportNoteVerbatim ?? null, e.scanOrg ?? null, e.note ?? null, today,
        )
      }
      for (const tr of p.treatments || []) {
        insTreat.run(
          p.id, tr.courseKind || 'vigabatrin', tr.title, tr.regimenText ?? null,
          tr.startDate, tr.endDate ?? null, tr.sessionCount ?? null, tr.cycleCount ?? null,
          tr.cumulativeNote ?? null, tr.statusText ?? '进行中', tr.org ?? null, tr.note ?? null, today,
        )
      }
      for (const l of p.labs || []) {
        insLab.run(
          p.id, l.metricKey, l.date ?? null, l.carePhase ?? null, l.value ?? null, l.valueText ?? null,
          l.unit ?? null, l.refLow ?? null, l.refHigh ?? null, l.method ?? null, l.org ?? null,
          l.reportId ?? null, l.private ? 1 : 0, l.note ?? null,
        )
      }
      for (const s of p.spasmClusterLogs || []) {
        insSpasm.run(
          p.id, s.loggedOn, s.clusterCount ?? null, s.spasmsPerCluster ?? null,
          s.wakeTimingNote ?? null, s.semiologyNote ?? null, s.videoFileRef ?? null,
          s.emergencyFlag ? 1 : 0, s.note ?? null, s.private ? 1 : 0,
        )
      }
      for (const a of p.acthSteroidSafetyLogs || []) {
        insActh.run(
          p.id, a.loggedOn, a.bpSystolicMmhg ?? null, a.bpDiastolicMmhg ?? null,
          a.fastingGlucoseMmol ?? null, a.serumPotassiumMmol ?? null, a.steroidRegimenText ?? null,
          a.infectionWatchFlag ? 1 : 0, a.vaccineHoldFlag === false ? 0 : 1,
          a.cardiacGiNote ?? null, a.org ?? null, a.note ?? null, a.private ? 1 : 0,
        )
      }
      for (const v of p.vigabatrinVisionLogs || []) {
        insVgb.run(
          p.id, v.assessedOn, v.vgbDailyDoseMg ?? null, v.weightKg ?? null, v.cumulativeMonths ?? null,
          v.ergVisualNote ?? null, v.mriT2BasalNote ?? null, v.movementSleepNote ?? null,
          v.org ?? null, v.note ?? null, v.private ? 1 : 0,
        )
      }
      for (const d of p.devMilestoneLogs || []) {
        insDev.run(
          p.id, d.loggedOn, d.scaleKind || 'gesell', d.dqScore ?? null,
          d.eyeContactNote ?? null, d.grossMotorNote ?? null, d.rehabPlanNote ?? null,
          d.org ?? null, d.note ?? null, d.private ? 1 : 0,
        )
      }
      for (const m of p.meds || []) {
        insMed.run(p.id, m.name, m.schedule ?? null, m.since ?? null, m.note ?? null, m.private ? 1 : 0)
      }
      for (const q of p.visitPrep || []) {
        insPrep.run(p.id, q.kind || 'question', q.content, q.sourceRef ?? null, q.selected === false ? 0 : 1, q.addedOn ?? today, q.private ? 1 : 0)
      }
      for (const f of p.feelings || []) {
        insFeel.run(p.id, f.kind || 'feel', f.date || today, f.topic ?? null, f.body, f.author ?? '家长', f.private === false ? 0 : 1)
      }
      for (const r of p.reports || []) {
        insReport.run(p.id, r.key ?? null, r.title, r.kind ?? null, r.date ?? null, r.sourceState ?? '原件已登记', r.finding ?? null, r.private ? 1 : 0, today)
      }
      for (const d of p.docs || []) {
        insDoc.run(p.id, d.name, d.type ?? '医疗文档', d.date ?? null, d.state ?? '已登记', d.private ? 1 : 0, today)
      }
      for (const h of p.hospitals || []) {
        insHosp.run(p.id, h.name, h.dept ?? null, h.contact ?? null, today)
      }
      for (const st of p.savedTrials || []) {
        insTrial.run(
          p.id, st.nctId, st.recordId || `CTGOV:${st.nctId}`, st.snapshotDate || today,
          st.tierLabel || '需补充信息', st.matchedCount ?? 0, st.checkedCount ?? 0, st.unknownCount ?? 0,
          JSON.stringify(st.evidence || []), st.statusNote || '登记状态，未核实',
          st.isSaved ? 1 : 0, st.userTrackState ?? '准备问', st.savedOn ?? today, st.note ?? null,
        )
      }
    }

    db.exec('COMMIT')
    return { skipped: false, profiles: (seed.profiles || []).length }
  } catch (error) {
    db.exec('ROLLBACK')
    throw error
  }
}

export function readMetricDefs(db) {
  return db.prepare('SELECT * FROM metric_defs ORDER BY ord, rowid').all().map((m) => ({
    key: m.key,
    title: m.title,
    category: m.category,
    unit: m.unit,
    decimals: m.decimals,
    chartMode: m.chart_mode,
    discrete: m.chart_mode === 'discrete_node',
    changeMode: m.change_mode,
    color: m.color,
    ctcaeTerm: m.ctcae_term,
    note: m.note,
  }))
}

export function readSubject(db, pr) {
  const key = pr.profile_key
  const genetics = db.prepare('SELECT * FROM west_genetics_etiology WHERE profile_key = ? AND superseded_by IS NULL ORDER BY specimen_date DESC, rowid').all(key).map((g) => ({
    id: g.id,
    specimenDate: g.specimen_date,
    etiologyCategory: g.etiology_category,
    geneVariantText: g.gene_variant_text,
    sequencingMethodText: g.sequencing_method_text,
    onsetAgeMonths: g.onset_age_months,
    leadTimeDays: g.lead_time_days,
    spasmSemiologyText: g.spasm_semiology_text,
    neurocutaneous: JSON.parse(g.neurocutaneous_json || '{}'),
    metabolicB6: JSON.parse(g.metabolic_b6_json || '{}'),
    vaccineGuard: JSON.parse(g.vaccine_guard_json || '{}'),
    geneticsOrg: g.genetics_org,
    reportRef: g.report_ref,
  }))
  const eegMriAssessments = db.prepare('SELECT * FROM eeg_mri_assessments WHERE profile_key = ? AND superseded_by IS NULL ORDER BY assessed_on, rowid').all(key).map((e) => ({
    id: e.id,
    assessedOn: e.assessed_on,
    modality: e.modality,
    basedScore: e.based_score,
    hypsarrhythmiaFlag: !!e.hypsarrhythmia_flag,
    sleepRecordedFlag: !!e.sleep_recorded_flag,
    mriVabamFlag: !!e.mri_vabam_flag,
    reportNoteVerbatim: e.report_note_verbatim,
    scanOrg: e.scan_org,
    note: e.note,
  }))
  const treatments = db.prepare('SELECT * FROM treatment_courses WHERE profile_key = ? AND superseded_by IS NULL ORDER BY start_date, rowid').all(key).map((t) => ({
    id: t.id,
    courseKind: t.course_kind,
    title: t.title,
    regimenText: t.regimen_text,
    startDate: t.start_date,
    endDate: t.end_date,
    sessionCount: t.session_count,
    cycleCount: t.cycle_count,
    cumulativeNote: t.cumulative_note,
    statusText: t.status_text,
    org: t.org,
    note: t.note,
  }))
  const labs = db.prepare('SELECT * FROM lab_results WHERE profile_key = ? AND superseded_by IS NULL ORDER BY measured_on, rowid').all(key).map((l) => ({
    id: l.id,
    metricKey: l.metric_key,
    date: l.measured_on,
    carePhase: l.care_phase,
    value: l.value,
    valueText: l.value_text,
    unit: l.unit,
    refLow: l.ref_low,
    refHigh: l.ref_high,
    method: l.method,
    org: l.org,
    reportId: l.report_id,
    private: !!l.is_private,
    note: l.note,
  }))
  const spasmClusterLogs = db.prepare('SELECT * FROM spasm_cluster_logs WHERE profile_key = ? AND superseded_by IS NULL ORDER BY logged_on, rowid').all(key).map((s) => ({
    id: s.id,
    loggedOn: s.logged_on,
    clusterCount: s.cluster_count,
    spasmsPerCluster: s.spasms_per_cluster,
    wakeTimingNote: s.wake_timing_note,
    semiologyNote: s.semiology_note,
    videoFileRef: s.video_file_ref,
    emergencyFlag: !!s.emergency_flag,
    note: s.note,
    private: !!s.is_private,
  }))
  const acthSteroidSafetyLogs = db.prepare('SELECT * FROM acth_steroid_safety_logs WHERE profile_key = ? AND superseded_by IS NULL ORDER BY logged_on, rowid').all(key).map((a) => ({
    id: a.id,
    loggedOn: a.logged_on,
    bpSystolicMmhg: a.bp_systolic_mmhg,
    bpDiastolicMmhg: a.bp_diastolic_mmhg,
    fastingGlucoseMmol: a.fasting_glucose_mmol,
    serumPotassiumMmol: a.serum_potassium_mmol,
    steroidRegimenText: a.steroid_regimen_text,
    infectionWatchFlag: !!a.infection_watch_flag,
    vaccineHoldFlag: !!a.vaccine_hold_flag,
    cardiacGiNote: a.cardiac_gi_note,
    org: a.org,
    note: a.note,
    private: !!a.is_private,
  }))
  const vigabatrinVisionLogs = db.prepare('SELECT * FROM vigabatrin_vision_logs WHERE profile_key = ? AND superseded_by IS NULL ORDER BY assessed_on, rowid').all(key).map((v) => ({
    id: v.id,
    assessedOn: v.assessed_on,
    vgbDailyDoseMg: v.vgb_daily_dose_mg,
    weightKg: v.weight_kg,
    cumulativeMonths: v.cumulative_months,
    ergVisualNote: v.erg_visual_note,
    mriT2BasalNote: v.mri_t2_basal_note,
    movementSleepNote: v.movement_sleep_note,
    org: v.org,
    note: v.note,
    private: !!v.is_private,
  }))
  const devMilestoneLogs = db.prepare('SELECT * FROM dev_milestone_logs WHERE profile_key = ? AND superseded_by IS NULL ORDER BY logged_on, rowid').all(key).map((d) => ({
    id: d.id,
    loggedOn: d.logged_on,
    scaleKind: d.scale_kind,
    dqScore: d.dq_score,
    eyeContactNote: d.eye_contact_note,
    grossMotorNote: d.gross_motor_note,
    rehabPlanNote: d.rehab_plan_note,
    org: d.org,
    note: d.note,
    private: !!d.is_private,
  }))
  const meds = db.prepare('SELECT * FROM meds WHERE profile_key = ? AND superseded_by IS NULL ORDER BY rowid').all(key).map((m) => ({
    id: m.id,
    name: m.name,
    schedule: m.schedule_text,
    since: m.since_on,
    note: m.note,
    private: !!m.is_private,
  }))
  const visitPrep = db.prepare('SELECT * FROM visit_prep_items WHERE profile_key = ? AND superseded_by IS NULL ORDER BY rowid').all(key).map((q) => ({
    id: q.id,
    kind: q.item_kind,
    content: q.content,
    sourceRef: q.source_ref,
    selected: !!q.selected_for_export,
    addedOn: q.added_on,
    answeredOn: q.answered_on,
    private: !!q.is_private,
  }))
  const feelings = db.prepare('SELECT * FROM feelings_logs WHERE profile_key = ? AND superseded_by IS NULL ORDER BY noted_on DESC, rowid').all(key).map((f) => ({
    id: f.id,
    kind: f.kind,
    date: f.noted_on,
    topic: f.topic,
    body: f.body,
    author: f.author,
    private: !!f.is_private,
  }))
  const reports = db.prepare('SELECT * FROM reports WHERE profile_key = ? AND superseded_by IS NULL ORDER BY reported_on DESC, rowid').all(key).map((r) => ({
    id: r.id,
    key: r.report_key,
    title: r.title,
    kind: r.kind,
    date: r.reported_on,
    sourceState: r.source_state,
    finding: r.key_finding,
    private: !!r.is_private,
  }))
  const docs = db.prepare('SELECT * FROM documents WHERE profile_key = ? ORDER BY rowid').all(key).map((d) => ({
    id: d.id,
    name: d.name,
    type: d.doc_type,
    date: d.doc_date,
    state: d.state,
    private: !!d.is_private,
  }))
  const hospitals = db.prepare('SELECT * FROM hospitals WHERE profile_key = ? AND superseded_by IS NULL ORDER BY rowid').all(key).map((h) => ({
    id: h.id,
    name: h.name,
    dept: h.dept,
    contact: h.contact,
  }))
  const savedTrials = db.prepare('SELECT * FROM trials_matches WHERE profile_key = ? ORDER BY rowid').all(key).map((st) => ({
    nctId: st.nct_id,
    recordId: st.record_id,
    snapshotDate: st.snapshot_date,
    tierLabel: st.tier_label,
    matchedCount: st.matched_count,
    checkedCount: st.checked_count,
    unknownCount: st.unknown_count,
    evidence: JSON.parse(st.evidence_json || '[]'),
    statusNote: st.status_note,
    isSaved: !!st.is_saved,
    userTrackState: st.user_track_state,
    savedOn: st.saved_on,
    note: st.note,
  }))

  let dashKeys = []
  try { dashKeys = JSON.parse(pr.dash_keys || '[]') } catch { dashKeys = [] }
  if (!dashKeys.length) {
    dashKeys = ['DAILY_SPASM_CLUSTERS', 'BASED_EEG_SCORE', 'SYSTOLIC_BP', 'FASTING_GLUCOSE', 'SERUM_POTASSIUM', 'VGB_DAILY_DOSE', 'ASM_TROUGH_LEVEL', 'DEV_DQ_SCORE']
  }

  return {
    id: key,
    name: pr.name,
    ageYears: pr.age_years,
    ageGroup: pr.age_group || 'infant',
    meta: pr.meta,
    headline: pr.headline,
    anchorDate: pr.anchor_date,
    anchorLabel: pr.anchor_label,
    actionPlan: pr.action_plan,
    dashKeys,
    isDemo: !!pr.is_demo,
    genetics,
    eegMriAssessments,
    treatments,
    labs,
    spasmClusterLogs,
    acthSteroidSafetyLogs,
    vigabatrinVisionLogs,
    devMilestoneLogs,
    meds,
    visitPrep,
    feelings,
    reports,
    docs,
    hospitals,
    savedTrials,
  }
}

export function readBootstrap(db) {
  const seed = loadDemoSeed()
  const rows = db.prepare('SELECT * FROM subjects ORDER BY rowid').all()
  const today = new Date()
  const todayText = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
  const metricDefs = readMetricDefs(db)
  return {
    TODAY: todayText,
    METRIC_GROUPS: seed.METRIC_GROUPS,
    METRIC_DEFS: metricDefs.length ? metricDefs : seed.METRIC_DEFS,
    TRIAL_SNAPSHOT_META: seed.TRIAL_SNAPSHOT_META,
    TRIAL_SAMPLES: seed.TRIAL_SAMPLES,
    profiles: rows.map((pr) => readSubject(db, pr)),
  }
}

export function bootstrapForExit(db, exit = 'full') {
  const full = readBootstrap(db)
  if (exit === 'dashboard' || exit === 'export' || exit === 'ai') {
    return stripPrivateFromBootstrap(full)
  }
  return full
}

export function readDerivedStatus(db, profileKey, today = '2026-11-26') {
  const pr = db.prepare('SELECT * FROM subjects WHERE profile_key = ?').get(profileKey)
  if (!pr) return null
  const subj = readSubject(db, pr)
  const dayGap = (a, b) => (a && b ? Math.round((Date.parse(`${b}T00:00:00`) - Date.parse(`${a}T00:00:00`)) / 86400000) : null)
  const publicLabs = filterPublicRecords(subj.labs)
  const latestOf = (k) => publicLabs.filter((l) => l.metricKey === k).sort((a, b) => String(a.date).localeCompare(String(b.date))).pop()
  return {
    profileKey,
    anchorDays: dayGap(subj.anchorDate, today),
    anchorLabel: subj.anchorLabel || null,
    latestDailySpasmClusters: latestOf('DAILY_SPASM_CLUSTERS')?.value ?? null,
    latestBasedEegScore: latestOf('BASED_EEG_SCORE')?.value ?? null,
    latestSystolicBp: latestOf('SYSTOLIC_BP')?.value ?? null,
    latestFastingGlucose: latestOf('FASTING_GLUCOSE')?.value ?? null,
    latestSerumPotassium: latestOf('SERUM_POTASSIUM')?.value ?? null,
    latestVgbDailyDose: latestOf('VGB_DAILY_DOSE')?.value ?? null,
    latestAsmTroughLevel: latestOf('ASM_TROUGH_LEVEL')?.value ?? null,
    latestDevDqScore: latestOf('DEV_DQ_SCORE')?.value ?? null,
    privateCount: countPrivateRecords(subj),
  }
}

export function listSubjects(db) {
  return db.prepare('SELECT profile_key, name, age_years, age_group, meta, is_demo, created_on FROM subjects ORDER BY rowid DESC').all()
    .map((r) => ({
      profileKey: r.profile_key,
      name: r.name,
      ageYears: r.age_years ?? null,
      ageGroup: r.age_group ?? 'infant',
      meta: r.meta ?? null,
      isDemo: !!r.is_demo,
      createdOn: r.created_on ?? null,
    }))
}

export function createSubject(db, { name, meta, ageYears, ageGroup } = {}) {
  const clean = String(name || '').trim()
  if (!clean) throw new Error('请填写档案名（可以是患儿小名）')
  if (clean.length > 40) throw new Error('档案名太长（≤40 字）')
  const key = 'local-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 5)
  const today = new Date().toISOString().slice(0, 10)
  const grp = ageGroup || (ageYears != null && Number(ageYears) >= 3 ? 'pediatric' : 'infant')
  db.prepare('INSERT INTO subjects (profile_key, name, age_years, age_group, meta, headline, created_on, is_demo) VALUES (?,?,?,?,?,?,?,0)')
    .run(key, clean, ageYears != null ? Number(ageYears) : null, grp, String(meta || '').trim() || null, '个人 West 综合征 / IESS 随访档案', today)
  return { profileKey: key, name: clean, isDemo: false, records: listSubjects(db) }
}

export function deleteSubject(db, profileKey) {
  const key = String(profileKey || '')
  const sub = db.prepare('SELECT is_demo FROM subjects WHERE profile_key = ?').get(key)
  if (!sub || sub.is_demo) {
    return { deleted: null, reason: '不存在或演示档案不可删除', records: listSubjects(db) }
  }
  db.exec('BEGIN')
  try {
    for (const t of CHILD_TABLES) db.prepare(`DELETE FROM ${t} WHERE profile_key = ?`).run(key)
    db.prepare('DELETE FROM subjects WHERE profile_key = ? AND is_demo = 0').run(key)
    db.exec('COMMIT')
  } catch (error) {
    db.exec('ROLLBACK')
    throw error
  }
  return { deleted: key, records: listSubjects(db) }
}

export function saveHospital(db, { profileKey, name, dept, contact, ver } = {}) {
  const key = String(profileKey || '').trim()
  if (!key) throw new Error('缺少 profileKey')
  const n = String(name || '').trim()
  if (!n) throw new Error('医院名称为必填')
  const today = new Date().toISOString().slice(0, 10)
  const info = db.prepare('INSERT INTO hospitals (profile_key, name, dept, contact, ver, created_on) VALUES (?,?,?,?,?,?)')
    .run(key, n, String(dept || ''), String(contact || ''), Math.max(1, Number(ver) || 1), today)
  return { ok: true, id: Number(info.lastInsertRowid), records: listSubjects(db) }
}

export function addRecord(db, { kind, profileKey, payload = {}, private: isPrivate } = {}) {
  const cleanKey = String(profileKey || '').trim()
  if (!cleanKey) throw new Error('缺少 profileKey')
  const sub = db.prepare('SELECT profile_key FROM subjects WHERE profile_key = ?').get(cleanKey)
  if (!sub) throw new Error('档案不存在：' + cleanKey)
  const P = payload || {}
  const priv = isPrivate ? 1 : 0
  const today = new Date().toISOString().slice(0, 10)
  let info

  if (kind === 'lab') {
    if (!P.date || P.value == null) throw new Error('评估/化验日期与数值为必填项')
    let mKey = P.metricKey
    if (!mKey && P.metric) {
      const mdef = db.prepare('SELECT key FROM metric_defs WHERE key = ? OR title = ?').get(String(P.metric), String(P.metric))
      if (!mdef) throw new Error('未知指标：' + P.metric)
      mKey = mdef.key
    }
    if (!mKey) throw new Error('缺少 metricKey 或 metric')
    info = db.prepare(`INSERT INTO lab_results
      (profile_key, metric_key, measured_on, care_phase, value, unit, ref_low, ref_high, method, org, is_private, note, ver)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,1)`)
      .run(cleanKey, mKey, P.date, P.carePhase ?? null, Number(P.value), P.unit ?? null, P.refLow ?? null, P.refHigh ?? null, P.method ?? null, P.org ?? null, priv, P.note ?? null)
  } else if (kind === 'spasm_cluster') {
    if (!P.loggedOn) throw new Error('成串痉挛日志日期为必填项')
    info = db.prepare(`INSERT INTO spasm_cluster_logs
      (profile_key, logged_on, cluster_count, spasms_per_cluster, wake_timing_note, semiology_note, video_file_ref, emergency_flag, note, is_private, ver)
      VALUES (?,?,?,?,?,?,?,?,?,?,1)`)
      .run(cleanKey, P.loggedOn, P.clusterCount ?? null, P.spasmsPerCluster ?? null, P.wakeTimingNote ?? null, P.semiologyNote ?? null, P.videoFileRef ?? null, P.emergencyFlag ? 1 : 0, P.note ?? null, priv)
  } else if (kind === 'acth_safety') {
    if (!P.loggedOn) throw new Error('ACTH / 激素安全监测日期为必填项')
    info = db.prepare(`INSERT INTO acth_steroid_safety_logs
      (profile_key, logged_on, bp_systolic_mmhg, bp_diastolic_mmhg, fasting_glucose_mmol, serum_potassium_mmol, steroid_regimen_text, infection_watch_flag, vaccine_hold_flag, cardiac_gi_note, org, note, is_private, ver)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,1)`)
      .run(cleanKey, P.loggedOn, P.bpSystolicMmhg ?? null, P.bpDiastolicMmhg ?? null, P.fastingGlucoseMmol ?? null, P.serumPotassiumMmol ?? null, P.steroidRegimenText ?? null, P.infectionWatchFlag ? 1 : 0, P.vaccineHoldFlag === false ? 0 : 1, P.cardiacGiNote ?? null, P.org ?? null, P.note ?? null, priv)
  } else if (kind === 'vgb_vision') {
    if (!P.assessedOn) throw new Error('氨己烯酸视网膜/MRI 随访日期为必填项')
    info = db.prepare(`INSERT INTO vigabatrin_vision_logs
      (profile_key, assessed_on, vgb_daily_dose_mg, weight_kg, cumulative_months, erg_visual_note, mri_t2_basal_note, movement_sleep_note, org, note, is_private, ver)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,1)`)
      .run(cleanKey, P.assessedOn, P.vgbDailyDoseMg ?? null, P.weightKg ?? null, P.cumulativeMonths ?? null, P.ergVisualNote ?? null, P.mriT2BasalNote ?? null, P.movementSleepNote ?? null, P.org ?? null, P.note ?? null, priv)
  } else if (kind === 'dev_milestone') {
    if (!P.loggedOn) throw new Error('发育里程碑记录日期为必填项')
    info = db.prepare(`INSERT INTO dev_milestone_logs
      (profile_key, logged_on, scale_kind, dq_score, eye_contact_note, gross_motor_note, rehab_plan_note, org, note, is_private, ver)
      VALUES (?,?,?,?,?,?,?,?,?,?,1)`)
      .run(cleanKey, P.loggedOn, P.scaleKind || 'gesell', P.dqScore ?? null, P.eyeContactNote ?? null, P.grossMotorNote ?? null, P.rehabPlanNote ?? null, P.org ?? null, P.note ?? null, priv)
  } else if (kind === 'eeg_mri') {
    if (!P.assessedOn || !P.modality) throw new Error('V-EEG / MRI 评估日期与检查方式为必填项')
    info = db.prepare(`INSERT INTO eeg_mri_assessments
      (profile_key, assessed_on, modality, based_score, hypsarrhythmia_flag, sleep_recorded_flag, mri_vabam_flag, report_note_verbatim, scan_org, note, is_private, ver, created_on)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,1,?)`)
      .run(cleanKey, P.assessedOn, P.modality, P.basedScore ?? null, P.hypsarrhythmiaFlag ? 1 : 0, P.sleepRecordedFlag === false ? 0 : 1, P.mriVabamFlag ? 1 : 0, P.reportNoteVerbatim ?? null, P.scanOrg ?? null, P.note ?? null, priv, today)
  } else if (kind === 'meds') {
    if (!P.name) throw new Error('药名为必填项')
    info = db.prepare('INSERT INTO meds (profile_key, name, schedule_text, since_on, note, is_private, ver) VALUES (?,?,?,?,?,?,1)')
      .run(cleanKey, P.name, P.scheduleText ?? null, P.sinceOn ?? null, P.note ?? null, priv)
  } else if (kind === 'visit_prep' || kind === 'q') {
    if (!P.content && !P.question) throw new Error('问题内容为必填项')
    info = db.prepare('INSERT INTO visit_prep_items (profile_key, item_kind, content, source_ref, selected_for_export, added_on, is_private, ver) VALUES (?,?,?,?,1,?,?,1)')
      .run(cleanKey, P.itemKind || 'question', P.content || P.question, P.sourceRef ?? null, P.addedOn ?? today, priv)
  } else if (kind === 'report') {
    if (!P.title) throw new Error('报告标题为必填项')
    info = db.prepare('INSERT INTO reports (profile_key, title, kind, reported_on, source_state, key_finding, is_private, ver, created_on) VALUES (?,?,?,?,?,?,?,1,?)')
      .run(cleanKey, P.title, P.kind ?? '医疗报告', P.reportedOn ?? today, P.sourceState ?? '原件已登记', P.keyFinding ?? null, priv, today)
  } else if (kind === 'feelings' || kind === 'feel' || kind === 'family') {
    if (!P.body) throw new Error('感受内容为必填项')
    const feelPriv = isPrivate === false ? 0 : 1
    info = db.prepare('INSERT INTO feelings_logs (profile_key, kind, noted_on, topic, body, author, is_private, ver) VALUES (?,?,?,?,?,?,?,1)')
      .run(cleanKey, P.kind || (kind === 'family' ? 'family' : 'feel'), P.notedOn ?? today, P.topic ?? null, P.body, P.author ?? '家长', feelPriv)
  } else if (kind === 'treatment' || kind === 'treat') {
    if (!P.startDate || !P.title) throw new Error('治疗日期与名称为必填项')
    info = db.prepare('INSERT INTO treatment_courses (profile_key, course_kind, title, regimen_text, start_date, end_date, session_count, cycle_count, cumulative_note, status_text, org, note, is_private, ver, created_on) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,1,?)')
      .run(cleanKey, P.courseKind || 'vigabatrin', P.title, P.regimenText ?? null, P.startDate, P.endDate ?? null, P.sessionCount ?? null, P.cycleCount ?? null, P.cumulativeNote ?? null, P.statusText ?? '进行中', P.org ?? null, P.note ?? null, priv, today)
  } else {
    throw new Error('不支持的记录类型：' + kind)
  }
  return { ok: true, id: Number(info.lastInsertRowid), kind }
}

export { filterPublicRecords, stripPrivateFromBootstrap, countPrivateRecords }
