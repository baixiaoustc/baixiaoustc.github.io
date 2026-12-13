/* CH.08 · 支付后的应用设计
   四道关 / 两段对账 / 差错 / 分片 / 结算 A-B / BPM 出款 / 报告聚合 */

(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── 进度条 + 进场 ─────────────────────────────────── */
  const bar = $('#progress');
  const onScroll = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + '%';
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const REVEAL = '.sec-head, .kyc4, .rec, .err, .cond3, .scal, .settle, .pay, .rep, .boss, .three-law, .quiz';
  $$(REVEAL).forEach((el) => el.classList.add('reveal'));
  if (!reduced && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    $$('.reveal').forEach((el) => io.observe(el));
  } else {
    $$('.reveal').forEach((el) => el.classList.add('in'));
  }

  /* ── §01 四道关 ────────────────────────────────────── */
  const GATES = {
    check: {
      k: 'GATE 01 / RECONCILE', name: '对账', who: '商户台账 ↔ 支付机构 ↔ 银行明细',
      in: '商户记录的「已发出」明细、支付机构的处理记录、银行或金融机构的清算明细。',
      act: '先由商户把自己记录的明细与支付机构记载的处理记录比对；再由支付机构把处理明细与银行返回的清算明细比对。',
      out: '两段都对的「账实相符」结果；对不上的进入差错表。',
      risk: '日切时间不一致、单边账、金额差错；拖几周才对，差错会滚成山。',
      sys: '对账系统：准确、及时、可扩。',
      next: '对平才能结算；对不平先差错处理或调账。',
      extraK: '这一段的关键数字',
      extra: '两段比对，不是三方一桌：先 1,000 笔对 1,000 笔，再 1,000 笔对 999 笔。'
    },
    settle: {
      k: 'GATE 02 / SETTLE', name: '结算', who: '对账结果 → 结算系统',
      in: '对平的支付记录、商户协议费率、结算周期。',
      act: '汇总本期笔数与金额，扣处理费，算出商户备付金，生成结算报告书。',
      out: '一张可审批的结算报告书：商户名称、ID、银行账户、周期、费率、笔数、总额、处理费。',
      risk: '现用现算，月底集中算会挤爆；不引账务，结果无法用账户关系平衡验证。',
      sys: '结算服务 + 结算报告书。',
      next: '出款要拿结算报告去制单。',
      extraK: '这一段的关键数字',
      extra: '两种方法：现用现算 / 逐笔入账。后者备付金随时可查，月底只查账户。'
    },
    payout: {
      k: 'GATE 03 / PAYOUT', name: '出款', who: '结算报告 → 出款系统 + BPM',
      in: '结算报告书、商户合同指定的银行账户。',
      act: '出款运营制单 → 审批人复核 → 出款操作划拨 → 发出款通知给商户。',
      out: '银行到账 + 出款通知书。',
      risk: '制单、审批、操作不分离 → 操作风险；税费归属没算清 → 出款金额错。',
      sys: '出款系统 + BPM 工作流。',
      next: '报告要把这笔出款留痕。',
      extraK: '这一段的关键数字',
      extra: '三双眼睛：制单、审批、操作，岗位分离；994 万元要走两次账户划转。'
    },
    report: {
      k: 'GATE 04 / REPORT', name: '报告', who: '支付数据 → 报告 / MBOSS',
      in: '支付请求数据、聚合后的指标。',
      act: '日切后按年、月、日、小时聚合，生成分析报告；邮件发送或上传 MBOSS。',
      out: '经营、运营、商户可读的趋势与结构。',
      risk: '不聚合直接扫全表 → 查询拖垮生产库；只看总量 → 看不出结构变化。',
      sys: '报表服务 + 数据仓库 / 在线分析平台。',
      next: '反哺经营；报告也是下一轮签约与定价的依据。',
      extraK: '这一段的关键数字',
      extra: '三个时间维度：年 / 月 / 日；分秒毫秒只服务操作层。'
    }
  };

  function setGate(k) {
    const d = GATES[k];
    if (!d) return;
    $('#gateK').textContent = d.k;
    $('#gateName').textContent = d.name;
    $('#gateWho').textContent = d.who;
    $('#gateIn').textContent = d.in;
    $('#gateAct').textContent = d.act;
    $('#gateOut').textContent = d.out;
    $('#gateRisk').textContent = d.risk;
    $('#gateSys').textContent = d.sys;
    $('#gateNextK').textContent = '下一关要看它';
    $('#gateNext').textContent = d.next;
    $('#gateExtraK').textContent = d.extraK;
    $('#gateExtra').textContent = d.extra;
    const order = ['check', 'settle', 'payout', 'report'];
    const idx = order.indexOf(k);
    $('#gateProg').style.width = ((idx + 1) / 4 * 100) + '%';
    $('#gateProgT').textContent = `${idx + 1} / 4`;
    $$('#gateRail .kc').forEach((b) => {
      const i = order.indexOf(b.dataset.k);
      b.classList.toggle('is-on', b.dataset.k === k);
      b.classList.toggle('is-done', i < idx);
    });
  }
  $$('#gateRail .kc').forEach((b) => b.addEventListener('click', () => setGate(b.dataset.k)));
  setGate('check');

  /* ── §02 两段对账 ──────────────────────────────────── */
  function runRec() {
    $('#link1').classList.add('is-ok');
    $('#link1').classList.remove('is-bad');
    $('#l1').textContent = '1,000 = 1,000';
    $('#link2').classList.add('is-bad');
    $('#link2').classList.remove('is-ok');
    $('#l2').textContent = '少 1 笔 · 少 100 元';
    $('#recVerdict').textContent = '单边账 1 笔';
    $('#recDiff').textContent = '−1 笔 · −100.00 元';
    $('#recNext').textContent = '发查询指令，确认滞后记录后补记';
  }
  function resetRec() {
    $('#link1').classList.remove('is-ok', 'is-bad');
    $('#link2').classList.remove('is-ok', 'is-bad');
    $('#l1').textContent = '待比对';
    $('#l2').textContent = '待比对';
    $('#recVerdict').textContent = '待对账';
    $('#recDiff').textContent = '—';
    $('#recNext').textContent = '先跑两段比对';
  }
  $('#btnRec').addEventListener('click', runRec);
  $('#btnRecReset').addEventListener('click', resetRec);

  /* ── §03 差错判定器 ────────────────────────────────── */
  const ERR = {
    single: {
      k: 'CASE 01 / SINGLE-SIDE', name: '单边账',
      desc: '两方对账后，一方的交易笔数比另一方少。书里的例子：支付机构有 1,000 笔，银行返回的明细只有 999 笔。',
      nums: [
        ['支付机构', '1,000 笔', '100,000.00 元'],
        ['银行明细', '999 笔', '99,900.00 元'],
        ['差异', '−1 笔', '−100.00 元', 'diff']
      ],
      why: '最常见的是掉单：支付机构发给银行的支付指令，因为银行网络或系统资源问题，没有及时收到或没有及时处理。',
      how: '向少记录的一方发出查询指令，看是否有滞后记录存在；确认后补记，账就对平了。',
      who: '对账运营 + 银行 / 金融机构对接人。',
      auto: '可自动生成差错表与查询指令；补记仍需人工确认。'
    },
    amount: {
      k: 'CASE 02 / AMOUNT DIFF', name: '金额差错',
      desc: '两边笔数一样，但总金额不同。书里的典型：双方都是 1,000 笔，机构总计 100,000.00 元，银行只有 99,900.00 元。',
      nums: [
        ['支付机构', '1,000 笔', '100,000.00 元'],
        ['银行明细', '1,000 笔', '99,900.00 元'],
        ['差异', '0 笔', '−100.00 元', 'diff']
      ],
      why: '常见原因：没有标明货币币种、双方使用不同的货币兑换率、系统没做好幂等导致一次支付多次扣款，或系统逻辑 / 技术缺陷。',
      how: '双方联查，定位到具体差异交易；运营人员详细分析后修正，不能直接改总额。',
      who: '支付机构 + 银行 / 金融机构，必要时拉上技术团队。',
      auto: '不能自动改金额；可自动生成差异清单，定位后人工确认。'
    },
    adjust: {
      k: 'CASE 03 / ADJUSTMENT', name: '调账',
      desc: '差错无法通过平台间信息查遗补漏解决时，才走账务调整。它是在原做账基础上调整账务、使账户重新平衡的会计操作。',
      nums: [
        ['原账', '1,000 笔', '99,900.00 元'],
        ['调账', '+0 笔', '+100.00 元'],
        ['调后', '1,000 笔', '100,000.00 元', 'diff']
      ],
      why: '对账差异无法由补记、查询或修正单笔交易解决；必须从会计层面把账户调平。',
      how: '说明原委 → 严格审批 → 授权操作 → 详细记录前因后果、审批过程、操作过程和调整方案，备日后审计。',
      who: '会计 + 审批人；操作与审批分离。',
      auto: '不可自动；必须人工审批、授权操作、全程留痕。'
    }
  };

  function setErr(k) {
    const d = ERR[k];
    if (!d) return;
    $('#errK').textContent = d.k;
    $('#errName').textContent = d.name;
    $('#errDesc').textContent = d.desc;
    $('#errWhy').textContent = d.why;
    $('#errHow').textContent = d.how;
    $('#errWho').textContent = d.who;
    $('#errAuto').textContent = d.auto;
    $('#errNums').innerHTML = d.nums.map(([s, b, e, cls]) => `
      <div class="err-num${cls ? ' ' + cls : ''}"><span>${s}</span><b>${b}</b><em>${e}</em></div>
    `).join('');
    $$('#errTabs button').forEach((b) => b.classList.toggle('is-on', b.dataset.e === k));
  }
  $$('#errTabs button').forEach((b) => b.addEventListener('click', () => setErr(b.dataset.e)));
  setErr('single');

  /* ── §04 对账分片器 ────────────────────────────────── */
  const SCAL = {
    10: { shards: 2, time: '10 分钟', note: '10 万笔 / 10 分钟。切成 2 片，每片 5 万笔，并行跑。' },
    20: { shards: 4, time: '12 分钟', note: '20 万笔切成 4 片并行跑，只要 12 分钟；不是线性变 20 分钟。' },
    30: { shards: 6, time: '14 分钟', note: '30 万笔 / 6 片；每片还是 5 万笔，时间只多 2 分钟。' },
    40: { shards: 8, time: '16 分钟', note: '40 万笔 / 8 片；分片并行，耗时 16 分钟。' },
    50: { shards: 10, time: '18 分钟', note: '50 万笔 / 10 片；每片仍约 5 万笔，18 分钟跑完。' }
  };

  function renderScal(vol) {
    const d = SCAL[vol] || SCAL[10];
    $('#scalVol').textContent = vol + ' 万笔';
    $('#scalShards').textContent = d.shards;
    $('#scalPer').textContent = '5 万笔';
    $('#scalTime').textContent = d.time;
    $('#scalNote').textContent = d.note;
    $('#scalBars').innerHTML = Array.from({ length: d.shards }, (_, i) =>
      `<div class="shard">S${String(i + 1).padStart(2, '0')}</div>`
    ).join('');
    $$('.sstep').forEach((s) => s.classList.toggle('is-on', s.dataset.s === '3'));
  }
  $('#scalRange').addEventListener('input', (e) => renderScal(Number(e.target.value)));
  renderScal(10);

  /* ── §05 结算 A/B ──────────────────────────────────── */
  let stMethod = 'a';
  let stDone = false;

  function renderSettle() {
    $$('#stMethods button').forEach((b) => b.classList.toggle('is-on', b.dataset.m === stMethod));
    $('#stCompare').className = 'st-compare is-' + stMethod;
    $$('.day').forEach((d, i) => {
      d.classList.remove('is-post', 'is-batch');
      if (!stDone) return;
      if (stMethod === 'b') d.classList.add('is-post');
      else if (i === 29) d.classList.add('is-batch');
    });

    if (!stDone) {
      if (stMethod === 'a') {
        $('#stPosted').textContent = '0 笔';
        $('#stPending').textContent = '3,000,000 笔';
        $('#stAvail').textContent = '—';
        $('#stPressure').textContent = '待结算';
        $('#stNote').textContent = '方法 A：一个月 30 天，月底一次算 300 万笔；期间备付金不可查。';
      } else {
        $('#stPosted').textContent = '0 笔';
        $('#stPending').textContent = '0 笔';
        $('#stAvail').textContent = '0.00 万元';
        $('#stPressure').textContent = '低 · 每日摊平';
        $('#stNote').textContent = '方法 B：每笔支付完成即计费入账；每过一天，账务与账户就多一天的数，月底只查余额。';
      }
      return;
    }

    if (stMethod === 'a') {
      $('#stPosted').textContent = '0 笔';
      $('#stPending').textContent = '3,000,000 笔';
      $('#stAvail').textContent = '结算日才算';
      $('#stPressure').textContent = '高 · 一次算 300 万行';
      $('#stNote').textContent = '方法 A 到达结算日：把 30 天的 300 万笔记录一次拉出、求和、算费，生成结算报告。';
    } else {
      $('#stPosted').textContent = '3,000,000 笔';
      $('#stPending').textContent = '0 笔';
      $('#stAvail').textContent = '29,820 万元';
      $('#stPressure').textContent = '低 · 只查账户';
      $('#stNote').textContent = '方法 B 到达结算日：账务与账户已逐笔更新，结算只需查商户备付金余额。';
    }
  }

  // 30 个日格
  $('#stDays').innerHTML = Array.from({ length: 30 }, (_, i) =>
    `<i class="day" title="第 ${i + 1} 天"></i>`
  ).join('');

  $$('#stMethods button').forEach((b) => b.addEventListener('click', () => {
    stMethod = b.dataset.m;
    renderSettle();
  }));
  $('#btnSettle').addEventListener('click', () => { stDone = true; renderSettle(); });
  $('#btnSettleReset').addEventListener('click', () => {
    stDone = false;
    stMethod = 'a';
    $$('#stMethods button').forEach((b) => b.classList.toggle('is-on', b.dataset.m === 'a'));
    renderSettle();
  });
  renderSettle();

  /* ── §06 出款 BPM ──────────────────────────────────── */
  const PAY = {
    0: {
      log: '等待发起出款…',
      role: 0,
      acc: [994, 0, 0],
      on: ''
    },
    1: {
      log: '出款运营按结算报告生成出款报告：商户、金额 994.00 万元、收款账户已带入。',
      role: 1,
      acc: [994, 0, 0],
      on: ''
    },
    2: {
      log: '审批人复核通过：金额、账户、税费归属无误；BPM 已下发给负责划拨的出款操作人员。',
      role: 2,
      acc: [994, 0, 0],
      on: ''
    },
    3: {
      log: '内部划转：商户结算账户 −994.00 万元，支付机构出款账户 +994.00 万元；已通知银行执行划拨。',
      role: 3,
      acc: [0, 994, 0],
      on: 'mp'
    },
    4: {
      log: '银行划拨完成：支付机构出款账户 −994.00 万元，商户银行账户 +994.00 万元；出款通知已发商户。',
      role: 4,
      acc: [0, 0, 994],
      on: 'b'
    }
  };
  let payStep = 0;

  function renderPay() {
    const d = PAY[payStep];
    $('#payStep').textContent = `STEP ${payStep} / 4`;
    $('#payLog').textContent = d.log;
    $('#accM').textContent = d.acc[0].toFixed(2) + ' 万';
    $('#accP').textContent = d.acc[1].toFixed(2) + ' 万';
    $('#accB').textContent = d.acc[2].toFixed(2) + ' 万';
    $$('#payChain .pc').forEach((pc) => {
      const r = Number(pc.dataset.role);
      pc.classList.toggle('is-on', r === d.role);
      pc.classList.toggle('is-done', r < d.role);
    });
    $$('.pb-row').forEach((row) => {
      row.classList.toggle('is-on', d.on.includes(row.dataset.a));
    });
  }
  $('#btnPay').addEventListener('click', () => {
    if (payStep < 4) payStep++;
    renderPay();
  });
  $('#btnPayReset').addEventListener('click', () => { payStep = 0; renderPay(); });
  renderPay();

  /* ── §07 报告粒度 ──────────────────────────────────── */
  const REP = {
    day: {
      bars: [10, 9.8, 10.2, 9.9, 10.1, 9.7, 10.3, 10, 9.9, 10.2, 10.1, 9.8, 10, 10.4, 9.9, 10.1, 9.8, 10.2, 10, 9.9, 10.3, 10.1, 9.7, 10, 10.2, 9.9, 10.1, 10, 9.8, 10.3],
      rows: '30 行',
      level: '日 · 30 行',
      total: '300 万笔 / 月',
      note: '按日汇总：30 行（示例月份）。分 / 秒 / 毫秒级数据只服务操作层，偶尔才看。'
    },
    month: {
      bars: [270, 250, 290, 280, 300, 290, 310, 320, 300, 320, 340, 380],
      rows: '12 行',
      level: '月 · 12 行',
      total: '3,650 万笔 / 年',
      note: '按月汇总：12 行，保住商户、地区、支付工具、金额区间等维度。'
    },
    year: {
      bars: [3650],
      rows: '1 行',
      level: '年 · 1 行',
      total: '3,650 万笔 / 年',
      note: '按年汇总：1 行。维度不变、只缩规模；需要时再按商户 / 地区下钻。'
    }
  };
  let repG = 'month';

  function renderRep(g) {
    repG = g;
    const d = REP[g];
    const max = Math.max(...d.bars);
    $('#repBars').innerHTML = d.bars.map((v, i) => {
      let label = '';
      if (g === 'month') label = String(i + 1).padStart(2, '0');
      else if (g === 'day' && (i % 5 === 0 || i === d.bars.length - 1)) label = String(i + 1);
      else if (g === 'year') label = '年';
      return `<div class="rbar" style="height:${Math.max(4, (v / max) * 100)}%"><span class="rl">${label}</span></div>`;
    }).join('');
    $('#repRows').textContent = d.rows;
    $('#repLevel').textContent = d.level;
    $('#repNote').textContent = d.note;
    $$('#repTabs button').forEach((b) => b.classList.toggle('is-on', b.dataset.g === g));
  }
  $$('#repTabs button').forEach((b) => b.addEventListener('click', () => renderRep(b.dataset.g)));
  renderRep('month');

  /* ── 自测题折叠 ───────────────────────────────────── */
  $$('#quiz .q-item').forEach((q) => q.addEventListener('click', () => q.classList.toggle('is-open')));

  /* ── 自检 ─────────────────────────────────────────── */
  window.__selfCheck = () => {
    const checks = [];
    const ok = (name, cond, detail = '') => checks.push({ name, ok: !!cond, detail: String(detail) });

    ok('四关：默认对账 1/4', $('#gateName').textContent === '对账' && $('#gateProgT').textContent === '1 / 4');
    setGate('report');
    ok('四关：报告 4/4', $('#gateName').textContent === '报告' && $('#gateProgT').textContent === '4 / 4');
    ok('四关：走过 3 关', $$('#gateRail .kc.is-done').length === 3);
    setGate('check');

    runRec();
    ok('两段对账：第一段平', $('#link1').classList.contains('is-ok') && $('#l1').textContent === '1,000 = 1,000');
    ok('两段对账：第二段差 1 笔', $('#link2').classList.contains('is-bad') && $('#recVerdict').textContent === '单边账 1 笔');
    resetRec();

    ok('差错：默认单边账', $('#errName').textContent === '单边账');
    setErr('amount');
    ok('差错：金额差错要联查', $('#errName').textContent === '金额差错' && $('#errHow').textContent.includes('联查'));
    setErr('adjust');
    ok('差错：调账要审批且不可自动', $('#errHow').textContent.includes('审批') && $('#errAuto').textContent.includes('不可自动'));
    setErr('single');

    renderScal(20);
    ok('分片：20 万笔 → 4 片 12 分钟', $('#scalShards').textContent === '4' && $('#scalTime').textContent === '12 分钟');
    renderScal(50);
    ok('分片：50 万笔 → 10 片 18 分钟', $('#scalShards').textContent === '10' && $('#scalTime').textContent === '18 分钟');
    renderScal(10);

    stDone = false; stMethod = 'a'; renderSettle();
    ok('结算：待结算 300 万笔', $('#stPending').textContent === '3,000,000 笔' && $('#stPressure').textContent === '待结算');
    $('#btnSettle').click();
    ok('结算：方法 A 月底压力高', $('#stPressure').textContent.includes('高') && $('#stAvail').textContent === '结算日才算');
    $('#stMethods button[data-m="b"]').click();
    ok('结算：方法 B 备付金 29,820 万元', $('#stAvail').textContent === '29,820 万元' && $('#stPressure').textContent.includes('低'));
    $('#btnSettleReset').click();
    ok('结算：重置回方法 A', $('#stPressure').textContent === '待结算' && $('#stCompare').classList.contains('is-a'));

    payStep = 0; renderPay();
    for (let i = 0; i < 4; i++) $('#btnPay').click();
    ok('出款：走完 4 步', $('#payStep').textContent === 'STEP 4 / 4');
    ok('出款：商户银行账户 +994.00 万', $('#accB').textContent === '994.00 万' && $('#accP').textContent === '0.00 万');
    ok('出款：日志有通知', $('#payLog').textContent.includes('通知'));
    $('#btnPayReset').click();

    renderRep('month');
    ok('报告：默认 12 行', $('#repRows').textContent === '12 行' && $$('#repBars .rbar').length === 12);
    renderRep('day');
    ok('报告：日 30 行', $('#repRows').textContent === '30 行' && $$('#repBars .rbar').length === 30);
    renderRep('year');
    ok('报告：年 1 行', $('#repRows').textContent === '1 行' && $$('#repBars .rbar').length === 1);
    renderRep('month');

    ok('收口：6 条铁律', $$('.three-law .law').length === 6);
    ok('自测题：4 道', $$('#quiz .q-item').length === 4);

    const fr = $('footer .foot-r');
    ok('页脚左右导航：第7章 / 第9章 / 章节索引',
      !!fr && fr.querySelector('a[href="../ch07/"]') && !!fr.querySelector('a[href="../ch09/"]') &&
      !!fr.querySelector('a[href="../"]'));

    ok('无横向溢出', document.documentElement.scrollWidth <= innerWidth + 1,
      `scrollWidth=${document.documentElement.scrollWidth} innerWidth=${innerWidth}`);

    return checks;
  };
})();
