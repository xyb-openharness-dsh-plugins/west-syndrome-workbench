import test from 'node:test'
import assert from 'node:assert/strict'
import { openStore, closeStore, tableNames } from '../lib/db.mjs'

test('Schema 迁移建立 25 张 West 综合征 / IESS 规范表', () => {
  const db = openStore(':memory:')
  try {
    const tables = tableNames(db)
    assert.equal(tables.length, 25)
    for (const req of ['subjects', 'west_genetics_etiology', 'eeg_mri_assessments', 'treatment_courses', 'spasm_cluster_logs', 'acth_steroid_safety_logs', 'vigabatrin_vision_logs', 'dev_milestone_logs', 'trials_matches']) {
      assert.ok(tables.includes(req), `缺少表 ${req}`)
    }
  } finally {
    closeStore(db)
  }
})
