/* 小痉宝 WestPal · West 综合征 / 婴儿癫痫痉挛综合征（IESS · 罕见病 #86 / 国家目录 #509）交互工作台
 * 一图秀采用全期独立归一化平滑曲线、顶部独立治疗泳道与 194px 3D 翻转指标卡；
 * BASED 脑电图评分（BASED_EEG_SCORE，0–5 分）在一图秀仅画离散圆点不连线；
 * 私密记录（is_private=1）通过 filterPublicRecords 在看板摘要、导出、AI 上下文三出口代码级隔离。
 */
;(function (global) {
  'use strict'

  var APP_INFO = { version: '__VERSION_DISPLAY__', build: '__BUILD_DATE__' }

  var PAGES = [
    ['dashboard', '看板', ['overview', 'alerts']],
    ['metrics', '核心指标', ['cards', 'table', 'manage']],
    ['timeline', '病情一图秀', ['chart', 'tracks']],
    ['treatment', '病因脑电与治疗', ['genetics', 'eeg_mri', 'regimen_plan']],
    ['care', '激素与氨己烯酸专护', ['spasm_log', 'acth_safety', 'vgb_vision', 'dev_milestone']],
    ['trials', '临床试验', ['match', 'search', 'saved']],
    ['records', '资料与报告', ['docs', 'mineru', 'candidates']],
    ['visits', '复诊与私密', ['prep', 'feelings', 'hospitals']],
    ['settings', '本机设置', ['workspace', 'mineru', 'snapshot']]
  ]

  var SUB_LABELS = {
    overview: '总览与状态卡',
    alerts: '14 天窗口与安全预警',
    cards: '4 组 8 项翻转卡',
    table: '完整痉挛、脑电、激素安全与发育明细表',
    manage: '录入与指标管理',
    chart: '多指标一图秀',
    tracks: 'BASED 脑电图评分离散轨',
    genetics: '病因基因（TSC1/TSC2/CDKL5/STXBP1/HIE）原话',
    eeg_mri: '清醒+睡眠 V-EEG 与头颅 MRI 评估',
    regimen_plan: 'ACTH / 泼尼松龙 / 氨己烯酸 / 生酮饮食历程',
    spasm_log: '觉醒期成串痉挛与家庭视频日志',
    acth_safety: 'ACTH 四防线与禁减毒活疫苗卡',
    vgb_vision: '氨己烯酸视网膜 ERG 与 MRI 监测',
    dev_milestone: '神经发育商与追视/大运动里程碑',
    match: '三要素与粗筛匹配',
    search: '全库快照检索',
    saved: '已收藏试验',
    docs: '资料库与报告原文',
    mineru: 'MinerU 文档解析',
    candidates: '待核对候选队列',
    prep: '复诊问题与导出',
    feelings: '私密记录区',
    hospitals: '就诊医院与多学科团队',
    workspace: '本机安全资料目录',
    snapshot: '临床试验快照状态'
  }

  /* 全量叶子路由清单（供 scripts/check-probe-coverage.mjs 校验） */
  var ROUTES = [
    'dashboard/overview',
    'dashboard/alerts',
    'metrics/cards',
    'metrics/table',
    'metrics/manage',
    'timeline/chart',
    'timeline/tracks',
    'treatment/genetics',
    'treatment/eeg_mri',
    'treatment/regimen_plan',
    'care/spasm_log',
    'care/acth_safety',
    'care/vgb_vision',
    'care/dev_milestone',
    'trials/match',
    'trials/search',
    'trials/saved',
    'records/docs',
    'records/mineru',
    'records/candidates',
    'visits/prep',
    'visits/feelings',
    'visits/hospitals',
    'settings/workspace',
    'settings/mineru',
    'settings/snapshot'
  ]

  var $ = function (s, root) { return (root || document).querySelector(s) }

  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
    })
  }

  function fmtNum(v, dec) {
    if (v == null || !isFinite(Number(v))) return '—'
    var n = Number(v)
    return dec === 0 ? String(Math.round(n)) : n.toFixed(dec == null ? 1 : dec)
  }

  function dayDiff(fromIso, toIso) {
    if (!fromIso || !toIso) return null
    var a = Date.parse(fromIso + 'T00:00:00')
    var b = Date.parse(toIso + 'T00:00:00')
    if (!isFinite(a) || !isFinite(b)) return null
    return Math.round((b - a) / 86400000)
  }

  /* 三出口私密隔离唯一过滤函数（看板摘要 / 复诊导出 / AI 上下文共用） */
  function filterPublicRecords(rows) {
    return (rows || []).filter(function (row) {
      return !row.private && !row.is_private
    })
  }

  function countPrivateRecords(prof) {
    if (!prof) return 0
    var buckets = [
      prof.feelings, prof.labs, prof.spasmClusterLogs, prof.acthSteroidSafetyLogs,
      prof.vigabatrinVisionLogs, prof.devMilestoneLogs, prof.eegMriAssessments,
      prof.visitPrep, prof.reports, prof.docs
    ]
    var n = 0
    buckets.forEach(function (list) {
      (list || []).forEach(function (item) {
        if (item && (item.private || item.is_private)) n++
      })
    })
    return n
  }

  var HOME_EXACT_RE = /^(\/Users\/[^/]+|\/home\/[^/]+|\/root|[A-Za-z]:\\Users\\[^\\]+)$/i
  var FORBIDDEN_DIR_RE = /((Desktop|桌面)$|(Downloads?|下载(夹)?)$|^(\/tmp|\/private\/tmp|\/var\/folders\/|\/private\/var\/folders\/))/i
  function isForbiddenDir(dir) {
    var clean = String(dir || '').trim()
    if (!clean) return true
    return HOME_EXACT_RE.test(clean) || FORBIDDEN_DIR_RE.test(clean)
  }

  var state = {
    profileId: '',
    page: 'dashboard',
    sub: {},
    theme: 'healing-paper',
    largeFont: false,
    range: 'all',
    zoom: 100,
    sel: ['DAILY_SPASM_CLUSTERS', 'BASED_EEG_SCORE', 'SYSTOLIC_BP', 'DEV_DQ_SCORE'],
    showEpisodes: true,
    flipped: {},
    pinnedPoint: null,
    trialKw: '',
    trialType: 'all',
    trialRegion: 'all',
    trialSubtype: 'all',
    trialRecords: null,
    trialSnapshotTotal: null,
    dataRoot: '',
    mineruConfigured: false,
    mineruMasked: '',
    mineruJobs: [],
    mineruCandidates: [
      { id: 'cand-1', target: 'lab', metricKey: 'BASED_EEG_SCORE', date: '2026-11-24', value: 2, unit: '分', source: '4小时清醒+睡眠V-EEG复查报告.pdf', note: '待人工核对 BASED 评分后写入本机库' },
      { id: 'cand-2', target: 'lab', metricKey: 'SERUM_POTASSIUM', date: '2026-11-24', value: 4.15, unit: 'mmol/L', source: '儿科电解质与血糖复查单.pdf', note: '待核对同院检验单单位后入库' }
    ]
  }

  function data() { return global.DEMO_DATA || { TODAY: '2026-11-26', METRIC_GROUPS: [], METRIC_DEFS: [], TRIAL_SAMPLES: [], profiles: [] } }
  function profiles() { return data().profiles || [] }
  function curProfile() {
    var list = profiles()
    return list.find(function (p) { return p.id === state.profileId }) || list[0] || null
  }
  function metricDefs() { return data().METRIC_DEFS || [] }
  function metricByKey(k) { return metricDefs().find(function (m) { return m.key === k }) || null }
  function curSub(pageId) {
    var p = PAGES.find(function (x) { return x[0] === pageId }) || PAGES[0]
    var subs = p[2]
    var s = state.sub[p[0]]
    return subs.indexOf(s) >= 0 ? s : subs[0]
  }

  function apiUrl(path) {
    var base = global.WEST_API_BASE || ''
    return base + path
  }

  function toast(msg) {
    var el = $('#toast')
    if (!el) return
    el.textContent = msg
    el.classList.add('show')
    clearTimeout(toast._t)
    toast._t = setTimeout(function () { el.classList.remove('show') }, 2600)
  }

  function sendDraftToAgent(text) {
    var payload = { type: 'west:agent-draft', text: String(text || '').trim() }
    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage(payload, '*')
      }
    } catch (_) {}
    var inp = $('#agent-input')
    if (inp) {
      inp.value = payload.text
      var pane = $('#agent-pane')
      if (pane && pane.classList.contains('collapsed')) pane.classList.remove('collapsed')
      inp.focus()
    }
    toast('已填入 AI 对话草稿框（只填不自动发送，已剔除私密记录）')
  }

  function labsFor(prof, key, rangeKey) {
    var list = filterPublicRecords(prof && prof.labs).filter(function (l) {
      return l.metricKey === key && l.date
    }).sort(function (a, b) {
      return String(a.date).localeCompare(String(b.date))
    })
    if (!rangeKey || rangeKey === 'all' || !list.length) return list
    var end = Date.parse((data().TODAY || '2026-11-26') + 'T00:00:00')
    var days = rangeKey === '3m' ? 92 : rangeKey === '6m' ? 185 : 366
    return list.filter(function (l) {
      var t = Date.parse(l.date + 'T00:00:00')
      return isFinite(t) && (end - t) / 86400000 <= days
    })
  }

  function smoothPath(pts) {
    if (!pts || !pts.length) return ''
    if (pts.length === 1) return ''
    if (pts.length === 2) return 'M ' + pts[0].x.toFixed(1) + ' ' + pts[0].y.toFixed(1) + ' L ' + pts[1].x.toFixed(1) + ' ' + pts[1].y.toFixed(1)
    var d = 'M ' + pts[0].x.toFixed(1) + ' ' + pts[0].y.toFixed(1)
    for (var i = 0; i < pts.length - 1; i++) {
      var p0 = pts[i - 1] || pts[i]
      var p1 = pts[i]
      var p2 = pts[i + 1]
      var p3 = pts[i + 2] || p2
      var cp1x = p1.x + (p2.x - p0.x) / 6
      var cp1y = p1.y + (p2.y - p0.y) / 6
      var cp2x = p2.x - (p3.x - p1.x) / 6
      var cp2y = p2.y - (p3.y - p1.y) / 6
      d += ' C ' + cp1x.toFixed(1) + ' ' + cp1y.toFixed(1) + ', ' + cp2x.toFixed(1) + ' ' + cp2y.toFixed(1) + ', ' + p2.x.toFixed(1) + ' ' + p2.y.toFixed(1)
    }
    return d
  }

  function renderProfileSelect() {
    var sel = $('#profile-select')
    var meta = $('#profile-meta')
    if (!sel) return
    var list = profiles()
    var p = curProfile()
    if (!state.profileId && p) state.profileId = p.id
    sel.innerHTML = list.map(function (item) {
      var mark = item.isDemo === false ? '（真实）' : ''
      return '<option value="' + esc(item.id) + '"' + (item.id === state.profileId ? ' selected' : '') + '>' + esc(item.name) + mark + '</option>'
    }).join('')
    if (meta && p) {
      meta.textContent = p.meta || 'West 综合征 / IESS 随访档案'
    }
  }

  function renderNav() {
    var nav = $('#nav')
    if (!nav) return
    nav.innerHTML = PAGES.map(function (p, idx) {
      var active = p[0] === state.page
      return '<button type="button" class="nav-item' + (active ? ' active' : '') + '" data-page="' + esc(p[0]) + '" aria-current="' + (active ? 'page' : 'false') + '">' +
        '<span class="nav-num">' + (idx + 1) + '</span>' +
        '<span>' + esc(p[1]) + '</span>' +
      '</button>'
    }).join('')
  }

  function renderTopAndSubtabs() {
    var p = PAGES.find(function (x) { return x[0] === state.page }) || PAGES[0]
    var sub = curSub(p[0])
    var t = $('#page-title')
    var s = $('#page-sub')
    if (t) t.textContent = p[1]
    if (s) s.textContent = SUB_LABELS[sub] || sub
    var bar = $('#subtabs')
    if (bar) {
      bar.innerHTML = p[2].map(function (sid) {
        var active = sid === sub
        return '<button type="button" role="tab" aria-selected="' + active + '" class="subtab' + (active ? ' active' : '') + '" data-sub="' + esc(sid) + '">' + esc(SUB_LABELS[sid] || sid) + '</button>'
      }).join('')
    }
  }

  function shortTitleOf(def) {
    var map = {
      DAILY_SPASM_CLUSTERS: '每日痉挛串数',
      BASED_EEG_SCORE: 'BASED 评分',
      SYSTOLIC_BP: '收缩压',
      FASTING_GLUCOSE: '空腹血糖',
      SERUM_POTASSIUM: '血清钾',
      VGB_DAILY_DOSE: 'VGB 日剂量',
      ASM_TROUGH_LEVEL: 'ASM 谷浓度',
      DEV_DQ_SCORE: '发育商 DQ'
    }
    return map[def.key] || def.shortTitle || def.title
  }

  function isDiscrete(def) {
    return Boolean(def && (def.discrete || def.chartMode === 'discrete_node' || def.chartMode === 'dots'))
  }

  function metricCardHtml(prof, def) {
    var rows = labsFor(prof, def.key, 'all')
    var latest = rows[rows.length - 1]
    var prev = rows.length > 1 ? rows[rows.length - 2] : null
    var flipped = Boolean(state.flipped[def.key])
    var valText = latest ? fmtNum(latest.value, def.decimals) : '—'
    var deltaText = '仅 1 条记录'
    if (latest && prev && isFinite(latest.value) && isFinite(prev.value)) {
      var diff = latest.value - prev.value
      if (def.changeMode === 'pct' && prev.value !== 0) {
        var pct = (diff / Math.abs(prev.value)) * 100
        deltaText = (diff >= 0 ? '+' : '') + pct.toFixed(1) + '% 较前次'
      } else {
        deltaText = (diff >= 0 ? '+' : '') + fmtNum(diff, def.decimals) + ' ' + def.unit + ' 较前次'
      }
    } else if (!latest) {
      deltaText = '暂无记录'
    }

    var badge = ''
    if (latest && def.key === 'DAILY_SPASM_CLUSTERS') {
      badge = latest.value === 0 ? '<span class="tag ok">0 串 · 临床无发作</span>' : '<span class="tag warn">≥1 串 · 活动期关注</span>'
    } else if (latest && def.key === 'BASED_EEG_SCORE') {
      badge = latest.value >= 4 ? '<span class="tag warn">≥4 分 高度失律</span>' : (latest.value <= 2 ? '<span class="tag ok">≤2 分 脑电改善</span>' : '<span class="tag">3 分 中度放电</span>')
    } else if (latest && def.key === 'SYSTOLIC_BP') {
      badge = latest.value >= 120 ? '<span class="tag warn">≥120 急诊红旗</span>' : (latest.value > 105 ? '<span class="tag warn">&gt;105 激素高血压</span>' : '<span class="tag ok">70–100 参考窗</span>')
    } else if (latest && def.key === 'FASTING_GLUCOSE') {
      badge = latest.value > 7.0 ? '<span class="tag warn">&gt;7.0 激素高血糖</span>' : (latest.value < 3.3 ? '<span class="tag warn">&lt;3.3 低血糖红旗</span>' : '<span class="tag ok">3.9–6.1 参考窗</span>')
    } else if (latest && def.key === 'SERUM_POTASSIUM') {
      badge = latest.value <= 3.0 ? '<span class="tag warn">≤3.0 低钾危象</span>' : (latest.value < 3.5 ? '<span class="tag warn">&lt;3.5 低钾预警</span>' : '<span class="tag ok">3.5–5.3 参考窗</span>')
    } else if (latest && def.key === 'VGB_DAILY_DOSE') {
      badge = latest.value === 0 ? '<span class="tag">未用药</span>' : '<span class="tag ok">维持随访 · 查 ERG</span>'
    } else if (latest && def.key === 'ASM_TROUGH_LEVEL') {
      badge = latest.value >= 10 && latest.value <= 100 ? '<span class="tag ok">谷浓度参考窗</span>' : '<span class="tag warn">窗外关注</span>'
    } else if (latest && def.key === 'DEV_DQ_SCORE') {
      badge = latest.value >= 85 ? '<span class="tag ok">≥85 正常范围</span>' : (latest.value < 70 ? '<span class="tag warn">&lt;70 发育迟缓关注</span>' : '<span class="tag">追赶随访中</span>')
    } else if (latest) {
      badge = '<span class="tag">已记录</span>'
    }

    var spark = ''
    if (rows.length >= 2 && !isDiscrete(def)) {
      var vals = rows.map(function (r) { return Number(r.value) })
      var minV = Math.min.apply(null, vals)
      var maxV = Math.max.apply(null, vals)
      var span = (maxV - minV) || 1
      var pts = rows.map(function (r, i) {
        var x = 8 + (i / (rows.length - 1)) * 164
        var y = 34 - ((Number(r.value) - minV) / span) * 26
        return { x: x, y: y }
      })
      spark = '<svg class="spark" viewBox="0 0 180 40" aria-hidden="true"><path d="' + smoothPath(pts) + '" fill="none" stroke="' + esc(def.color) + '" stroke-width="2.2" pathLength="1"/></svg>'
    } else if (rows.length >= 1) {
      var dots = rows.map(function (r, i) {
        var x = rows.length === 1 ? 90 : 12 + (i / (rows.length - 1)) * 156
        return '<circle cx="' + x.toFixed(1) + '" cy="20" r="4" fill="' + esc(def.color) + '"/>'
      }).join('')
      spark = '<svg class="spark" viewBox="0 0 180 40" aria-hidden="true">' + dots + '</svg>'
    }

    var historyHtml = rows.slice(-4).reverse().map(function (r) {
      return '<li><span>' + esc(r.date) + '</span><b>' + fmtNum(r.value, def.decimals) + ' ' + esc(def.unit) + '</b></li>'
    }).join('') || '<li class="muted">暂无历史测量</li>'

    return '<div class="flip-card' + (flipped ? ' flipped' : '') + '" data-flip="' + esc(def.key) + '">' +
      '<div class="flip-inner">' +
        '<div class="flip-face flip-front">' +
          '<div class="fc-head"><span class="fc-title">' + esc(shortTitleOf(def)) + '</span>' + badge + '</div>' +
          '<div class="fc-val"><strong style="color:' + esc(def.color) + '">' + esc(valText) + '</strong><span>' + esc(def.unit) + '</span></div>' +
          spark +
          '<div class="fc-foot"><span>' + esc(deltaText) + '</span><span class="fc-hint">点击翻转看明细 ↻</span></div>' +
        '</div>' +
        '<div class="flip-face flip-back">' +
          '<div class="fc-head"><strong>' + esc(def.title) + '</strong><span class="fc-hint">↻ 返回</span></div>' +
          '<p class="fc-ref">' + esc(def.refText || def.note || '') + '</p>' +
          '<ul class="fc-hist">' + historyHtml + '</ul>' +
        '</div>' +
      '</div>' +
    '</div>'
  }

  function etiologyLabel(cat) {
    var map = {
      structural_genetic_tsc: '结构性-遗传性（TSC 结节性硬化）',
      genetic_dee: '早发遗传性 DEE（CDKL5/STXBP1/ARX）',
      acquired_hie: '获得性围产期结构性脑损伤（HIE）',
      metabolic: '先天代谢病因排查',
      unknown: '病因待查（MRI/WES 随访）'
    }
    return map[cat] || cat || '待补充'
  }

  function renderDashboard(prof, sub) {
    var today = data().TODAY || '2026-11-26'
    var anchorDays = dayDiff(prof.anchorDate, today)
    var privCount = countPrivateRecords(prof)
    var publicLabs = filterPublicRecords(prof.labs)
    var spasm = labsFor(prof, 'DAILY_SPASM_CLUSTERS', 'all').pop()
    var based = labsFor(prof, 'BASED_EEG_SCORE', 'all').pop()
    var bp = labsFor(prof, 'SYSTOLIC_BP', 'all').pop()
    var pot = labsFor(prof, 'SERUM_POTASSIUM', 'all').pop()
    var vgb = labsFor(prof, 'VGB_DAILY_DOSE', 'all').pop()
    var dq = labsFor(prof, 'DEV_DQ_SCORE', 'all').pop()
    var gen = (prof.genetics && prof.genetics[0]) || {}
    var vax = gen.vaccineGuard || {}

    if (sub === 'alerts') {
      var openPrep = filterPublicRecords(prof.visitPrep).filter(function (v) { return !v.answeredOn })
      return '<section class="card">' +
        '<div class="card-head"><div><h2>14 天黄金治疗窗与安全预警</h2><p>仅汇总非私密客观记录，解读与方案调整归小儿神经科及多学科主诊医生</p></div>' +
        '<button type="button" class="btn-primary" data-action="draft-visit">送到 AI 整理</button></div>' +
        '<div class="grid-3">' +
          '<div class="stat-box"><span>病因基因与起病治疗窗</span><strong>' + esc(etiologyLabel(gen.etiologyCategory)) + '</strong><small>' + esc(gen.geneVariantText || '病历原文照录 · 系统不推算') + (gen.leadTimeDays != null ? ' · 起病至一线 ' + gen.leadTimeDays + ' 天' : '') + '</small></div>' +
          '<div class="stat-box"><span>ACTH / 激素四防与活疫苗禁令</span><strong>收缩压 ' + (bp ? fmtNum(bp.value, 0) + ' mmHg' : '—') + '</strong><small>血钾：' + (pot ? fmtNum(pot.value, 2) + ' mmol/L' : '—') + ' · ' + esc(vax.liveVaccineHold ? '激素/停药期严禁接种减毒活疫苗' : '按儿保与神经科评估接种') + '</small></div>' +
          '<div class="stat-box"><span>电-临床与 VGB 随访摘要</span><strong>' + (spasm ? fmtNum(spasm.value, 0) + ' 串/d' : '—') + ' · BASED ' + (based ? fmtNum(based.value, 0) + ' 分' : '—') + '</strong><small>VGB：' + (vgb ? fmtNum(vgb.value, 0) + ' mg/d' : '未用药') + ' · 发育商 DQ：' + (dq ? fmtNum(dq.value, 0) + ' 分' : '—') + '</small></div>' +
        '</div>' +
        '<h3 class="sub-h3">待问小儿神经门诊清单（' + openPrep.length + ' 条）</h3>' +
        '<ul class="list">' + (openPrep.map(function (v) {
          return '<li><div><strong>' + esc(v.content) + '</strong><small>' + esc(v.sourceRef || '') + ' · ' + esc(v.addedOn || '') + '</small></div></li>'
        }).join('') || '<li class="muted">暂无待问条目</li>') + '</ul>' +
      '</section>'
    }

    var dashKeys = (prof.dashKeys && prof.dashKeys.length >= 4) ? prof.dashKeys.slice(0, 4) : ['DAILY_SPASM_CLUSTERS', 'BASED_EEG_SCORE', 'SYSTOLIC_BP', 'DEV_DQ_SCORE']
    var cards = dashKeys.map(function (k) {
      var def = metricByKey(k)
      return def ? metricCardHtml(prof, def) : ''
    }).join('')

    return '<section class="card hero-card">' +
      '<div class="hero-top">' +
        '<div>' +
          '<span class="pill-tag">West 综合征 / IESS · 罕见病 #86 · 国家目录 #509</span>' +
          '<h2>' + esc(prof.name) + ' · ' + esc(prof.meta || 'IESS 随访档案') + '</h2>' +
          '<p class="hero-lead">' + esc(prof.headline || '已建立本机随访档案，可记录每日痉挛串数、V-EEG BASED 评分、ACTH 血压/血钾/血糖、氨己烯酸日剂量与发育商 DQ。') + '</p>' +
        '</div>' +
        '<div class="hero-actions">' +
          '<button type="button" class="btn-primary" data-action="add-lab">＋ 记录指标/脑电</button>' +
          '<button type="button" class="btn-ghost" data-open="report">查看基因/V-EEG报告</button>' +
          '<button type="button" class="btn-ghost" data-open="labs">监测明细</button>' +
          '<button type="button" class="btn-ghost" data-open="chart">全屏一图秀</button>' +
          '<button type="button" class="btn-ghost" data-action="go-page" data-to="timeline">查看一图秀</button>' +
        '</div>' +
      '</div>' +
      '<div class="grid-4">' +
        '<div class="stat-box"><span>距离' + esc(prof.anchorLabel || '一线启动锚点') + '</span><strong>' + (anchorDays != null ? anchorDays + ' 天' : '—') + '</strong><small>' + esc(prof.anchorDate || '未设锚点') + '</small></div>' +
        '<div class="stat-box"><span>公开监测条数</span><strong>' + publicLabs.length + ' 条</strong><small>私密记录已隔离（' + privCount + ' 条）</small></div>' +
        '<div class="stat-box"><span>痉挛串数 / BASED 评分</span><strong>' + (spasm ? fmtNum(spasm.value, 0) + ' 串/d' : '—') + ' · ' + (based ? fmtNum(based.value, 0) + ' 分' : '—') + '</strong><small>收缩压 ' + (bp ? fmtNum(bp.value, 0) + ' mmHg' : '—') + ' · 血钾 ' + (pot ? fmtNum(pot.value, 2) : '—') + '</small></div>' +
        '<div class="stat-box"><span>已收藏临床试验</span><strong>' + (prof.savedTrials || []).length + ' 项</strong><small>快照 35 条 · 登记状态未核实</small></div>' +
      '</div>' +
    '</section>' +
    '<section class="card"><div class="card-head"><div><h2>核心 4 项快速状态卡（点击可 3D 翻转）</h2><p>完整 4 组 8 项请在「核心指标」查看</p></div>' +
    '<button type="button" class="btn-ghost" data-action="go-page" data-to="metrics">查看全部 8 项 →</button></div>' +
    '<div class="cards-grid">' + cards + '</div></section>'
  }

  function renderMetrics(prof, sub) {
    if (sub === 'table') {
      var rows = filterPublicRecords(prof.labs).slice().sort(function (a, b) {
        return String(b.date || '').localeCompare(String(a.date || ''))
      })
      return '<section class="card">' +
        '<div class="card-head"><div><h2>完整痉挛、脑电、激素安全与发育监测明细表</h2><p>仅显示公开记录；不同 carePhase / method / org 不跨组合并</p></div>' +
        '<button type="button" class="btn-primary" data-action="add-lab">＋ 录入新监测</button></div>' +
        '<div class="table-wrap"><table class="tbl"><thead><tr><th>日期</th><th>指标</th><th>数值</th><th>随访阶段</th><th>方法/机构</th><th>备注</th></tr></thead><tbody>' +
        (rows.map(function (r) {
          var def = metricByKey(r.metricKey)
          return '<tr><td>' + esc(r.date || '—') + '</td><td>' + esc(def ? shortTitleOf(def) : r.metricKey) + '</td><td><b>' + fmtNum(r.value, def ? def.decimals : 1) + '</b> ' + esc(r.unit || '') + '</td><td>' + esc(r.carePhase || '—') + '</td><td>' + esc((r.method || '') + ' ' + (r.org || '')) + '</td><td>' + esc(r.note || '') + '</td></tr>'
        }).join('') || '<tr><td colspan="6" class="muted">暂无监测记录</td></tr>') +
        '</tbody></table></div></section>'
    }

    if (sub === 'manage') {
      return '<section class="card">' +
        '<div class="card-head"><div><h2>录入与指标管理</h2><p>新增痉挛串数、BASED 脑电评分、ACTH 血压/血钾/血糖、氨己烯酸日剂量、ASM 谷浓度或发育商记录</p></div></div>' +
        '<div class="grid-3">' +
          '<button type="button" class="action-tile" data-action="add-lab"><strong>＋ 录入化验 / 脑电指标</strong><span>8 项核心指标单条录入并同步一图秀</span></button>' +
          '<button type="button" class="action-tile" data-action="add-spasm"><strong>＋ 打卡觉醒期成串痉挛</strong><span>记录串数、每串下数、觉醒时段与家庭视频名</span></button>' +
          '<button type="button" class="action-tile" data-action="add-treatment"><strong>＋ 记录治疗事件</strong><span>ACTH、大剂量泼尼松龙、氨己烯酸、生酮饮食与外科评估</span></button>' +
        '</div>' +
      '</section>'
    }

    return (data().METRIC_GROUPS || []).map(function (g) {
      var defs = metricDefs().filter(function (m) { return m.category === g.key })
      return '<section class="card">' +
        '<div class="card-head"><div><h2>' + esc(g.title) + '</h2><p>' + esc(g.desc || '') + '</p></div></div>' +
        '<div class="cards-grid">' + defs.map(function (d) { return metricCardHtml(prof, d) }).join('') + '</div>' +
      '</section>'
    }).join('')
  }

  function swimColor(kind) {
    if (kind === 'vigabatrin') return '#0891b2'
    if (kind === 'acth') return '#c84b31'
    if (kind === 'prednisolone') return '#b45309'
    if (kind === 'ketogenic_diet') return '#059669'
    if (kind === 'asm_adjunct') return '#4f46e5'
    if (kind === 'epilepsy_surgery') return '#7c3aed'
    return '#1e5a8a'
  }

  function renderOneChart(prof) {
    var defs = metricDefs()
    var picked = state.sel.filter(function (k) { return metricByKey(k) })
    var series = picked.map(function (k) {
      var def = metricByKey(k)
      var rows = labsFor(prof, k, state.range)
      return { def: def, rows: rows }
    })

    var allDates = []
    series.forEach(function (s) {
      s.rows.forEach(function (r) { if (r.date && allDates.indexOf(r.date) < 0) allDates.push(r.date) })
    })
    ;(prof.treatments || []).forEach(function (t) {
      if (t.startDate && allDates.indexOf(t.startDate) < 0) allDates.push(t.startDate)
      if (t.endDate && allDates.indexOf(t.endDate) < 0) allDates.push(t.endDate)
    })
    allDates.sort()
    if (!allDates.length) allDates = [data().TODAY || '2026-11-26']

    var tMin = Date.parse(allDates[0] + 'T00:00:00')
    var tMax = Date.parse(allDates[allDates.length - 1] + 'T00:00:00')
    var tSpan = Math.max(86400000, tMax - tMin)
    var W = 820, H = 324
    var padL = 46, padR = 76, padT = 72, padB = 34
    var plotW = W - padL - padR
    var plotH = H - padT - padB

    function xOf(iso) {
      var t = Date.parse(iso + 'T00:00:00')
      if (!isFinite(t)) return padL
      return padL + ((t - tMin) / tSpan) * plotW
    }

    var swimHtml = ''
    if (state.showEpisodes) {
      var trs = prof.treatments || []
      swimHtml = '<g class="swimlanes">' + trs.map(function (t, idx) {
        var x1 = xOf(t.startDate)
        var x2 = t.endDate ? xOf(t.endDate) : (padL + plotW)
        var y = 12 + (idx % 3) * 18
        var color = swimColor(t.courseKind)
        if (Math.abs(x2 - x1) < 6) {
          return '<polygon points="' + x1.toFixed(1) + ',' + (y - 5) + ' ' + (x1 + 5).toFixed(1) + ',' + y + ' ' + x1.toFixed(1) + ',' + (y + 5) + ' ' + (x1 - 5).toFixed(1) + ',' + y + '" fill="' + color + '"/>' +
            '<line x1="' + x1.toFixed(1) + '" y1="' + padT + '" x2="' + x1.toFixed(1) + '" y2="' + (H - padB) + '" stroke="' + color + '" stroke-dasharray="3,3" opacity="0.35"/>' +
            '<text x="' + (x1 + 8).toFixed(1) + '" y="' + (y + 4) + '" font-size="11" fill="' + color + '">' + esc(t.title) + '</text>'
        }
        return '<rect x="' + x1.toFixed(1) + '" y="' + (y - 6) + '" width="' + Math.max(8, x2 - x1).toFixed(1) + '" height="12" rx="6" fill="' + color + '" opacity="0.22" stroke="' + color + '"/>' +
          '<text x="' + (x1 + 6).toFixed(1) + '" y="' + (y + 4) + '" font-size="10.5" fill="' + color + '">' + esc(t.title) + '</text>'
      }).join('') + '</g>'
    }

    var gridHtml = [0, 0.25, 0.5, 0.75, 1].map(function (frac) {
      var y = padT + (1 - frac) * plotH
      return '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y.toFixed(1) + '" stroke="#cfe0ee" stroke-dasharray="2,3"/>'
    }).join('')

    var endCandidates = []
    var curvesBody = series.map(function (s) {
      var def = s.def
      var rows = s.rows
      if (!rows.length) return ''
      var disc = isDiscrete(def)
      var vals = rows.map(function (r) { return Number(r.value) })
      var minV = disc ? 0 : Math.min.apply(null, vals)
      var maxV = disc ? 5 : Math.max.apply(null, vals)
      var span = (maxV - minV) || 1
      var pts = rows.map(function (r) {
        var norm = (Number(r.value) - minV) / span
        return {
          x: xOf(r.date),
          y: padT + (1 - norm) * plotH,
          row: r
        }
      })
      var pathEl = ''
      if (!disc && pts.length >= 2) {
        pathEl = '<path class="curve-path" data-metric="' + esc(def.key) + '" d="' + smoothPath(pts) + '" fill="none" stroke="' + esc(def.color) + '" stroke-width="2.6" pathLength="1"/>'
      }
      var dotsEl = pts.map(function (pt, idx) {
        var r = disc ? 6 : 4.5
        return '<circle class="chart-dot" cx="' + pt.x.toFixed(1) + '" cy="' + pt.y.toFixed(1) + '" r="' + r + '" fill="' + esc(def.color) + '" stroke="#fff" stroke-width="1.5" data-pin-metric="' + esc(def.key) + '" data-pin-idx="' + idx + '"><title>' + esc(shortTitleOf(def) + ' ' + pt.row.date + ': ' + pt.row.value + ' ' + def.unit) + '</title></circle>'
      }).join('')
      var lastPt = pts[pts.length - 1]
      if (lastPt) {
        endCandidates.push({
          x: lastPt.x + 8,
          y: Math.max(padT + 10, Math.min(H - padB - 4, lastPt.y)),
          color: def.color,
          text: fmtNum(lastPt.row.value, def.decimals) + ' ' + def.unit
        })
      }
      return '<g data-series="' + esc(def.key) + '">' + pathEl + dotsEl + '</g>'
    }).join('')
    endCandidates.sort(function (a, b) { return a.y - b.y })
    for (var ei = 1; ei < endCandidates.length; ei++) {
      if (endCandidates[ei].y - endCandidates[ei - 1].y < 16) {
        endCandidates[ei].y = endCandidates[ei - 1].y + 16
      }
    }
    var maxEndY = H - padB - 4
    if (endCandidates.length && endCandidates[endCandidates.length - 1].y > maxEndY) {
      endCandidates[endCandidates.length - 1].y = maxEndY
      for (var ej = endCandidates.length - 2; ej >= 0; ej--) {
        if (endCandidates[ej + 1].y - endCandidates[ej].y < 16) {
          endCandidates[ej].y = endCandidates[ej + 1].y - 16
        }
      }
    }
    var endLabelsHtml = endCandidates.map(function (c) {
      return '<text x="' + c.x.toFixed(1) + '" y="' + c.y.toFixed(1) + '" font-size="11" font-weight="600" fill="' + esc(c.color) + '">' + esc(c.text) + '</text>'
    }).join('')
    var curvesHtml = curvesBody + endLabelsHtml

    var tickFracs = [0, 0.25, 0.5, 0.75, 1]
    var axisHtml = tickFracs.map(function (f, i) {
      var ts = new Date(tMin + f * tSpan)
      var lbl = ts.getFullYear() + '.' + String(ts.getMonth() + 1).padStart(2, '0')
      var x = padL + f * plotW
      var anchor = i === 0 ? 'start' : (i === tickFracs.length - 1 ? 'end' : 'middle')
      return '<text x="' + x.toFixed(1) + '" y="' + (H - 10) + '" font-size="10.5" fill="#50677d" text-anchor="' + anchor + '">' + esc(lbl) + '</text>'
    }).join('')

    var legendHtml = '<div class="chart-legend">' + series.map(function (s) {
      var d = s.def, rs = s.rows
      if (!rs.length) return '<span><i style="background:' + esc(d.color) + '"></i><b>' + esc(shortTitleOf(d)) + '</b><em>暂无记录</em></span>'
      var vs = rs.map(function (r) { return Number(r.value) })
      var last = rs[rs.length - 1]
      var lo = fmtNum(Math.min.apply(null, vs), d.decimals), hi = fmtNum(Math.max.apply(null, vs), d.decimals)
      return '<span><i style="background:' + esc(d.color) + '"></i><b>' + esc(shortTitleOf(d)) + ' ' + esc(fmtNum(last.value, d.decimals)) + ' ' + esc(d.unit) + '</b><em>全期 ' + esc(lo) + '–' + esc(hi) + '（' + rs.length + '点' + (isDiscrete(d) ? ' · 离散不连线' : '') + '）</em></span>'
    }).join('') + '</div>'

    var swimLegendHtml = (state.showEpisodes && (prof.treatments || []).length)
      ? '<div class="swim-legend">' + (prof.treatments || []).map(function (t) {
          var color = swimColor(t.courseKind)
          return '<span><i style="background:' + color + '"></i>' + esc(t.title) + '（' + esc(t.startDate || '') + (t.endDate ? ' 至 ' + esc(t.endDate) : ' 至今') + '）</span>'
        }).join('') + '</div>' : ''

    var checks = defs.map(function (d) {
      var checked = state.sel.indexOf(d.key) >= 0
      return '<label class="chk-pill' + (checked ? ' on' : '') + '">' +
        '<input type="checkbox" data-pick-metric="' + esc(d.key) + '"' + (checked ? ' checked' : '') + '>' +
        '<span class="dot" style="background:' + esc(d.color) + '"></span>' +
        '<span>' + esc(shortTitleOf(d)) + (isDiscrete(d) ? '（离散）' : '') + '</span>' +
      '</label>'
    }).join('')

    var pinBox = ''
    if (state.pinnedPoint) {
      var pp = state.pinnedPoint
      pinBox = '<div class="pin-box"><strong>已固定点位：' + esc(pp.title) + '</strong> · ' + esc(pp.date) + ' · <b>' + esc(pp.value) + ' ' + esc(pp.unit) + '</b>（' + esc(pp.org || '家长/门诊') + '）<button type="button" class="btn-mini" data-action="go-page" data-to="records">查看原始报告</button></div>'
    }

    return '<section class="card">' +
      '<div class="card-head"><div><h2>多指标病情一图秀</h2><p>各指标按全期范围独立归一化（0–100% 相对走势），顶部泳道展示 ACTH / 泼尼松龙 / 氨己烯酸 / 生酮饮食历程；BASED 脑电图评分（0–5 分）严格仅画离散圆点不连线</p></div>' +
      '<div class="toolbar">' +
        '<select id="chart-range" aria-label="时间窗">' +
          '<option value="all"' + (state.range === 'all' ? ' selected' : '') + '>全部时间</option>' +
          '<option value="1y"' + (state.range === '1y' ? ' selected' : '') + '>近 1 年</option>' +
          '<option value="6m"' + (state.range === '6m' ? ' selected' : '') + '>近 6 个月</option>' +
          '<option value="3m"' + (state.range === '3m' ? ' selected' : '') + '>近 3 个月</option>' +
        '</select>' +
        '<label class="chk-pill' + (state.showEpisodes ? ' on' : '') + '"><input type="checkbox" id="toggle-episodes"' + (state.showEpisodes ? ' checked' : '') + '><span>显示治疗泳道</span></label>' +
      '</div></div>' +
      '<div class="metric-picker">' + checks + '</div>' +
      legendHtml +
      '<div class="chart-wrap"><svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="West 综合征多指标一图秀">' +
        swimHtml + gridHtml + curvesHtml + axisHtml +
      '</svg></div>' +
      '<p class="chart-note">↑ 每条数值线按该指标全期范围独立归一化（0–100%），不代表不同指标数值可比；点击圆点可固定查看来源</p>' +
      pinBox +
      swimLegendHtml +
    '</section>'
  }

  function renderTimeline(prof, sub) {
    if (sub === 'tracks') {
      var basedRows = labsFor(prof, 'BASED_EEG_SCORE', 'all')
      return '<section class="card">' +
        '<div class="card-head"><div><h2>BASED 脑电图评分轨（2021 版 · 0–5 分离散节点）</h2><p>4–5 分提示高度失律，≤2 分且无痉挛为电-临床缓解参考；离散节点不强行连续插值</p></div></div>' +
        '<ul class="list">' + (basedRows.map(function (r) {
          return '<li><div><strong>' + esc(r.date) + ' · BASED ' + esc(r.value) + ' 分</strong> <span class="tag ' + (r.value >= 4 ? 'warn' : (r.value <= 2 ? 'ok' : '')) + '">' + (r.value >= 4 ? '高度失律区间' : (r.value <= 2 ? '缓解参考区间' : '中度放电')) + '</span><small>' + esc(r.note || r.carePhase || '') + ' · ' + esc(r.org || '') + '</small></div></li>'
        }).join('') || '<li class="muted">暂无 V-EEG BASED 评分记录</li>') + '</ul>' +
      '</section>'
    }
    return renderOneChart(prof)
  }

  function modalityLabel(m) {
    var map = {
      veeg_sleep: '清醒+睡眠 V-EEG（2021 BASED）',
      veeg_routine: '常规脑电图',
      brain_mri_3t: '3.0T 头颅 MRI（癫痫序列）',
      mri_vgb_t2: '头颅 MRI T2/DWI（VGB 基底节监测）',
      cardiac_echo: '心脏超声（ACTH 室间隔/TSC 横纹肌瘤）'
    }
    return map[m] || m || '检查评估'
  }

  function renderTreatment(prof, sub) {
    var gen = (prof.genetics && prof.genetics[0]) || {}
    var nc = gen.neurocutaneous || {}
    var b6 = gen.metabolicB6 || {}
    var vax = gen.vaccineGuard || {}
    var addBtn = '<button type="button" class="btn-primary" data-action="add-treatment">＋ 记录新治疗事件</button>'

    if (sub === 'genetics') {
      return '<section class="card">' +
        '<div class="card-head"><div><h2>病因基因（TSC1/TSC2/CDKL5/STXBP1/ARX/HIE）原话</h2><p>仅原话照录主治医生病历、Trio-WES 基因报告、血尿代谢筛查与神经皮肤体征，工作台绝不自动推算诊断</p></div>' + addBtn + '</div>' +
        '<div class="kv-grid">' +
          '<div><span>病因学分类</span><strong>' + esc(etiologyLabel(gen.etiologyCategory)) + '</strong></div>' +
          '<div><span>致病基因与变异原话</span><strong>' + esc(gen.geneVariantText || '待补充') + '</strong></div>' +
          '<div><span>首次起病月龄 / 14 天治疗窗</span><strong>' + esc(gen.onsetAgeMonths != null ? gen.onsetAgeMonths + ' 月龄' : '—') + (gen.leadTimeDays != null ? ' · 起病至一线 ' + gen.leadTimeDays + ' 天' : '') + '</strong></div>' +
          '<div><span>痉挛动作表型原话</span><strong>' + esc(gen.spasmSemiologyText || '待补充') + '</strong></div>' +
          '<div><span>神经皮肤与头颅结节原话</span><strong>' + esc(nc.skinSpots || '无特殊') + (nc.brainTubers ? '；' + nc.brainTubers : '') + '</strong></div>' +
          '<div><span>代谢与维生素 B6 试验</span><strong>' + esc(b6.b6Trial || '待补充') + (b6.tandemMs ? '；' + b6.tandemMs : '') + '</strong></div>' +
        '</div>' +
        '<div class="quote-box"><strong>测序方法与活疫苗禁令备注：</strong>' + esc(gen.sequencingMethodText || '暂无测序说明') + (vax.note ? ' · ' + vax.note : '') + '</div>' +
        '<div class="card-foot-actions">' + addBtn + '</div>' +
      '</section>'
    }

    if (sub === 'eeg_mri') {
      var list = prof.eegMriAssessments || []
      return '<section class="card">' +
        '<div class="card-head"><div><h2>清醒+睡眠视频脑电图（V-EEG）与头颅 MRI 评估记录</h2><p>追踪 2021 BASED 高度失律评分回落、TSC/HIE 结构影像及氨己烯酸相关基底节 T2/DWI 信号（VABAM）</p></div>' + addBtn + '</div>' +
        '<ul class="list">' + (list.map(function (ea) {
          return '<li><div><strong>' + esc(ea.assessedOn) + ' · ' + esc(modalityLabel(ea.modality)) + (ea.basedScore != null ? ' · BASED ' + ea.basedScore + ' 分' : '') + (ea.hypsarrhythmiaFlag ? ' · 高度失律' : '') + (ea.mriVabamFlag ? ' · ⚠ VGB 基底节 T2 高信号' : '') + '</strong>' +
            '<small>' + esc(ea.reportNoteVerbatim || '') + ' · ' + esc(ea.scanOrg || '') + '</small></div></li>'
        }).join('') || '<li class="muted">暂无 V-EEG / MRI 评估记录</li>') + '</ul>' +
        '<div class="card-foot-actions">' + addBtn + '</div>' +
      '</section>'
    }

    var trs = prof.treatments || []
    return '<section class="card">' +
      '<div class="card-head"><div><h2>ACTH / 大剂量泼尼松龙 / 氨己烯酸 / 生酮饮食治疗历程</h2><p>记录一线激素冲击与阶梯减停、TSC 首选氨己烯酸滴定、生酮饮食与伴随抗癫痫药，自动同步一图秀顶部泳道</p></div>' + addBtn + '</div>' +
      '<ul class="list">' + (trs.map(function (t) {
        return '<li><div><strong>' + esc(t.title) + '</strong> <span class="tag">' + esc(t.statusText || t.courseKind) + '</span>' +
          '<small>' + esc(t.startDate) + (t.endDate ? ' ～ ' + esc(t.endDate) : ' 至今') + ' · ' + esc(t.regimenText || '') + (t.cumulativeNote ? ' · ' + t.cumulativeNote : '') + '</small></div></li>'
      }).join('') || '<li class="muted">暂无治疗事件，点击右上角或底部按钮新增</li>') + '</ul>' +
      '<div class="quote-box"><strong>主治医生行动计划（原话照录）：</strong>' + esc(prof.actionPlan || '尚未录入医生行动计划原文') + '</div>' +
      '<div class="card-foot-actions">' + addBtn + '</div>' +
    '</section>'
  }

  function renderCare(prof, sub) {
    if (sub === 'acth_safety') {
      var logs = filterPublicRecords(prof.acthSteroidSafetyLogs)
      return '<section class="card">' +
        '<div class="card-head"><div><h2>ACTH / 大剂量激素四防监测与严禁接种减毒活疫苗卡</h2><p>严防高血压（&gt;105–110 mmHg）、低血钾（&lt;3.5 / ≤3.0 危象）、类固醇高血糖（&gt;7.0）与不发烧的隐匿性重症感染；激素期及停药 3 个月内严禁接种卡介苗/麻腮风/轮状病毒等减毒活疫苗</p></div>' +
        '<button type="button" class="btn-primary" data-action="add-acth">＋ 记录四防监测</button></div>' +
        '<ul class="list">' + (logs.map(function (a) {
          return '<li><div><strong>' + esc(a.loggedOn) + ' · 收缩压 ' + esc(a.bpSystolicMmhg != null ? a.bpSystolicMmhg + ' mmHg' : '—') + ' · 血钾 ' + esc(a.serumPotassiumMmol != null ? a.serumPotassiumMmol + ' mmol/L' : '—') + ' · 血糖 ' + esc(a.fastingGlucoseMmol != null ? a.fastingGlucoseMmol + ' mmol/L' : '—') + (a.vaccineHoldFlag ? ' · 禁活疫苗' : '') + '</strong>' +
            '<small>方案：' + esc(a.steroidRegimenText || '—') + ' · 心超/护胃/补钾：' + esc(a.cardiacGiNote || '平稳') + '</small></div></li>'
        }).join('') || '<li class="muted">暂无 ACTH / 激素安全监测日志</li>') + '</ul></section>'
    }
    if (sub === 'vgb_vision') {
      var vgbs = filterPublicRecords(prof.vigabatrinVisionLogs)
      return '<section class="card">' +
        '<div class="card-head"><div><h2>氨己烯酸（Vigabatrin）视网膜 ERG / 视野与脑 MRI T2 基底节监测</h2><p>按体重追踪日剂量（100–150 mg/kg/d）与累计用药月数（有效者满 6–9 个月评估缓慢减停），每 3–6 个月复查小儿眼科眼底与闪光 ERG 并核对 MRI 丘脑/基底节 T2 信号</p></div>' +
        '<button type="button" class="btn-primary" data-action="add-vgb">＋ 记录 VGB 随访</button></div>' +
        '<ul class="list">' + (vgbs.map(function (v) {
          return '<li><div><strong>' + esc(v.assessedOn) + ' · 日剂量 ' + esc(v.vgbDailyDoseMg != null ? v.vgbDailyDoseMg + ' mg/d' : '—') + (v.cumulativeMonths != null ? ' · 累计 ' + v.cumulativeMonths + ' 月' : '') + '</strong>' +
            '<small>ERG/视野：' + esc(v.ergVisualNote || '待复查') + ' · MRI T2 基底节：' + esc(v.mriT2BasalNote || '待复查') + (v.movementSleepNote ? ' · 肌张力/嗜睡：' + v.movementSleepNote : '') + '</small></div></li>'
        }).join('') || '<li class="muted">暂无氨己烯酸视网膜/MRI 随访日志</li>') + '</ul></section>'
    }
    if (sub === 'dev_milestone') {
      var devs = filterPublicRecords(prof.devMilestoneLogs)
      return '<section class="card">' +
        '<div class="card-head"><div><h2>神经发育商（DQ）与追视/逗笑/大运动里程碑追踪</h2><p>记录 Gesell / Bayley 发育商与居家追视、社交逗笑、抬头、翻身、独坐恢复进度，与高度失律消退同轴印证</p></div>' +
        '<button type="button" class="btn-primary" data-action="add-dev">＋ 记录发育里程碑</button></div>' +
        '<ul class="list">' + (devs.map(function (d) {
          return '<li><div><strong>' + esc(d.loggedOn) + ' · 发育商 DQ ' + esc(d.dqScore != null ? d.dqScore + ' 分' : '—') + '（' + esc(d.scaleKind || 'gesell') + '）</strong>' +
            '<small>追视逗笑：' + esc(d.eyeContactNote || '—') + ' · 大运动：' + esc(d.grossMotorNote || '—') + (d.rehabPlanNote ? ' · 康复：' + d.rehabPlanNote : '') + '</small></div></li>'
        }).join('') || '<li class="muted">暂无发育里程碑记录</li>') + '</ul></section>'
    }
    var spasms = filterPublicRecords(prof.spasmClusterLogs)
    return '<section class="card">' +
      '<div class="card-head"><div><h2>觉醒期成串痉挛与家庭视频打卡日志</h2><p>记录刚睡醒或快入睡时成串点头/拥抱样痉挛串数与视频文件名，辅助小儿神经科第 14 天早期疗效评估（持续惊厥 &gt;5 分钟须立即急诊）</p></div>' +
      '<button type="button" class="btn-primary" data-action="add-spasm">＋ 打卡成串痉挛</button></div>' +
      '<ul class="list">' + (spasms.map(function (s) {
        return '<li><div><strong>' + esc(s.loggedOn) + ' · 当日 ' + esc(s.clusterCount != null ? s.clusterCount + ' 串' : '—') + (s.spasmsPerCluster ? '（每串约 ' + s.spasmsPerCluster + ' 下）' : '') + (s.emergencyFlag ? ' · ⚠ 急诊记录' : '') + '</strong>' +
          '<small>时段：' + esc(s.wakeTimingNote || '—') + ' · 动作：' + esc(s.semiologyNote || '—') + (s.videoFileRef ? ' · 视频：' + s.videoFileRef : '') + '</small></div></li>'
      }).join('') || '<li class="muted">暂无成串痉挛日志</li>') + '</ul></section>'
  }

  function renderTrials(prof, sub) {
    var meta = data().TRIAL_SNAPSHOT_META || { snapshotDate: '2026-11-26', totalCount: 35, chinaSiteCount: 0 }
    var allRecords = state.trialRecords || data().TRIAL_SAMPLES || []
    var total = state.trialSnapshotTotal || meta.totalCount || allRecords.length
    var savedIds = (prof.savedTrials || []).map(function (t) { return t.nctId })
    var savedSet = new Set(savedIds)

    var kw = String(state.trialKw || '').trim().toLowerCase()
    var prefs = { type: state.trialType, region: state.trialRegion, subtype: state.trialSubtype }

    var matcher = global.TRIAL_MATCH
    var list = allRecords.filter(function (r) {
      if (sub === 'saved' && !savedSet.has(r.nctId)) return false
      if (kw && JSON.stringify(r).toLowerCase().indexOf(kw) < 0) return false
      if (state.trialSubtype === 'west_hormone_acth' && !/acth|cosyntropin|prednisolone|methylprednisolone|steroid/i.test(JSON.stringify(r))) return false
      if (state.trialSubtype === 'west_vgb_tsc' && !/vigabatrin|tuberous\s+sclerosis|\btsc\b/i.test(JSON.stringify(r))) return false
      if (state.trialSubtype === 'west_ketogenic_dee' && !/ketogenic|cannabidiol|ganaxolone|genetic|dee/i.test(JSON.stringify(r))) return false
      return true
    }).map(function (r) {
      var items = matcher ? matcher.items(r, prefs) : []
      var sc = matcher ? matcher.summarize(items) : { pct: null, matched: 0, checked: 0, unknown: 1, tier: '需补充信息' }
      return { r: r, items: items, sc: sc }
    }).filter(function (entry) {
      if (sub === 'match' && entry.sc.pct === 0 && entry.sc.tier === '硬性条件不满足') return false
      return true
    }).slice(0, 30)

    var toolbar = '<div class="toolbar">' +
      '<input type="search" id="trial-kw" value="' + esc(state.trialKw) + '" placeholder="检索 NCT 号 / Infantile Spasms / West Syndrome / ACTH / Vigabatrin / Ketogenic">' +
      '<select id="trial-type" aria-label="研究类型">' +
        '<option value="all"' + (state.trialType === 'all' ? ' selected' : '') + '>全部研究类型</option>' +
        '<option value="interventional"' + (state.trialType === 'interventional' ? ' selected' : '') + '>干预性研究</option>' +
        '<option value="observational"' + (state.trialType === 'observational' ? ' selected' : '') + '>观察性研究</option>' +
      '</select>' +
      '<select id="trial-region" aria-label="地区偏好">' +
        '<option value="all"' + (state.trialRegion === 'all' ? ' selected' : '') + '>全球研究中心</option>' +
        '<option value="china"' + (state.trialRegion === 'china' ? ' selected' : '') + '>优先中国/港澳台中心</option>' +
      '</select>' +
      '<select id="trial-subtype" aria-label="临床情景">' +
        '<option value="all"' + (state.trialSubtype === 'all' ? ' selected' : '') + '>全部 IESS / West 综合征研究</option>' +
        '<option value="west_hormone_acth"' + (state.trialSubtype === 'west_hormone_acth' ? ' selected' : '') + '>ACTH / 泼尼松龙激素路径</option>' +
        '<option value="west_vgb_tsc"' + (state.trialSubtype === 'west_vgb_tsc' ? ' selected' : '') + '>氨己烯酸 Vigabatrin 与 TSC 相关</option>' +
        '<option value="west_ketogenic_dee"' + (state.trialSubtype === 'west_ketogenic_dee' ? ' selected' : '') + '>生酮饮食 / 难治性 DEE 与新兴靶向</option>' +
      '</select>' +
    '</div>'

    var cards = list.map(function (entry) {
      var r = entry.r
      var sc = entry.sc
      var isSaved = savedSet.has(r.nctId)
      var scoreCls = sc.pct == null ? 'yellow' : (sc.pct >= 75 ? '' : (sc.pct === 0 ? 'rose' : 'yellow'))
      var pctText = sc.pct == null ? '—' : (sc.pct + '%')
      var stars = sc.pct == null ? '需补充' : (sc.pct >= 75 ? '★★★' : (sc.pct >= 40 ? '★★☆' : '☆☆☆'))
      var evHtml = entry.items.map(function (it) {
        return '<li><span class="ev-st">' + esc(it.state) + '</span><div><strong>' + esc(it.label) + '</strong><small>' + esc(it.got) + '</small></div></li>'
      }).join('')
      var purposeTxt = r.purposeSummary || r.purpose || ('评估 ' + ((r.interventions && r.interventions.length) ? r.interventions.join(' / ') : '研究干预方案') + ' 在 West 综合征 / 婴儿癫痫痉挛综合征（IESS）中的电-临床缓解与安全性结局（以官方登记页为准）')
      var routeTxt = r.routeSummary || r.route || (r.rawStudyType === 'OBSERVATIONAL' ? '非干预性随访观察、视频脑电图或遗传学队列评估' : '见官方登记页给药或干预方式说明（口服泼尼松龙/氨己烯酸、肌注/静滴 ACTH、生酮配方奶或神经调控等）')
      var regTxt = r.regimenSummary || r.regimenAndKeyCriteria || ('干预/药物：' + ((r.interventions && r.interventions.length) ? r.interventions.join('、') : '见原登记页') + '；具体月龄与入排标准见下方三态证据链')

      return '<article class="trial-card">' +
        '<div class="tc-main">' +
          '<div class="tc-head">' +
            '<span class="pill-tag">' + esc(r.nctId) + '</span>' +
            '<span class="tag">' + esc(r.overallStatus || r.status || '未知') + ' · 未核实</span>' +
            (r.hasChinaSite ? '<span class="tag ok">含中国中心</span>' : '') +
            '<button type="button" class="btn-mini" data-toggle-trial="' + esc(r.nctId) + '">' + (isSaved ? '★ 已收藏' : '☆ 收藏') + '</button>' +
          '</div>' +
          '<h3>' + esc(r.title || r.fullTitle) + '</h3>' +
          '<div class="trial-three-elements">' +
            '<div><strong>① 研究目的</strong><p>' + esc(purposeTxt) + '</p></div>' +
            '<div><strong>② 给药方式</strong><p>' + esc(routeTxt) + '</p></div>' +
            '<div><strong>③ 用药方案与关键入排</strong><p>' + esc(regTxt) + '</p></div>' +
          '</div>' +
          '<ul class="ev-list">' + evHtml + '</ul>' +
        '</div>' +
        '<div class="tc-score ' + scoreCls + '">' +
          '<small>登记字段符合度</small>' +
          '<b>' + esc(pctText) + '</b>' +
          '<small>' + esc(stars + ' · ' + sc.tier) + '</small>' +
          '<small>' + esc(sc.matched + ' / ' + sc.checked + ' 项对得上') + '</small>' +
          '<small>待确认 ' + esc(sc.unknown) + ' 项</small>' +
          '<small>不是入组资格 · 未核实</small>' +
        '</div>' +
      '</article>'
    }).join('') || '<p class="muted">当前筛选条件下暂无匹配记录（快照共 ' + total + ' 条）。</p>'

    return '<section class="card">' +
      '<div class="card-head"><div><h2>West 综合征 / IESS 临床试验快照检索与对账（支持关键词筛选）</h2><p>快照 ' + esc(meta.snapshotDate) + ' · 库内共 ' + esc(total) + ' 条（展示当前列表 ' + list.length + ' 条）· 登记状态未核实，不是入组资格，严格排除健康人群/预防性疫苗试验</p></div></div>' +
      toolbar +
      '<div class="trial-list">' + cards + '</div>' +
    '</section>'
  }

  function renderRecords(prof, sub) {
    if (sub === 'mineru') {
      return '<section class="card">' +
        '<div class="card-head"><div><h2>MinerU 文档解析闭环</h2><p>上传家系 WES 基因报告、清醒+睡眠 V-EEG（BASED 评分）报告、头颅 MRI 及电解质/血糖化验单 PDF，抽取后进入待核对候选队列，人工确认才落库</p></div></div>' +
        '<p class="muted">当前 Token 状态：' + (state.mineruConfigured ? '已配置（' + esc(state.mineruMasked) + '）' : '未配置（可在「本机设置 → MinerU 文档解析」保存）') + '</p>' +
        '<div class="toolbar">' +
          '<input type="file" id="mineru-file" accept=".pdf,.png,.jpg,.jpeg">' +
          '<button type="button" class="btn-primary" data-action="mineru-demo">模拟解析示例报告</button>' +
        '</div>' +
      '</section>'
    }
    if (sub === 'candidates') {
      return '<section class="card">' +
        '<div class="card-head"><div><h2>待核对候选队列（' + state.mineruCandidates.length + ' 条）</h2><p>事实四层分离：未点击「核对采用」前不进入正式监测表</p></div></div>' +
        '<ul class="list">' + (state.mineruCandidates.map(function (c) {
          return '<li><div><strong>' + esc(c.date) + ' · ' + esc(c.metricKey) + ' = ' + esc(c.value) + ' ' + esc(c.unit) + '</strong><small>来源：' + esc(c.source) + ' · ' + esc(c.note) + '</small></div>' +
            '<button type="button" class="btn-primary" data-adopt-cand="' + esc(c.id) + '">核对采用</button></li>'
        }).join('') || '<li class="muted">候选队列已全部核对完毕</li>') + '</ul></section>'
    }
    var reps = filterPublicRecords(prof.reports)
    return '<section class="card">' +
      '<div class="card-head"><div><h2>资料库与报告原文</h2><p>点击可查看全页报告原文（私密报告已隔离）</p></div>' +
      '<button type="button" class="btn-primary" data-action="add-report">＋ 登记报告</button></div>' +
      '<ul class="list">' + (reps.map(function (r) {
        return '<li><div><strong>' + esc(r.title) + '</strong> <span class="tag">' + esc(r.sourceState || r.kind) + '</span>' +
          '<small>' + esc(r.date || r.reportedOn || '') + ' · ' + esc(r.finding || r.keyFinding || '') + '</small></div>' +
          '<button type="button" class="btn-ghost" data-view-report="' + esc(r.id || r.key) + '">查看原文</button></li>'
      }).join('') || '<li class="muted">暂无公开报告</li>') + '</ul></section>'
  }

  function renderVisits(prof, sub) {
    if (sub === 'feelings') {
      var feels = prof.feelings || []
      return '<section class="card priv-card">' +
        '<div class="card-head"><div><h2>私密记录区（三出口严格隔离）</h2><p>此区记录默认 is_private=1，绝不进入看板摘要、复诊导出或 AI 对话草稿</p></div>' +
        '<button type="button" class="btn-primary" data-action="add-feeling">＋ 写私密记录</button></div>' +
        '<ul class="list">' + (feels.map(function (f) {
          return '<li><div><strong>' + esc(f.date || f.notedOn) + ' · ' + esc(f.topic || '照护随笔') + '</strong> <span class="tag priv">仅本机可见</span>' +
            '<p>' + esc(f.body) + '</p></div></li>'
        }).join('') || '<li class="muted">暂无私密记录</li>') + '</ul></section>'
    }
    if (sub === 'hospitals') {
      var hosps = prof.hospitals || []
      return '<section class="card">' +
        '<div class="card-head"><div><h2>就诊医院与多学科随访团队</h2><p>记录小儿神经内科/癫痫中心、临床营养科（生酮饮食）、小儿眼科（ERG）与神经康复科信息</p></div>' +
        '<button type="button" class="btn-primary" data-action="add-hospital">＋ 添加医院</button></div>' +
        '<ul class="list">' + (hosps.map(function (h) {
          return '<li><div><strong>' + esc(h.name) + '</strong><small>' + esc(h.dept || '') + ' · ' + esc(h.contact || '') + '</small></div></li>'
        }).join('') || '<li class="muted">暂无医院登记</li>') + '</ul></section>'
    }
    var preps = filterPublicRecords(prof.visitPrep)
    return '<section class="card">' +
      '<div class="card-head"><div><h2>小儿神经复诊问题清单与脱敏导出</h2><p>已自动排除全部私密记录（filterPublicRecords）</p></div>' +
      '<div class="toolbar">' +
        '<button type="button" class="btn-primary" data-action="add-prep">＋ 添加问题</button>' +
        '<button type="button" class="btn-ghost" data-action="draft-visit">送到 AI 整理</button>' +
      '</div></div>' +
      '<ul class="list">' + (preps.map(function (v) {
        return '<li><div><strong>' + esc(v.content) + '</strong><small>' + esc(v.sourceRef || '') + ' · ' + esc(v.addedOn || '') + '</small></div></li>'
      }).join('') || '<li class="muted">暂无待问问题</li>') + '</ul></section>'
  }

  function renderSettings(prof, sub) {
    if (sub === 'mineru') {
      return '<section class="card">' +
        '<div class="card-head"><div><h2>MinerU 接口配置</h2><p>Token 仅保存在本机 0600 密钥文件，不上传第三方</p></div></div>' +
        '<div class="toolbar">' +
          '<input id="mineru-token-input" type="password" placeholder="粘贴 MinerU API Token">' +
          '<button type="button" class="btn-primary" data-action="save-mineru">保存 Token</button>' +
        '</div>' +
      '</section>'
    }
    if (sub === 'snapshot') {
      var meta = data().TRIAL_SNAPSHOT_META || {}
      return '<section class="card">' +
        '<div class="card-head"><div><h2>临床试验快照状态</h2><p>离线快照来源与条数说明（严禁含健康受试者/预防性疫苗研究）</p></div></div>' +
        '<div class="kv-grid">' +
          '<div><span>快照日期</span><strong>' + esc(meta.snapshotDate || '2026-11-26') + '</strong></div>' +
          '<div><span>去重入库条数</span><strong>' + esc(state.trialSnapshotTotal || meta.totalCount || 35) + ' 条</strong></div>' +
          '<div><span>中国研究中心</span><strong>' + esc(meta.chinaSiteCount != null ? meta.chinaSiteCount : 0) + ' 条</strong></div>' +
          '<div><span>数据源</span><strong>' + esc(meta.source || 'ClinicalTrials.gov API v2') + '</strong></div>' +
        '</div>' +
      '</section>'
    }
    return '<section class="card">' +
      '<div class="card-head"><div><h2>本机安全资料目录</h2><p>严禁选择用户主目录、桌面、下载文件夹或系统临时目录</p></div></div>' +
      '<div class="toolbar">' +
        '<input id="data-root-input" type="text" value="' + esc(state.dataRoot || '') + '" placeholder="/Users/你的名字/Documents/west-syndrome-data">' +
        '<button type="button" class="btn-primary" data-action="save-root">保存目录</button>' +
      '</div>' +
    '</section>'
  }

  function render() {
    var prof = curProfile()
    renderProfileSelect()
    renderNav()
    renderTopAndSubtabs()
    var main = $('#main')
    if (!main || !prof) return
    var sub = curSub(state.page)
    var html = ''
    if (state.page === 'dashboard') html = renderDashboard(prof, sub)
    else if (state.page === 'metrics') html = renderMetrics(prof, sub)
    else if (state.page === 'timeline') html = renderTimeline(prof, sub)
    else if (state.page === 'treatment') html = renderTreatment(prof, sub)
    else if (state.page === 'care') html = renderCare(prof, sub)
    else if (state.page === 'trials') html = renderTrials(prof, sub)
    else if (state.page === 'records') html = renderRecords(prof, sub)
    else if (state.page === 'visits') html = renderVisits(prof, sub)
    else if (state.page === 'settings') html = renderSettings(prof, sub)
    main.innerHTML = html
  }

  function openDialog(title, bodyHtml, onSubmit) {
    var dlg = $('#dialog')
    var t = $('#dialog-title')
    var b = $('#dialog-body')
    if (!dlg || !t || !b) return
    t.textContent = title
    b.innerHTML = bodyHtml
    dlg._onSubmit = onSubmit
    if (typeof dlg.showModal === 'function') dlg.showModal()
    else dlg.setAttribute('open', 'open')
  }

  function closeDialog() {
    var dlg = $('#dialog')
    if (!dlg) return
    if (typeof dlg.close === 'function' && dlg.open) dlg.close()
    else dlg.removeAttribute('open')
  }

  function persistRecord(kind, payload, priv) {
    if (location.protocol === 'file:' || !global.WEST_LIVE_API) return Promise.resolve({ ok: true, local: true })
    return fetch(apiUrl('/api/records'), {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ kind: kind, profileKey: curProfile().id, payload: payload, private: Boolean(priv) })
    }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status)
      return r.json()
    })
  }

  function openTreatmentDialog() {
    var today = data().TODAY || '2026-11-26'
    openDialog('记录新治疗事件（West 综合征 / IESS 专科）',
      '<label>治疗类别<select name="courseKind">' +
        '<option value="acth">促肾上腺皮质激素（ACTH 静脉滴注/肌注）</option>' +
        '<option value="prednisolone">大剂量口服泼尼松龙 / 泼尼松阶梯减停</option>' +
        '<option value="vigabatrin">氨己烯酸（Vigabatrin / 喜保宁 · TSC 首选）</option>' +
        '<option value="ketogenic_diet">经典生酮饮食（3:1 / 4:1 生酮配方奶）</option>' +
        '<option value="asm_adjunct">伴随抗癫痫药（左乙拉西坦 / 丙戊酸 / 托吡酯 / 氯巴占）</option>' +
        '<option value="epilepsy_surgery">致痫灶外科评估 / 切除术 / VNS</option>' +
        '<option value="vitamin_b6">大剂量维生素 B6 试验性排查</option>' +
      '</select></label>' +
      '<label>简短标题（用于一图秀泳道）<input name="title" required placeholder="如 ACTH 2.0IU/kg/d 冲击 / 氨己烯酸 1000mg/d / 3:1 生酮饮食"></label>' +
      '<label>开始日期<input name="startDate" type="date" value="' + esc(today) + '" required></label>' +
      '<label>结束日期（进行中留空）<input name="endDate" type="date"></label>' +
      '<label>完整医嘱方案原话<textarea name="regimenText" rows="2" placeholder="如 氨己烯酸 50mg/kg/d 起始 3 天加至 125mg/kg/d，或泼尼松龙 40mg/d 满 14 天阶梯减停"></textarea></label>' +
      '<label>安全或随访备注<input name="cumulativeNote" placeholder="如 禁活疫苗与严禁骤停 / 每 3 月查闪光 ERG 与 MRI"></label>',
      function (fd) {
        var payload = {
          courseKind: fd.get('courseKind'),
          title: fd.get('title'),
          startDate: fd.get('startDate'),
          endDate: fd.get('endDate') || null,
          regimenText: fd.get('regimenText'),
          cumulativeNote: fd.get('cumulativeNote'),
          statusText: fd.get('endDate') ? '已完成' : '进行中'
        }
        curProfile().treatments.push(payload)
        persistRecord('treatment', payload, false).then(function () {
          closeDialog(); render(); toast('已记录新治疗事件并同步一图秀泳道')
        }).catch(function (e) { toast('保存失败：' + e.message) })
      }
    )
  }

  function openLabDialog() {
    var today = data().TODAY || '2026-11-26'
    var opts = metricDefs().map(function (m) {
      return '<option value="' + esc(m.key) + '">' + esc(m.title) + '（' + esc(m.unit) + '）</option>'
    }).join('')
    openDialog('录入核心监测指标',
      '<label>指标<select name="metricKey">' + opts + '</select></label>' +
      '<label>日期<input name="date" type="date" value="' + esc(today) + '" required></label>' +
      '<label>数值<input name="value" type="number" step="0.01" required></label>' +
      '<label>随访阶段<input name="carePhase" value="氨己烯酸维持期"></label>' +
      '<label>检测方法/机构<input name="org" placeholder="如 神经电生理室 / 儿科检验科 / 家长自录"></label>',
      function (fd) {
        var def = metricByKey(fd.get('metricKey'))
        var payload = {
          metricKey: fd.get('metricKey'),
          date: fd.get('date'),
          value: Number(fd.get('value')),
          unit: def ? def.unit : '',
          carePhase: fd.get('carePhase'),
          org: fd.get('org') || '家长自录'
        }
        curProfile().labs.push(payload)
        persistRecord('lab', payload, false).then(function () {
          closeDialog(); render(); toast('已录入指标')
        }).catch(function (e) { toast('保存失败：' + e.message) })
      }
    )
  }

  function openCreateSubjectDialog() {
    openDialog('新建患儿随访档案',
      '<label>患儿小名或档案名<input name="name" required placeholder="如 乐乐（6 月龄 · IESS）"></label>' +
      '<label>年龄（岁，婴儿可填 0 或 1）<input name="ageYears" type="number" min="0" max="18" placeholder="如 1"></label>' +
      '<label>病因基因与随访备注<input name="meta" placeholder="如 6 月龄 · TSC2 / CDKL5 / HIE · 一线治疗随访中"></label>',
      function (fd) {
        var name = String(fd.get('name') || '').trim()
        var ageYears = fd.get('ageYears') ? Number(fd.get('ageYears')) : null
        var meta = String(fd.get('meta') || '').trim() || 'West 综合征 / IESS 随访档案'
        if (!name) return
        if (location.protocol !== 'file:' && global.WEST_LIVE_API) {
          fetch(apiUrl('/api/subjects'), {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ name: name, ageYears: ageYears, meta: meta })
          }).then(function (r) { return r.json() }).then(function (res) {
            var newProf = {
              id: res.profileKey || ('local-' + Date.now()),
              name: name, ageYears: ageYears, meta: meta, isDemo: false,
              headline: '个人本机 West 综合征 / IESS 随访档案',
              genetics: [], eegMriAssessments: [], treatments: [], labs: [],
              spasmClusterLogs: [], acthSteroidSafetyLogs: [], vigabatrinVisionLogs: [], devMilestoneLogs: [],
              meds: [], visitPrep: [], feelings: [], reports: [], docs: [], hospitals: [], savedTrials: []
            }
            data().profiles.push(newProf)
            state.profileId = newProf.id
            closeDialog(); render(); toast('已新建档案：' + name)
          }).catch(function (e) { toast('创建失败：' + e.message) })
        } else {
          var newId = 'local-' + Date.now()
          data().profiles.push({
            id: newId, name: name, ageYears: ageYears, meta: meta, isDemo: false,
            headline: '个人本机 West 综合征 / IESS 随访档案',
            genetics: [], eegMriAssessments: [], treatments: [], labs: [],
            spasmClusterLogs: [], acthSteroidSafetyLogs: [], vigabatrinVisionLogs: [], devMilestoneLogs: [],
            meds: [], visitPrep: [], feelings: [], reports: [], docs: [], hospitals: [], savedTrials: []
          })
          state.profileId = newId
          closeDialog(); render(); toast('已新建档案（演示态）：' + name)
        }
      }
    )
  }

  function bindEvents() {
    document.addEventListener('click', function (ev) {
      var navBtn = ev.target.closest('.nav-item')
      if (navBtn) {
        state.page = navBtn.getAttribute('data-page')
        render()
        return
      }
      var subBtn = ev.target.closest('.subtab')
      if (subBtn) {
        state.sub[state.page] = subBtn.getAttribute('data-sub')
        render()
        return
      }
      var flipCard = ev.target.closest('.flip-card')
      if (flipCard) {
        var fk = flipCard.getAttribute('data-flip')
        state.flipped[fk] = !state.flipped[fk]
        flipCard.classList.toggle('flipped', Boolean(state.flipped[fk]))
        return
      }
      var dot = ev.target.closest('[data-pin-metric]')
      if (dot) {
        var mk = dot.getAttribute('data-pin-metric')
        var idx = Number(dot.getAttribute('data-pin-idx'))
        var def = metricByKey(mk)
        var row = labsFor(curProfile(), mk, state.range)[idx]
        if (def && row) {
          state.pinnedPoint = { title: shortTitleOf(def), date: row.date, value: row.value, unit: def.unit, org: row.org }
          render()
        }
        return
      }
      var toggleTrial = ev.target.closest('[data-toggle-trial]')
      if (toggleTrial) {
        var nct = toggleTrial.getAttribute('data-toggle-trial')
        var prof = curProfile()
        var idxT = (prof.savedTrials || []).findIndex(function (t) { return t.nctId === nct })
        if (idxT >= 0) { prof.savedTrials.splice(idxT, 1); toast('已取消收藏 ' + nct) }
        else { prof.savedTrials.push({ nctId: nct, isSaved: true }); toast('已收藏 ' + nct) }
        render()
        return
      }
      var adoptBtn = ev.target.closest('[data-adopt-cand]')
      if (adoptBtn) {
        var cid = adoptBtn.getAttribute('data-adopt-cand')
        var idxC = state.mineruCandidates.findIndex(function (c) { return c.id === cid })
        if (idxC >= 0) {
          var cand = state.mineruCandidates.splice(idxC, 1)[0]
          curProfile().labs.push({ metricKey: cand.metricKey, date: cand.date, value: cand.value, unit: cand.unit, org: cand.source, carePhase: '解析核对入库' })
          render()
          toast('已核对采用并写入监测表')
        }
        return
      }
      var openPv = ev.target.closest('[data-open]')
      if (openPv && pv) {
        pv.open(openPv.getAttribute('data-open'))
        return
      }
      var viewRep = ev.target.closest('[data-view-report]')
      if (viewRep && pv) {
        var rid = viewRep.getAttribute('data-view-report')
        state._pvReport = (curProfile().reports || []).find(function (r) { return String(r.id || r.key) === rid }) || null
        pv.open('report')
        return
      }
      var actEl = ev.target.closest('[data-action]')
      if (!actEl) return
      var act = actEl.getAttribute('data-action')
      if (act === 'go-page') {
        state.page = actEl.getAttribute('data-to') || 'dashboard'
        render()
      } else if (act === 'create-subject') {
        openCreateSubjectDialog()
      } else if (act === 'add-treatment') {
        openTreatmentDialog()
      } else if (act === 'add-lab') {
        openLabDialog()
      } else if (act === 'add-spasm') {
        var todayS = data().TODAY || '2026-11-26'
        openDialog('打卡觉醒期成串痉挛与家庭视频',
          '<label>日期<input name="loggedOn" type="date" value="' + esc(todayS) + '" required></label>' +
          '<label>当日痉挛总串数（串/d）<input name="clusterCount" type="number" min="0" value="0" required></label>' +
          '<label>每串大约下数<input name="spasmsPerCluster" type="number" min="0" value="0"></label>' +
          '<label>发作时段<input name="wakeTimingNote" placeholder="如 晨起刚醒 / 午睡欲睡前"></label>' +
          '<label>动作表现与视频文件名<input name="semiologyNote" placeholder="如 屈曲点头抱球，视频 2026-11-26.mp4"></label>',
          function (fd) {
            var p = {
              loggedOn: fd.get('loggedOn'),
              clusterCount: Number(fd.get('clusterCount')),
              spasmsPerCluster: Number(fd.get('spasmsPerCluster') || 0),
              wakeTimingNote: fd.get('wakeTimingNote'),
              semiologyNote: fd.get('semiologyNote')
            }
            curProfile().spasmClusterLogs.push(p)
            curProfile().labs.push({ metricKey: 'DAILY_SPASM_CLUSTERS', date: p.loggedOn, value: p.clusterCount, unit: '串/d', org: '家长自录' })
            persistRecord('spasm_cluster', p, false).then(function () { closeDialog(); render(); toast('已记录成串痉挛日志') })
          }
        )
      } else if (act === 'add-acth') {
        var todayA = data().TODAY || '2026-11-26'
        openDialog('记录 ACTH / 激素四防监测',
          '<label>日期<input name="loggedOn" type="date" value="' + esc(todayA) + '" required></label>' +
          '<label>安静收缩压（mmHg，&gt;105 预警）<input name="bpSystolicMmhg" type="number" step="1" required></label>' +
          '<label>血清钾（mmol/L，&lt;3.5 低钾预警）<input name="serumPotassiumMmol" type="number" step="0.01" required></label>' +
          '<label>空腹血糖（mmol/L）<input name="fastingGlucoseMmol" type="number" step="0.1"></label>' +
          '<label>当前激素方案与减停阶段<input name="steroidRegimenText" placeholder="如 ACTH 2.0IU/kg/d 或泼尼松龙 40mg/d"></label>',
          function (fd) {
            var p = {
              loggedOn: fd.get('loggedOn'),
              bpSystolicMmhg: Number(fd.get('bpSystolicMmhg')),
              serumPotassiumMmol: Number(fd.get('serumPotassiumMmol')),
              fastingGlucoseMmol: fd.get('fastingGlucoseMmol') ? Number(fd.get('fastingGlucoseMmol')) : null,
              steroidRegimenText: fd.get('steroidRegimenText'),
              vaccineHoldFlag: true
            }
            curProfile().acthSteroidSafetyLogs.push(p)
            curProfile().labs.push({ metricKey: 'SYSTOLIC_BP', date: p.loggedOn, value: p.bpSystolicMmhg, unit: 'mmHg', org: '门诊/病房' })
            curProfile().labs.push({ metricKey: 'SERUM_POTASSIUM', date: p.loggedOn, value: p.serumPotassiumMmol, unit: 'mmol/L', org: '检验科' })
            if (p.fastingGlucoseMmol != null) curProfile().labs.push({ metricKey: 'FASTING_GLUCOSE', date: p.loggedOn, value: p.fastingGlucoseMmol, unit: 'mmol/L', org: '检验科' })
            persistRecord('acth_safety', p, false).then(function () { closeDialog(); render(); toast('已记录 ACTH / 激素四防数据') })
          }
        )
      } else if (act === 'add-vgb') {
        var todayV = data().TODAY || '2026-11-26'
        openDialog('记录氨己烯酸（Vigabatrin）ERG 与 MRI 随访',
          '<label>随访日期<input name="assessedOn" type="date" value="' + esc(todayV) + '" required></label>' +
          '<label>氨己烯酸日剂量（mg/d）<input name="vgbDailyDoseMg" type="number" step="25" required></label>' +
          '<label>累计用药月数<input name="cumulativeMonths" type="number" step="0.1" placeholder="如 3.5"></label>' +
          '<label>闪光 ERG / 眼底观察<input name="ergVisualNote" placeholder="如 30Hz 闪烁 ERG 正常，追视灵敏"></label>' +
          '<label>头颅 MRI T2/DWI 基底节结论<input name="mriT2BasalNote" placeholder="如 丘脑与苍白球未见 VABAM 异常高信号"></label>',
          function (fd) {
            var p = {
              assessedOn: fd.get('assessedOn'),
              vgbDailyDoseMg: Number(fd.get('vgbDailyDoseMg')),
              cumulativeMonths: fd.get('cumulativeMonths') ? Number(fd.get('cumulativeMonths')) : null,
              ergVisualNote: fd.get('ergVisualNote'),
              mriT2BasalNote: fd.get('mriT2BasalNote')
            }
            curProfile().vigabatrinVisionLogs.push(p)
            curProfile().labs.push({ metricKey: 'VGB_DAILY_DOSE', date: p.assessedOn, value: p.vgbDailyDoseMg, unit: 'mg/d', org: '小儿神经科' })
            persistRecord('vgb_vision', p, false).then(function () { closeDialog(); render(); toast('已记录氨己烯酸安全随访') })
          }
        )
      } else if (act === 'add-dev') {
        var todayD = data().TODAY || '2026-11-26'
        openDialog('记录神经发育商与里程碑',
          '<label>日期<input name="loggedOn" type="date" value="' + esc(todayD) + '" required></label>' +
          '<label>发育商 DQ 评分（分）<input name="dqScore" type="number" min="0" max="150" required></label>' +
          '<label>眼神追视与社交逗笑<input name="eyeContactNote" placeholder="如 追视灵动，主动咯咯笑"></label>' +
          '<label>抬头 / 翻身 / 独坐大运动<input name="grossMotorNote" placeholder="如 可稳定独坐并双手抓握"></label>',
          function (fd) {
            var p = {
              loggedOn: fd.get('loggedOn'),
              scaleKind: 'gesell',
              dqScore: Number(fd.get('dqScore')),
              eyeContactNote: fd.get('eyeContactNote'),
              grossMotorNote: fd.get('grossMotorNote')
            }
            curProfile().devMilestoneLogs.push(p)
            curProfile().labs.push({ metricKey: 'DEV_DQ_SCORE', date: p.loggedOn, value: p.dqScore, unit: '分', org: '小儿康复科' })
            persistRecord('dev_milestone', p, false).then(function () { closeDialog(); render(); toast('已记录发育商与里程碑') })
          }
        )
      } else if (act === 'add-prep') {
        openDialog('添加小儿神经复诊问题',
          '<label>问题内容<textarea name="content" rows="3" required placeholder="输入下次小儿神经门诊想问医生的问题"></textarea></label>' +
          '<label>关联指标或来源<input name="sourceRef" placeholder="如 BASED 脑电评分 / ACTH 血钾 / VGB 满 6 个月评估"></label>',
          function (fd) {
            var p = { kind: 'question', content: fd.get('content'), sourceRef: fd.get('sourceRef'), addedOn: data().TODAY }
            curProfile().visitPrep.push(p)
            persistRecord('visit_prep', p, false).then(function () { closeDialog(); render(); toast('已加入复诊清单') })
          }
        )
      } else if (act === 'add-feeling') {
        openDialog('写私密记录（默认 is_private=1）',
          '<label>主题<input name="topic" placeholder="如 晨起紧张焦虑 / 激素期照护疲惫"></label>' +
          '<label>内容<textarea name="body" rows="4" required></textarea></label>',
          function (fd) {
            var p = { kind: 'feel', date: data().TODAY, topic: fd.get('topic'), body: fd.get('body'), author: '家长', private: true }
            curProfile().feelings.push(p)
            persistRecord('feelings', p, true).then(function () { closeDialog(); render(); toast('已保存私密记录（严格隔离）') })
          }
        )
      } else if (act === 'add-hospital') {
        openDialog('添加就诊医院与多学科团队',
          '<label>医院名称<input name="name" required placeholder="如 某儿童医学中心 / 某省儿童医院"></label>' +
          '<label>科室<input name="dept" placeholder="如 小儿神经内科 / 临床营养科（生酮） / 小儿眼科"></label>' +
          '<label>随访频率备注<input name="contact" placeholder="如 每 4 周复诊 V-EEG，每 3 月复查 ERG"></label>',
          function (fd) {
            var p = { name: fd.get('name'), dept: fd.get('dept'), contact: fd.get('contact') }
            curProfile().hospitals.push(p)
            if (location.protocol !== 'file:' && global.WEST_LIVE_API) {
              fetch(apiUrl('/api/hospitals'), { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ profileKey: curProfile().id, name: p.name, dept: p.dept, contact: p.contact }) })
            }
            closeDialog(); render(); toast('已添加就诊医院')
          }
        )
      } else if (act === 'add-report') {
        openDialog('登记报告原文',
          '<label>报告标题<input name="title" required placeholder="如 4 小时清醒+睡眠 V-EEG 或 Trio-WES 基因报告"></label>' +
          '<label>报告日期<input name="date" type="date" value="' + esc(data().TODAY) + '"></label>' +
          '<label>原话摘录<textarea name="finding" rows="3"></textarea></label>',
          function (fd) {
            var p = { title: fd.get('title'), date: fd.get('date'), sourceState: '原件已登记', finding: fd.get('finding') }
            curProfile().reports.push(p)
            persistRecord('report', p, false).then(function () { closeDialog(); render(); toast('已登记报告') })
          }
        )
      } else if (act === 'draft-visit') {
        var profD = curProfile()
        var genD = (profD.genetics && profD.genetics[0]) || {}
        var qs = filterPublicRecords(profD.visitPrep).map(function (q, i) { return (i + 1) + '. ' + q.content }).join('\n')
        var draft = [
          '【小儿神经复诊整理请求 · 仅含公开非私密记录】',
          '档案：' + profD.name + '（West 综合征 / IESS · ' + (genD.geneVariantText || '未录入病因基因') + '）',
          '主治医生原话计划：' + (profD.actionPlan || '无'),
          '待问问题：\n' + (qs || '暂无'),
          '请帮我把以上公开记录整理成便于面诊沟通的要点清单，不做诊断或用药建议。'
        ].join('\n\n')
        sendDraftToAgent(draft)
      } else if (act === 'save-root') {
        var dirVal = ($('#data-root-input') && $('#data-root-input').value || '').trim()
        if (isForbiddenDir(dirVal)) { toast('禁止选择主目录、桌面、下载或 tmp 目录'); return }
        state.dataRoot = dirVal
        if (location.protocol !== 'file:' && global.WEST_LIVE_API) {
          fetch(apiUrl('/api/root'), { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ dir: dirVal }) })
            .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); toast('安全资料目录已保存') })
            .catch(function (e) { toast('保存失败：' + e.message) })
        } else toast('安全资料目录已记录（演示态）')
      } else if (act === 'save-mineru') {
        var tok = ($('#mineru-token-input') && $('#mineru-token-input').value || '').trim()
        if (!tok) { toast('请输入 Token'); return }
        if (location.protocol !== 'file:' && global.WEST_LIVE_API) {
          fetch(apiUrl('/api/mineru/token'), { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ token: tok }) })
            .then(function (r) { return r.json() })
            .then(function (d) { state.mineruConfigured = true; state.mineruMasked = d.masked || '***'; render(); toast('MinerU Token 已保存') })
        } else { state.mineruConfigured = true; state.mineruMasked = 'demo***'; render(); toast('演示态已记录') }
      } else if (act === 'mineru-demo') {
        state.mineruCandidates.push({ id: 'cand-' + Date.now(), target: 'lab', metricKey: 'FASTING_GLUCOSE', date: data().TODAY, value: 4.8, unit: 'mmol/L', source: '儿科空腹血糖复查示例.pdf', note: '待人工核对' })
        state.page = 'records'; state.sub.records = 'candidates'; render(); toast('已抽取 1 条候选记录，请人工核对')
      }
    })

    document.addEventListener('change', function (ev) {
      if (ev.target.id === 'profile-select') {
        state.profileId = ev.target.value
        state.pinnedPoint = null
        render()
      } else if (ev.target.id === 'chart-range') {
        state.range = ev.target.value
        render()
      } else if (ev.target.id === 'toggle-episodes') {
        state.showEpisodes = ev.target.checked
        render()
      } else if (ev.target.hasAttribute('data-pick-metric')) {
        var k = ev.target.getAttribute('data-pick-metric')
        if (ev.target.checked) {
          if (state.sel.length >= 4) {
            ev.target.checked = false
            toast('一图秀最多同屏对比 4 项指标')
            return
          }
          if (state.sel.indexOf(k) < 0) state.sel.push(k)
        } else {
          state.sel = state.sel.filter(function (x) { return x !== k })
        }
        render()
      } else if (ev.target.id === 'trial-type') {
        state.trialType = ev.target.value
        render()
      } else if (ev.target.id === 'trial-region') {
        state.trialRegion = ev.target.value
        render()
      } else if (ev.target.id === 'trial-subtype') {
        state.trialSubtype = ev.target.value
        render()
      }
    })

    document.addEventListener('input', function (ev) {
      if (ev.target.id === 'trial-kw') {
        state.trialKw = ev.target.value
        render()
      }
    })

    var dlgForm = $('#dialog-form')
    if (dlgForm) {
      dlgForm.addEventListener('submit', function (ev) {
        ev.preventDefault()
        var dlg = $('#dialog')
        if (dlg && typeof dlg._onSubmit === 'function') dlg._onSubmit(new FormData(dlgForm))
      })
    }
    var dlgClose = $('#dialog-close')
    var dlgCancel = $('#dialog-cancel')
    if (dlgClose) dlgClose.addEventListener('click', closeDialog)
    if (dlgCancel) dlgCancel.addEventListener('click', closeDialog)

    var btnTheme = $('#btn-theme')
    if (btnTheme) btnTheme.addEventListener('click', function () {
      state.theme = state.theme === 'healing-paper' ? 'clinical-sage' : 'healing-paper'
      document.documentElement.setAttribute('data-theme', state.theme)
    })
    var btnFont = $('#btn-font')
    if (btnFont) btnFont.addEventListener('click', function () {
      state.largeFont = !state.largeFont
      document.documentElement.style.setProperty('--font', state.largeFont ? '17px' : '15px')
    })
    var btnMenu = $('#btn-menu')
    if (btnMenu) btnMenu.addEventListener('click', function () {
      var sb = $('#sidebar')
      if (sb) sb.classList.toggle('open')
    })
    var btnPrimer = $('#btn-primer')
    if (btnPrimer) btnPrimer.addEventListener('click', function () {
      if (global.DiseasePrimer && typeof global.DiseasePrimer.open === 'function') global.DiseasePrimer.open()
    })
    var agToggle = $('#agent-toggle')
    var agClose = $('#btn-agent-close')
    if (agToggle) agToggle.addEventListener('click', function () {
      var p = $('#agent-pane')
      if (p) p.classList.toggle('collapsed')
    })
    if (agClose) agClose.addEventListener('click', function () {
      var p = $('#agent-pane')
      if (p) p.classList.add('collapsed')
    })
  }

  var pv = null
  function initPageView() {
    if (typeof global.createPageView !== 'function') return
    pv = global.createPageView({ crumbRoot: '看板' })
    pv.define({
      key: 'report',
      title: '报告详情',
      render: function (el) {
        var rep = state._pvReport || filterPublicRecords(curProfile().reports)[0] || {}
        el.innerHTML = '<div class="card"><h2>' + esc(rep.title || 'West 综合征 / IESS 基因与 V-EEG 报告') + '</h2>' +
          '<p class="muted">报告日期：' + esc(rep.date || rep.reportedOn || '—') + ' · 来源状态：' + esc(rep.sourceState || '原件已登记') + '</p>' +
          '<div class="quote-box"><strong>关键摘录：</strong>' + esc(rep.finding || rep.keyFinding || '暂无摘录') + '</div>' +
          '<p style="margin-top:12px"><button type="button" class="pv-btn" data-pv-raw="1">查看报告原文 →</button></p></div>'
        var rawBtn = el.querySelector('[data-pv-raw]')
        if (rawBtn) rawBtn.addEventListener('click', function () { pv.open('report_raw') })
      }
    })
    pv.define({
      key: 'report_raw',
      title: '报告原文',
      render: function (el) {
        var rep = state._pvReport || filterPublicRecords(curProfile().reports)[0] || {}
        el.innerHTML = '<div class="card"><h2>' + esc(rep.title || '报告原文') + '</h2>' +
          '<pre style="white-space:pre-wrap;line-height:1.7">' + esc(rep.fullText || rep.finding || rep.keyFinding || '暂无原文') + '</pre></div>'
      }
    })
    pv.define({
      key: 'chart',
      title: '多指标病情一图秀',
      render: function (el) {
        el.innerHTML = renderOneChart(curProfile())
      }
    })
    pv.define({
      key: 'labs',
      title: '监测明细记录',
      render: function (el) {
        el.innerHTML = renderMetrics(curProfile(), 'table')
      }
    })
    pv.openFromHash()
  }

  function boot() {
    var list = profiles()
    if (list.length) state.profileId = list[0].id
    initPageView()
    bindEvents()
    render()
  }

  global.WEST_APP = {
    APP_INFO: APP_INFO,
    PAGES: PAGES,
    ROUTES: ROUTES,
    state: state,
    render: render,
    filterPublicRecords: filterPublicRecords,
    countPrivateRecords: countPrivateRecords
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot)
  else boot()
})(typeof window !== 'undefined' ? window : globalThis)


/* ── 开发版/宿主态数据源（scripts/migrate-public.mjs 注入点；原型无此块）── */
;(function () {
  var apiBase = "__API_BASE__"
  if (location.protocol === 'file:') return
  if (window.parent !== window) {
    var dieIds = ['agent-pane', 'agent-splitter', 'agent-toggle']
    for (var i = 0; i < dieIds.length; i++) {
      var dead = document.getElementById(dieIds[i])
      if (dead && dead.parentNode) dead.parentNode.removeChild(dead)
    }
  }
  window.WEST_API_BASE = apiBase
  fetch(apiBase + '/api/bootstrap').then(function (r) {
    if (!r.ok) throw new Error('HTTP ' + r.status)
    return r.json()
  }).then(function (b) {
    if (!b || !Array.isArray(b.profiles) || !b.profiles.length || b.TODAY == null) throw new Error('bootstrap 形状不符')
    window.WEST_LIVE_API = true
    window.DEMO_DATA.TODAY = b.TODAY
    window.DEMO_DATA.profiles = b.profiles
    if (Array.isArray(b.METRIC_DEFS) && b.METRIC_DEFS.length) window.DEMO_DATA.METRIC_DEFS = b.METRIC_DEFS
    if (Array.isArray(b.METRIC_GROUPS) && b.METRIC_GROUPS.length) window.DEMO_DATA.METRIC_GROUPS = b.METRIC_GROUPS
    var app = window.WEST_APP
    if (app && app.render) {
      app.state.profileId = b.profiles[0].id
      app.render()
    }
  }).catch(function (e) {
    console.warn('[westpal] bootstrap 不可用，继续使用演示数据：', String((e && e.message) || e))
  })
  fetch(apiBase + '/api/trials').then(function (r) {
    return r.ok ? r.json() : null
  }).then(function (t) {
    if (t && Array.isArray(t.records) && t.records.length && window.WEST_APP) {
      window.WEST_APP.state.trialRecords = t.records
      if (t.total) window.WEST_APP.state.trialSnapshotTotal = t.total
      if (window.WEST_APP.state.page === 'trials') window.WEST_APP.render()
    }
  }).catch(function () {})
})()
