import test from 'node:test'
import assert from 'node:assert/strict'
import '../public/trial-match.js'
const trialMatch = globalThis.TRIAL_MATCH

test('trial-match: west-syndrome trial matches positively and excludes healthy volunteers/vaccines', () => {
  const pos = trialMatch.score({ title: 'Vigabatrin in Infantile Spasms / West Syndrome', conditions: ['Infantile Spasms'], rawStudyType: 'INTERVENTIONAL', overallStatus: 'RECRUITING', hasChinaSite: true, healthyVolunteers: false }, { type: 'interventional', region: 'china' })
  assert.ok(pos.pct >= 80)
  const healthy = trialMatch.score({ title: 'Phase 1 Healthy Volunteers Study', conditions: ['Infantile Spasms'], rawStudyType: 'INTERVENTIONAL', healthyVolunteers: true }, { type: 'interventional' })
  assert.equal(healthy.pct, 0)
  assert.equal(healthy.tier, '硬性条件不满足')
})
