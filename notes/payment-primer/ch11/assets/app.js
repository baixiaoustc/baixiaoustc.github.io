/* CH.11 · 支付技术最佳实践
   值班室的六本账 · ITIL / SLA / 容量 / 可用性 /
   变更 / 事件 / 故障 */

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

  const REVEAL = '.sec-head, .itil-lab, .ptbl, .law, .six-grid, .sla-lab, .cap-flow, .cap-lab, .av-grid, .av-lab, .chg-lab, .ev-flow, .ev-lab, .flt-grid, .flt-lab, .comm, .quiz';
  $$(REVEAL).forEach((el) => el.classList.add('reveal'));
  if (!reduced && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    $$('.reveal').forEach((el) => io.observe(el));
  } else { $$('.reveal').forEach((el) => el.classList.add('in')); }

  /* ── §02 SLA：同一个 99.9%，两种命 ───────────────── */
  function slaSet() {
    const p = +$('#slaPeak').value / 100;
    const time = 99.9;
    const area = 100 - 0.1 * (p * 6 + (1 - p));
    $('#slaPeakV').textContent = Math.round(p * 100) + '%';
    $('#vTime').textContent = time.toFixed(2) + '%';
    $('#vArea').textContent = area.toFixed(2) + '%';
    const worst = 0.6; // 99.4 时条满
    $('#barTime').style.width = Math.min(100, ((100 - time) / worst) * 100) + '%';
    $('#barArea').style.width = Math.min(100, ((100 - area) / worst) * 100) + '%';
    $('#slaHint').textContent = p > .6 ? '事故全落在高峰' : p > 0 ? '混合时段' : '事故都在后半夜';
    $('#slaNote').innerHTML = p === 0
      ? '两条算法都按“总停机 43.2 分钟/月”算。现在事故全在后半夜：两种口径几乎一致，报表 <b>99.90%</b>，商户几乎无感。'
      : '同一段 43.2 分钟停机，落在高峰期的比例 <b>' + Math.round(p * 100) + '%</b>：报表仍是 <b>99.90%</b>，受损面积法已经掉到 <b>' + area.toFixed(2) + '%</b>。';
  }
  $('#slaPeak').addEventListener('input', slaSet);
  slaSet();

  /* ── §03 容量 ─────────────────────────────────────── */
  function capSet() {
    const now = +$('#capNow').value, use = +$('#capUse').value, grow = +$('#capGrow').value;
    const real = now * use / 100;
    const need = real * (1 + grow / 100);
    const gap = Math.max(0, need - now);
    // 12 个月需求按“加满冗余后需要的名义容量”折算
    const needName = need * 1.2;
    $('#capNowV').textContent = now;
    $('#capUseV').textContent = use + '%';
    $('#capGrowV').textContent = grow + '%';
    $('#capReal').textContent = real.toFixed(0);
    $('#capNeed').textContent = needName.toFixed(0);
    $('#capGap').textContent = gap.toFixed(0);
    $('#capNote').innerHTML = use >= 85
      ? 'P95 利用率已经到 <b>' + use + '%</b>：这不是“省”，是拿尖峰当常态，任何一次抖动都会顶到 100%。'
      : 'P95 利用率 <b>' + use + '%</b>：留有 ' + (100 - use) + '% 的尖峰余量；12 个月增长 ' + grow + '%，缺口约 <b>' + gap.toFixed(0) + '</b> 万 QPS。';
  }
  ['capNow', 'capUse', 'capGrow'].forEach((id) => $('#' + id).addEventListener('input', capSet));
  capSet();

  /* ── §04 可用性两种算法 ────────────────────────────── */
  const AV = {
    night: { t: '99.90%', a: '99.99%', feel: '几乎无感', note: '后半夜出事：时间法 99.90%，受损面积法接近 99.99%。同一段停机，落在低请求密度时，商户基本感受不到。' },
    peak: { t: '99.90%', a: '99.40%', feel: '刷不出付款码', note: '高峰期出事：时间法还是 99.90%，受损面积法掉到 99.40%。报表没变，商户体感完全变了。' }
  };
  function avSet(k) {
    const d = AV[k];
    $('#avTime').textContent = d.t;
    $('#avArea').textContent = d.a;
    $('#avFeel').textContent = d.feel;
    $('#avNote').textContent = d.note;
    $$('#avTabs button').forEach((b) => b.classList.toggle('is-on', b.dataset.a === k));
  }
  $$('#avTabs button').forEach((b) => b.addEventListener('click', () => avSet(b.dataset.a)));
  avSet('night');

  /* ── §05 变更七步 ─────────────────────────────────── */
  const CHG = {
    1: ['提出变更', '申请人写清楚：变更原因、过程、影响、潜在风险、联系人、批准人、回滚计划。缺一项，单子不成立。', '回滚计划必须写'],
    2: ['评估变更', '评审人判断必要性：是不是已有方案、能不能合并或推迟；评估业务影响、资源与风险，以及执行人的能力。', '不批“说不清影响”的变更'],
    3: ['协调变更', '把批准后的变更翻译成具体步骤和行动计划，发出变更通告，确保相关方都知道。', '跨部门必须提前通告'],
    4: ['测试确认', '变更前完成测试并出报告；不确定的点，先在准生产或小规模生产验证。', '没有测试报告不实施'],
    5: ['确定变更', '复杂变更要备好变更大纲：每一步操作 + 预期结果，实施时逐条对照。', '关键步骤要有核对清单'],
    6: ['实施变更', '按大纲执行，现场记录实际结果与偏差；异常时按回滚计划立即退出。', '回滚演练过才算有回滚'],
    7: ['回顾变更', '变更后回看：是否达成目标、有没有副作用、下一步改什么。', '不回顾 = 下次再踩同一个坑']
  };
  function chgSet(s) {
    const d = CHG[s];
    $('#chgTitle').textContent = d[0];
    $('#chgDesc').textContent = d[1];
    $('#chgGate').textContent = d[2];
    $('#chgStepNo').textContent = 'STEP ' + s + ' / 7';
    $$('#chgSteps .step').forEach((b) => b.classList.toggle('is-on', +b.dataset.s === s));
    $('#chgNote').innerHTML = s === 4
      ? '第 4 步最容易被跳：<b>没有测试报告的变更，等于把风险直接放进生产。</b>'
      : s === 7
        ? '第 7 步最容易被省：<b>不复盘，同样的坑下次还会踩。</b>'
        : '七步是一条链：前一步的产出是后一步的输入，任何一步留空，风险都会往下传。';
  }
  $$('#chgSteps .step').forEach((b) => b.addEventListener('click', () => chgSet(+b.dataset.s)));
  chgSet(1);

  /* ── §06 事件三档动作 ─────────────────────────────── */
  const EV = {
    limit: { cond: '超过 60 笔/分', act: '排队，或回“系统太忙”', other: '不受影响', cost: '该商户部分请求等待', hint: '当前：限流' },
    break: { cond: '持续超过阈值 / 压测误连生产', act: '直接断开该商户流量', other: '受保护', cost: '该商户完全不可用，其他商户正常', hint: '当前：熔断' },
    degrade: { cond: '整体处理能力下降 30%', act: '按 100/80/60/40/20% 放行', other: '按比例受影响', cost: '全局按客户分级随机拦截', hint: '当前：降级' }
  };
  function evSet(k) {
    const d = EV[k];
    $('#evCond').textContent = d.cond;
    $('#evAct').textContent = d.act;
    $('#evOther').textContent = d.other;
    $('#evCost').textContent = d.cost;
    $('#evHint').textContent = d.hint;
    $$('#evTabs button').forEach((b) => b.classList.toggle('is-on', b.dataset.v === k));
    $('#evNote').innerHTML = k === 'limit'
      ? '限流：把超出的请求放进队列或退回商户，<b>其他商户不受影响</b>；适合“单个商户突发流量”。'
      : k === 'break'
        ? '熔断：像保险丝一样直接断开，<b>用个别商户的不可用换大多数商户的可用</b>；阈值要按设备和商户预先定。'
        : '降级：系统整体能力不足时弃车保帅，<b>按 100/80/60/40/20% 分级放行</b>；代价是所有商户都可能被随机拦截。';
  }
  $$('#evTabs button').forEach((b) => b.addEventListener('click', () => evSet(b.dataset.v)));
  evSet('limit');

  /* ── §07 故障时间线 ───────────────────────────────── */
  const FLT = [
    { t: '00:00', k: '发现', d: '运营系统看到用户报告：刚变更上线的 G 系统里，大量电子钱包数据查不到。' },
    { t: '00:03', k: '应急', d: '启动应急机制，建故障热线；值班应用 / 运维 / 技术支持三岗在 3 分钟内加入应急会议。' },
    { t: '00:10', k: '定位', d: '排查发现存储电子钱包数据的表被清空；DBA 紧急恢复数据表。' },
    { t: '00:20', k: '回滚', d: '对前一夜的 G 系统变更执行紧急回滚，切断继续删数据的路径。' },
    { t: '00:30', k: '恢复', d: '服务恢复，用户可查询数据；随后进入复盘：代码交叉走查缺失、测试未全覆盖。' }
  ];
  let fltIdx = 0;
  function fltSet(i) {
    fltIdx = Math.max(0, Math.min(FLT.length - 1, i));
    const d = FLT[fltIdx];
    $('#fltClock').textContent = d.t;
    $$('#fltTrack .ft').forEach((el, n) => el.classList.toggle('is-on', n <= fltIdx));
    $('#fltNote').innerHTML = fltIdx === 4
      ? '复盘发现两处缺失：<b>代码没有交叉走查、测试没有全覆盖</b>。真正的修复不是“回滚一次”，而是把这两个流程补上。'
      : '当前：' + d.k + '。' + d.d;
    $('#fltPrev').disabled = fltIdx === 0;
    $('#fltNext').disabled = fltIdx === FLT.length - 1;
  }
  $('#fltPrev').addEventListener('click', () => fltSet(fltIdx - 1));
  $('#fltNext').addEventListener('click', () => fltSet(fltIdx + 1));
  $$('#fltTrack .ft').forEach((el, n) => el.addEventListener('click', () => fltSet(n)));
  fltSet(0);

  /* ── 自检 ─────────────────────────────────────────── */
  window.__selfCheck = () => {
    const checks = [];
    const ok = (name, pass, got) => checks.push({ name, pass: !!pass, got });

    ok('SLA：默认 0% 两口径一致', $('#vTime').textContent === $('#vArea').textContent, $('#vArea').textContent);
    $('#slaPeak').value = 100; slaSet();
    ok('SLA：全高峰时面积法 99.40%', $('#vArea').textContent === '99.40%', $('#vArea').textContent);
    ok('SLA：时间法保持 99.90%', $('#vTime').textContent === '99.90%', $('#vTime').textContent);
    $('#slaPeak').value = 0; slaSet();

    ok('容量：默认实际承载 70', $('#capReal').textContent === '70', $('#capReal').textContent);
    $('#capUse').value = 90; $('#capNow').value = 100; capSet();
    ok('容量：90% 利用率提示尖峰风险', $('#capNote').textContent.includes('尖峰'), $('#capNote').textContent.slice(0, 30));
    $('#capUse').value = 70; capSet();

    avSet('peak');
    ok('可用性：高峰面积法 99.40%', $('#avArea').textContent === '99.40%', $('#avArea').textContent);
    ok('可用性：体感为刷不出付款码', $('#avFeel').textContent.includes('刷不出'), $('#avFeel').textContent);
    avSet('night');
    ok('可用性：后半夜面积法 99.99%', $('#avArea').textContent === '99.99%', $('#avArea').textContent);

    chgSet(4);
    ok('变更：第 4 步闸门是测试报告', $('#chgGate').textContent.includes('测试报告'), $('#chgGate').textContent);
    chgSet(1);

    evSet('break');
    ok('事件：熔断下其他商户受保护', $('#evOther').textContent === '受保护', $('#evOther').textContent);
    evSet('limit');

    fltSet(4);
    ok('故障：第 30 分钟服务恢复', $('#fltClock').textContent === '00:30', $('#fltClock').textContent);
    fltSet(0);

    // 恢复默认展示
    $('#slaPeak').value = 0; slaSet();
    $('#capNow').value = 100; $('#capUse').value = 70; $('#capGrow').value = 40; capSet();
    avSet('night'); chgSet(1); evSet('limit'); fltSet(0);
    return checks;
  };
})();
