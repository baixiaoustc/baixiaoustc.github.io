/* CH.07 · 支付中的应用设计
   八站接力 / 两套语言 / 幂等 / 两套状态 / 掉单 /
   风控预算 / 计费 / 账务与账户 / 接入与存储 */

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

  const REVEAL = '.sec-head, .kyc-lab, .trans, .idem, .fsm, .drop, .risk, .calc, .ledger, .batch, .adapt, .model8, .three-law, .quiz';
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

  /* ── §01 八站接力 ──────────────────────────────────── */
  const ST = {
    recv: {
      k: 'STOP 01 / RECEIVE', name: '接收', who: '商户 POS → 支付系统 API 网关',
      in: '设备 ID、订单号、金额 2415、授权号码、签名、随机数 Nonce。',
      act: '验签，确认请求来自签约商户；校验 Nonce 防重复；检查授权号码——它才是用户同意扣款的指示。',
      out: '一条可信的支付请求；后续所有处理都以它为准。',
      risk: '只看金额不看签名 → 伪造请求；不校验 Nonce → 重放；授权码缺失 → 扣款无依据。',
      sys: 'API 网关 + 验签服务 + 防重表。',
      next: '存储要原样落库，别只留在内存里。',
      ek: '这一笔的请求', ex: 'OrderAmount 2415 JPY；AuthCode 9000…；Nonce 一次性。'
    },
    store: {
      k: 'STOP 02 / STORE', name: '存储', who: '支付系统 → 数据库 / 归档库',
      in: '支付请求，以及后续的支付指令与银行回执。',
      act: '落库；按数据近因性分级：0–6 个月放生产库，7–24 个月放归档库，2 年以上压缩后离线。',
      out: '可追溯的记录；出事时能还原「当时发了什么、收到什么」。',
      risk: '只留内存 / 日志 → 重启即丢；不分级 → 生产库被历史数据拖慢。',
      sys: '生产库 + 归档库 + 离线存储。',
      next: '执行要从库里取出请求，再构造指令。',
      ek: '分级存储策略', ex: '0–6 个月 → 生产库；7–24 个月 → 归档库；2 年以上 → 压缩离线。'
    },
    exec: {
      k: 'STOP 03 / EXECUTE', name: '执行', who: '支付系统 → 银行 / 钱包',
      in: '支付请求 + 可用通道列表。',
      act: '选最有利的通道；按银行协议构造指令：amount 2415、code、merchant_id、pos_id、store_id。',
      out: '一条银行听得懂的支付指令。',
      risk: '字段翻译错或漏 → 银行拒付、扣错钱；通道选错 → 成本高或直接失败。',
      sys: '通道管理 + 指令构造器 + 银行接入服务。',
      next: '结果站要等银行回执，不能假设成功。',
      ek: '两套交互的中间层', ex: '商户请求 → 支付系统翻译 → 银行指令；方向相反时再翻译一次。'
    },
    result: {
      k: 'STOP 04 / RESULT', name: '结果', who: '银行 / 钱包 → 支付系统',
      in: '银行回执：result_code、message、acquiring_order_id、paid_at。',
      act: '解析回执，判断成功 / 失败；超时或无回包则标 UNKNOWN，不能猜。',
      out: '一条可凭证化的执行结果。',
      risk: '把超时当失败 → 错账；不存回执 → 无法审计。',
      sys: '结果处理器 + 状态机。',
      next: '返回商户要按商户协议重新组装。',
      ek: '结果三态', ex: '成功 / 失败 / 未知——「未知」是合法状态，不是异常。'
    },
    notify: {
      k: 'STOP 05 / NOTIFY', name: '返回', who: '支付系统 → 商户',
      in: '执行结果 + 商户协议格式。',
      act: '组装 Result / ResultDesc / TradeTime / Sign；通过回调或轮询返回；失败要重发。',
      out: '商户能看到的结果；POS 打印成功或失败。',
      risk: '通知丢失 → 商户以为没成功又重试；重复通知 → 商户重复发货。',
      sys: '通知服务 + 重发队列 + 通知幂等。',
      next: '计费要基于已确认的结果。',
      ek: '通知也要幂等', ex: '同一个 TradeNo 的通知重发多次，商户侧只能处理一次。'
    },
    fee: {
      k: 'STOP 06 / BILLING', name: '计费', who: '支付系统计费服务',
      in: '金额 + 商户费率规则 + 各参与方。',
      act: '按六种方式之一定费；算商户应收、支付机构手续费、代理费、卡组织 / 金融机构费用；确定内扣或外扣。',
      out: '一份费用明细，分到各主体。',
      risk: '费率档位错、内扣外扣混、漏算代理 → 分账全错。',
      sys: '计费规则库 + 计费引擎。',
      next: '账务要把费用明细写成凭证。',
      ek: '六种计费方式', ex: '按金额 / 按笔数 / 金额梯级 / 笔数梯级 / 包月包年 / 特定活动。'
    },
    ledger: {
      k: 'STOP 07 / LEDGER', name: '账务', who: '计费 → 账务',
      in: '计费结果 + 业务事件。',
      act: '写账务分录，做电子签章防篡改；账务是账户更新的依据，也是审计的根据。',
      out: '有凭证、可审计的账务记录。',
      risk: '不记账务直接改余额 → 账实不平；凭证无签章 → 事后可被改。',
      sys: '账务库 + 签章服务。',
      next: '余额更新只能读账务，不能凭空加钱。',
      ek: '一张凭证 = 一个可审计的原因', ex: '平时极少用，查差异、做审计时全靠它。'
    },
    balance: {
      k: 'STOP 08 / BALANCE', name: '余额', who: '账务 → 账户',
      in: '已签章的账务记录。',
      act: '更新商户、代理、机构与支付机构自身的余额；异步批量，减少锁表。',
      out: '最新余额，支撑支付后的结算与出款。',
      risk: '同步逐笔更新 → 锁表；并发更新 → 余额错乱。',
      sys: '账户服务 + 批量任务。',
      next: '支付后结算从这里读余额。',
      ek: '余额是结果，不是原因', ex: '余额 = 账务的累计结果；直接改余额，等于跳过原因写结果。'
    }
  };
  const ST_ORDER = ['recv', 'store', 'exec', 'result', 'notify', 'fee', 'ledger', 'balance'];
  function setStation(key) {
    const d = ST[key];
    $('#kycK').textContent = d.k;
    $('#kycName').textContent = d.name;
    $('#kycWho').textContent = d.who;
    $('#kycIn').textContent = d.in;
    $('#kycAct').textContent = d.act;
    $('#kycOut').textContent = d.out;
    $('#kycRisk').textContent = d.risk;
    $('#kycSys').textContent = d.sys;
    $('#kycNext').textContent = d.next;
    $('#kycExtraK').textContent = d.ek;
    $('#kycExtra').textContent = d.ex;
    const idx = ST_ORDER.indexOf(key);
    $('#kycProg').style.width = ((idx + 1) / 8 * 100) + '%';
    $('#kycProgT').textContent = `${idx + 1} / 8`;
    $$('#kycRail .kc').forEach((b) => {
      b.classList.toggle('is-on', b.dataset.k === key);
      b.classList.toggle('is-done', ST_ORDER.indexOf(b.dataset.k) < idx);
    });
  }
  $$('#kycRail .kc').forEach((b) => b.addEventListener('click', () => setStation(b.dataset.k)));
  setStation('recv');

  /* ── §02 两套语言 ──────────────────────────────────── */
  const FIELDS = [
    { id: 'tradeNo', m: 'TradeNo', mb: '商户订单号', b: 'merchant_order_id', bb: '银行订单号', note: '不能直传：支付系统要补机构前缀，把商户内唯一的订单号变成全局唯一。案例里 <b>P20220622171944</b> 变成 <b>00YV097G0003P20220622171944</b>。' },
    { id: 'amount', m: 'OrderAmount', mb: '订单金额', b: 'amount', bb: '指令金额', note: '要显式带单位与币种：<b>2415 JPY</b>。日元没有小数位；如果按人民币的「分」去处理，金额会差 100 倍。' },
    { id: 'auth', m: 'AuthCode', mb: '授权号码', b: 'code', bb: '授权码', note: '原样透传。<b>AuthCode 是用户同意从账户扣款的指示</b>，是整条请求的核心；丢了它，扣款就没有依据。' },
    { id: 'device', m: 'DeviceId', mb: '设备号', b: 'pos_id', bb: '银行侧设备号', note: '要映射：商户的 <b>Shrimp-0000011-0002</b> 银行不认，案例里换成它自己的 <b>pos_id = 3</b>。' },
    { id: 'type', m: 'TradeType', mb: '支付类型', b: 'payment_method', bb: '支付方式', note: '枚举映射，不是字符串复制：商户写 <b>Sashimi-Pay</b>，银行要它自己的通道代码。' },
    { id: 'sign', m: 'Sign', mb: '商户签名', b: 'signature', bb: '银行报文签名', note: '不能复用：商户签名只证明「这笔请求来自商户」；给银行的报文必须用银行密钥 <b>重新签名</b>。' },
    { id: 'nonce', m: 'Nonce', mb: '随机数', b: '—', bb: '不传给银行', note: 'Nonce 只在支付系统内部防重：<b>不传给银行</b>，银行也不认。把它当业务字段传过去，只会污染接口。' },
    { id: 'detail', m: 'Detail', mb: '商品描述', b: 'description', bb: '商品描述', note: '可以为空，但不能影响金额与订单语义。案例里 Detail 就是空串；<b>缺失时不要臆造</b>。' }
  ];
  function renderTrans() {
    $('#transLeft').innerHTML = FIELDS.map((f) => `
      <button class="tf" data-f="${f.id}">
        <span class="tf-n">${f.m}</span><b>${f.mb}</b><em>商户 API 字段</em>
      </button>`).join('');
    $('#transRight').innerHTML = FIELDS.map((f) => `
      <div class="tf" data-b="${f.id}">
        <span class="tf-n">${f.b}</span><b>${f.bb}</b><em>银行接口字段</em>
      </div>`).join('');
  }
  function setField(id) {
    const f = FIELDS.find((x) => x.id === id) || FIELDS[0];
    $$('#transLeft .tf').forEach((b) => b.classList.toggle('is-on', b.dataset.f === f.id));
    $$('#transRight .tf').forEach((b) => b.classList.toggle('is-on', b.dataset.b === f.id));
    $('#transK').textContent = `字段 ${String(FIELDS.indexOf(f) + 1).padStart(2, '0')} / ${f.m} → ${f.b}`;
    $('#transText').innerHTML = f.note;
  }
  $('#transLeft').addEventListener('click', (e) => {
    const b = e.target.closest('.tf');
    if (b) setField(b.dataset.f);
  });
  renderTrans();
  setField('tradeNo');

  /* ── §03 幂等 ──────────────────────────────────────── */
  let idemOn = true;
  function idemResetUI() {
    $('#idemLog').innerHTML = '<div class="il-row is-idle mono">等待模拟…</div>';
    $('#ioDue').textContent = '0';
    $('#ioActual').textContent = '0';
    $('#ioGap').textContent = '0';
    $('#ioBar').style.width = '0%';
    $('#ioBar').classList.remove('ok');
    $('#ioNote').textContent = '未发生扣款。';
  }
  function runIdem() {
    const rows = [];
    let actual = 0;
    for (let i = 1; i <= 3; i++) {
      if (idemOn && i > 1) {
        rows.push(`<div class="il-row is-ok">#${i} 同 TradeNo + 同 Nonce → <b>幂等命中</b>，返回首次结果，不扣款</div>`);
      } else {
        actual++;
        rows.push(`<div class="il-row${idemOn ? ' is-ok' : ' is-bad'}">#${i} ${idemOn ? 'Nonce 首次出现' : '无幂等键'} → <b>受理，扣款 2415 JPY</b></div>`);
      }
    }
    $('#idemLog').innerHTML = rows.join('');
    $('#ioDue').textContent = '3';
    $('#ioActual').textContent = String(actual);
    $('#ioGap').textContent = String(actual - 1);
    $('#ioBar').style.width = (actual / 3 * 100) + '%';
    $('#ioBar').classList.toggle('ok', actual === 1);
    $('#ioNote').textContent = actual === 1
      ? '3 次请求只扣 1 次；响应丢失导致的重试被安全吸收。'
      : '3 次请求扣了 3 次；重复扣款 2 次，需要退款、赔付和解释。';
  }
  $('#idemKey').addEventListener('change', (e) => { idemOn = e.target.checked; idemResetUI(); });
  $('#btnRetry').addEventListener('click', runIdem);
  $('#btnIdemReset').addEventListener('click', idemResetUI);
  idemResetUI();

  /* ── §04 状态机 ────────────────────────────────────── */
  const FSM_NODE = {
    CREATED: '已创建', SENT: '已提交', SUCCESS: '成功', FAILED: '失败', UNKNOWN: '未知'
  };
  const FSM_EVENT = {
    submit: { to: 'SENT', msg: '向银行提交扣款指令 → <b>已提交</b>，开始等待回执。' },
    ok: { to: 'SUCCESS', msg: '银行回执：成功 → <b>成功</b>；指令终态，可计费、可结算。' },
    fail: { to: 'FAILED', msg: '银行回执：失败 → <b>失败</b>；本次扣款未发生，通知商户重试或换通道。' },
    timeout: { to: 'UNKNOWN', msg: '超时无回包 → <b>未知</b>。钱可能已经动了，不能假装成功，也不能直接判失败。' },
    qok: { to: 'SUCCESS', msg: '查询 / 对账确认成功 → <b>成功</b>；把未知补记成成功。' },
    qfail: { to: 'FAILED', msg: '查询确认失败 → <b>失败</b>；把未知补记成失败，不留悬挂。' }
  };
  let fsmState = 'CREATED';
  const FSM_ALLOWED = {
    CREATED: ['submit', 'reset'],
    SENT: ['ok', 'fail', 'timeout', 'reset'],
    SUCCESS: ['reset'],
    FAILED: ['reset'],
    UNKNOWN: ['qok', 'qfail', 'reset']
  };
  function renderFsm(instant = true) {
    $$('#fsmFlow .fsm-node').forEach((n) => {
      n.classList.remove('is-cur', 'is-bad', 'is-good');
      if (n.dataset.s === fsmState) n.classList.add('is-cur');
    });
    const cur = $(`#fsmFlow .fsm-node[data-s="${fsmState}"]`);
    if (cur && fsmState === 'SUCCESS') cur.classList.add('is-good');
    if (cur && (fsmState === 'FAILED' || fsmState === 'UNKNOWN')) cur.classList.add('is-bad');
    $$('#fsmEvents .btn').forEach((b) => {
      const e = b.dataset.e;
      if (!e || e === 'reset') return;
      b.disabled = !FSM_ALLOWED[fsmState].includes(e);
    });
  }
  function fsmApply(e) {
    if (e === 'reset') {
      fsmState = 'CREATED';
      $('#fsmLog').innerHTML = '当前：<b>已创建</b>。点「提交指令」，看它如何迁移。';
      renderFsm(true);
      return;
    }
    if (!FSM_ALLOWED[fsmState].includes(e)) {
      $('#fsmLog').innerHTML = `当前是 <b>${FSM_NODE[fsmState]}</b>，事件「${e}」不适用。先看可用事件。`;
      return;
    }
    const t = FSM_EVENT[e];
    fsmState = t.to;
    $('#fsmLog').innerHTML = t.msg;
    renderFsm(true);
  }
  $$('#fsmEvents .btn').forEach((b) => b.addEventListener('click', () => fsmApply(b.dataset.e)));
  renderFsm(true);

  /* ── §05 掉单 ──────────────────────────────────────── */
  let dropT = 10;
  const DROP_POS = { 3: 52, 10: 72, 30: 92 };
  function setDrop(t) {
    dropT = t;
    $$('#dropTabs button').forEach((b) => b.classList.toggle('is-on', Number(b.dataset.t) === t));
    const pos = DROP_POS[t];
    const gap = $('#dropGap');
    gap.style.left = '18%';
    gap.style.width = (pos - 18) + '%';
    $('#dropTimeoutLabel').style.left = pos + '%';
    $('#dropTimeoutLabel').innerHTML = `<span class="mono">t+${t}s</span>超时判定`;
    $('#dropWin').textContent = (t - 0.2).toFixed(1) + 's';
    $('#dropHang').textContent = '10 笔';
    $('#dropFalse').textContent = t === 3 ? '2 笔' : '0 笔';
    $('#dropGapText').textContent = `敞口：钱已动，状态未知，持续 ${(t - 0.2).toFixed(1)}s`;
  }
  function dropLog(msg) { $('#dropLog').innerHTML = msg; }
  $$('#dropTabs button').forEach((b) => b.addEventListener('click', () => {
    setDrop(Number(b.dataset.t));
    dropLog(`超时阈值改为 <b>${dropT}s</b>。点「跑一笔掉单」，看这条链路会发生什么。`);
  }));
  $('#btnDrop').addEventListener('click', () => {
    setDrop(dropT);
    dropLog(`t+0.2s 银行已扣款；t+0.3s 回包在网络上丢失；支付系统等到 <b>t+${dropT}s</b> 仍无结果 → 标 UNKNOWN。资金已动、状态未知，这就是掉单。`);
  });
  $('#btnQuery').addEventListener('click', () => {
    dropLog(`t+${dropT}s+5s 发起查询：银行回执成功 → UNKNOWN <b>补记为 SUCCESS</b>，再通知商户。若查询也失败，进对账日人工核对，不直接判失败。`);
    $('#dropTimeoutLabel').classList.add('ok');
    $('#dropTimeoutLabel').classList.remove('unk');
  });
  $('#btnDropReset').addEventListener('click', () => {
    setDrop(10);
    $('#dropTimeoutLabel').classList.add('unk');
    $('#dropTimeoutLabel').classList.remove('ok');
    dropLog('拖超时阈值，再点「跑一笔掉单」，看资金流与信息流在哪里分叉。');
  });
  setDrop(10);

  /* ── §06 风控 ──────────────────────────────────────── */
  function riskRun() {
    const white = $('#riskWhite').checked, black = $('#riskBlack').checked;
    const probe = $('#riskProbe').checked, c4999 = $('#risk4999').checked;
    const time = $('#riskTime').checked, extra = $('#riskExtra').checked;
    $$('.risk-rules .rr').forEach((r) => r.classList.remove('is-run', 'is-skip', 'is-hit'));

    let total = 0, v = '通过', n = '无风险特征，正常放行。', cls = 'good';
    if (white) {
      total = 3; v = '通过'; n = '白名单命中：3ms 内直接放行，后面的检查全部跳过。'; cls = 'good';
      $$('.risk-rules .rr').forEach((r) => r.classList.add('is-skip'));
      $(`.risk-rules .rr[data-r="white"]`).classList.remove('is-skip');
      $(`.risk-rules .rr[data-r="white"]`).classList.add('is-run');
    } else {
      [['white', 3], ['black', 5]].forEach(([k, ms]) => {
        total += ms;
        const el = $(`.risk-rules .rr[data-r="${k}"]`);
        el.classList.add(k === 'black' && black ? 'is-hit' : 'is-run');
      });
      if (black) {
        v = '停止'; n = '黑名单命中：8ms 内停止，不扣款，转风控运营。'; cls = 'bad';
        $$('.risk-rules .rr[data-r="amount"],.risk-rules .rr[data-r="time"],.risk-rules .rr[data-r="extra"]').forEach((r) => r.classList.add('is-skip'));
      } else {
        total += 4;
        $('.risk-rules .rr[data-r="amount"]').classList.add(probe || c4999 ? 'is-hit' : 'is-run');
        if (probe || c4999) {
          v = '关注'; n = probe ? '小额反复像试探：放行但打标关注，后续盯同类请求。' : '4999 贴着限额：像拆单，放行但打标关注。';
          cls = '';
          $$('.risk-rules .rr[data-r="time"],.risk-rules .rr[data-r="extra"]').forEach((r) => r.classList.add('is-skip'));
        } else {
          total += 6;
          $('.risk-rules .rr[data-r="time"]').classList.add(time ? 'is-hit' : 'is-run');
          if (time) {
            v = '人工'; n = '异常时段 + 高金额：18ms 内挂起，转人工电话核实，不直接放行。'; cls = '';
            $('.risk-rules .rr[data-r="extra"]').classList.add('is-skip');
          } else if (extra) {
            total += 14;
            v = '超时 → 通过'; n = '规则跑到 32ms，超过 30ms 预算；系统按「通过」放行，风险留给事后。'; cls = 'bad';
            $('.risk-rules .rr[data-r="extra"]').classList.add('is-hit');
          } else {
            total += 14; // 未勾选也展示规则耗时？不，仅未运行时
            total -= 14;
          }
        }
      }
    }
    // 未勾选 extra 时，把 extra 行标为跳过
    if (!extra || white || black || probe || c4999 || time) {
      if (!extra) $('.risk-rules .rr[data-r="extra"]').classList.add('is-skip');
    }
    $('#riskTotal').textContent = total + 'ms';
    const fill = $('#riskBarFill');
    fill.style.width = Math.min(total / 40 * 100, 100) + '%';
    fill.classList.toggle('over', total > 30);
    const box = $('#riskVerdict');
    box.classList.remove('bad', 'good');
    if (cls) box.classList.add(cls);
    $('#riskV').textContent = v;
    $('#riskN').textContent = n;
  }
  $('#btnRisk').addEventListener('click', riskRun);
  $('#btnRiskReset').addEventListener('click', () => {
    ['riskWhite', 'riskBlack', 'riskProbe', 'risk4999', 'riskTime', 'riskExtra'].forEach((id) => { $('#' + id).checked = false; });
    $$('.risk-rules .rr').forEach((r) => r.classList.remove('is-run', 'is-skip', 'is-hit'));
    $('#riskTotal').textContent = '0ms';
    $('#riskBarFill').style.width = '0%';
    $('#riskBarFill').classList.remove('over');
    $('#riskV').textContent = '—';
    $('#riskN').textContent = '选特征，再点开始判断。';
    $('#riskVerdict').classList.remove('bad', 'good');
  });
  riskRun();

  /* ── §07 计费 ──────────────────────────────────────── */
  let feeMethod = 'tier';
  let feeDeductMode = 'inner';
  const FEE_NOTE = {
    pct: '按支付金额比例：示例 0.6%。金额越大，费用越大；不封顶。',
    count: '按笔数固定：示例 2 元/笔；与金额无关，笔数越多费用越高。',
    tier: '书中的阶梯示例：0–100 万元 2.0%，100–1000 万元 1.6%，1000–9999 万元 1.2%。整笔按所在档位计费。',
    ctier: '按笔数梯级：示例 0–1 万笔 2 元/笔，1–10 万笔 1.5 元/笔。',
    period: '按时间范围：包月 / 包年，交易多少都只收固定费用。',
    event: '按特定活动：如马拉松、啤酒节，一口价服务费。'
  };
  function calcFee(mode, amountW) {
    if (mode === 'pct') return { fee: amountW * 0.006, tier: '固定比例', rate: '0.6%' };
    if (mode === 'tier') {
      if (amountW <= 100) return { fee: amountW * 0.02, tier: '0–100 万元', rate: '2.0%' };
      if (amountW <= 1000) return { fee: amountW * 0.016, tier: '100–1000 万元', rate: '1.6%' };
      return { fee: amountW * 0.012, tier: '1000–9999 万元', rate: '1.2%' };
    }
    if (mode === 'count') return { fee: 0.2, tier: '示例 1,000 笔 · 2 元/笔', rate: '固定' };
    if (mode === 'ctier') return { fee: 2, tier: '示例 10,000 笔 · 2 元/笔', rate: '梯级' };
    if (mode === 'period') return { fee: 0.5, tier: '包月 5,000 元', rate: '固定' };
    return { fee: 2, tier: '活动一口价 20,000 元', rate: '一口价' };
  }
  function renderFee() {
    const amountW = Number($('#feeRange').value);
    const r = calcFee(feeMethod, amountW);
    $('#feeAmount').textContent = amountW + ' 万元';
    $('#feeDue').textContent = r.fee.toFixed(2);
    $('#feeTier').textContent = r.tier;
    $('#feeRate').textContent = r.rate;
    $('#feeEff').textContent = (r.fee / amountW * 100).toFixed(2) + '%';
    $('#feeTank').style.width = Math.min(r.fee / 60 * 100, 100) + '%';
    const inner = amountW - r.fee;
    $('#feeInner').textContent = feeDeductMode === 'inner' ? inner.toFixed(2) + ' 万' : amountW.toFixed(2) + ' 万';
    $('#feeOuter').textContent = feeDeductMode === 'outer' ? amountW.toFixed(2) + ' 万' : inner.toFixed(2) + ' 万';
    $('#feeColA').classList.toggle('is-on', feeDeductMode === 'inner');
    $('#feeColB').classList.toggle('is-on', feeDeductMode === 'outer');
    $('#feeNote').innerHTML = `<b>${r.tier}</b> · ${FEE_NOTE[feeMethod]}`;
    $('#feeCalcNote').textContent = feeMethod === 'tier'
      ? '书中的阶梯示例：0–100 万元按 2.0%，100–1000 万元按 1.6%，1000–9999 万元按 1.2%。'
      : '当前展示的是该计费方式的示例口径；金额滑杆只影响按金额 / 金额梯级两种。';
  }
  $('#feeRange').addEventListener('input', renderFee);
  $('#feeMethods').addEventListener('click', (e) => {
    const b = e.target.closest('.fm');
    if (!b) return;
    feeMethod = b.dataset.m;
    $$('#feeMethods .fm').forEach((x) => x.classList.toggle('is-on', x === b));
    renderFee();
  });
  $('#feeDeduct').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    feeDeductMode = b.dataset.d;
    $$('#feeDeduct button').forEach((x) => x.classList.toggle('is-on', x === b));
    renderFee();
  });
  renderFee();

  /* ── §08 账务与账户 ────────────────────────────────── */
  let lgBalance = 1000, lgSum = 1000, lgRows = [{ id: 'D1', text: '期初入账', val: '+1,000.00', bad: false }];
  const money = (n) => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  function renderLg() {
    $('#lgBal').textContent = money(lgBalance);
    $('#lgSum').textContent = money(lgSum);
    $('#lgRows').innerHTML = lgRows.map((r) => `
      <div class="lg-row${r.bad ? ' bad' : ''}"><span class="mono">${r.id}</span><span>${r.text}</span><b class="mono">${r.val}</b></div>`).join('');
    const diff = lgBalance - lgSum;
    $('#lgDiff').hidden = diff === 0;
    $('#lgDiffV').textContent = money(Math.abs(diff));
    const st = $('#lgState');
    st.textContent = diff === 0 ? '平衡' : '不平';
    st.classList.toggle('bad', diff !== 0);
    $('#lgAlarm').hidden = diff === 0;
  }
  $('#btnBad').addEventListener('click', () => {
    lgBalance = 1100;
    lgRows.push({ id: 'BAD', text: '无凭证调整（跳过账务）', val: '+100.00', bad: true });
    renderLg();
  });
  $('#btnGood').addEventListener('click', () => {
    lgBalance = 1100;
    lgSum = 1100;
    lgRows.push({ id: 'D2', text: '计费入账：借 100 / 贷 100', val: '+100.00', bad: false });
    renderLg();
  });
  $('#btnLedgerReset').addEventListener('click', () => {
    lgBalance = 1000; lgSum = 1000;
    lgRows = [{ id: 'D1', text: '期初入账', val: '+1,000.00', bad: false }];
    renderLg();
  });
  renderLg();

  function renderBatch() {
    const n = Number($('#batchRange').value);
    $('#batchN').textContent = n + ' 笔';
    $('#batchSync').textContent = String(n);
    $('#batchAsync').textContent = String(Math.ceil(n / 100));
  }
  $('#batchRange').addEventListener('input', renderBatch);
  renderBatch();

  /* ── §09 接入与存储 ────────────────────────────────── */
  const BANKS = {
    a: {
      name: '银行 A',
      map: [['amount', 'amount'], ['order_no', 'tradeNo'], ['auth_code', 'authCode']],
      note: '字段名接近标准；仍要换单位、换签名算法。适配器 1 个，核心不改。'
    },
    b: {
      name: '银行 B',
      map: [['txnAmt', 'amount'], ['outTradeNo', 'tradeNo'], ['verifyCode', 'authCode']],
      note: '字段全不同，但语义能一一对上。适配器负责转换，核心只认标准参数。'
    },
    c: {
      name: '银行 C',
      map: [['pay_amount', 'amount'], ['merchant_order_id', 'tradeNo'], ['authCode', 'authCode']],
      note: '顺序、大小写、签名规则都不同；核心仍只认 amount / tradeNo / authCode 三个标准字段。'
    }
  };
  function renderBank(key) {
    const b = BANKS[key];
    $('#bankMap').innerHTML = b.map.map(([ext, std]) => `
      <div class="bm-row"><span class="ext">${ext}</span><span class="ar">→</span><span class="std">${std}</span></div>`).join('');
    $('#bankNote').innerHTML = `<b>${b.name}</b>：${b.note}`;
    $$('#bankTabs button').forEach((x) => x.classList.toggle('is-on', x.dataset.b === key));
  }
  $$('#bankTabs button').forEach((b) => b.addEventListener('click', () => renderBank(b.dataset.b)));
  renderBank('a');

  function renderStorage() {
    const age = Number($('#storageRange').value);
    const tier = age <= 6 ? 0 : age <= 24 ? 1 : 2;
    $$('.storage-tiers .st').forEach((s) => s.classList.toggle('is-on', Number(s.dataset.tier) === tier));
    const names = ['生产库', '归档库', '离线压缩'];
    const speed = ['毫秒级', '秒级', '分钟级（先解压）'];
    $('#storageOut').innerHTML = `当前：第 ${age} 个月 → <b>${names[tier]}</b>，查询 ${speed[tier]}。`;
  }
  $('#storageRange').addEventListener('input', renderStorage);
  renderStorage();

  /* ── 自测题折叠 ───────────────────────────────────── */
  $$('#quiz .q-item').forEach((q) => q.addEventListener('click', () => q.classList.toggle('is-open')));

  /* ── 自检 ─────────────────────────────────────────── */
  window.__selfCheck = () => {
    const checks = [];
    const ok = (name, cond, detail = '') => checks.push({ name, ok: !!cond, detail: String(detail) });

    ok('八站：默认接收 1/8', $('#kycName').textContent === '接收' && $('#kycProgT').textContent === '1 / 8');
    setStation('balance');
    ok('八站：余额 8/8', $('#kycName').textContent === '余额' && $('#kycProgT').textContent === '8 / 8');
    ok('八站：走过 7 站', $$('#kycRail .kc.is-done').length === 7);
    setStation('recv');

    ok('翻译：默认 TradeNo', $('#transK').textContent.includes('TradeNo') && $('#transText').textContent.includes('前缀'));
    setField('sign');
    ok('翻译：签名要重签', $('#transText').textContent.includes('重新签名') && $('#transRight .tf[data-b="sign"]').classList.contains('is-on'));
    setField('tradeNo');

    idemOn = true;
    runIdem();
    ok('幂等：3 请求 → 1 次扣款', $('#ioDue').textContent === '3' && $('#ioActual').textContent === '1' && $('#ioGap').textContent === '0');
    $('#idemKey').checked = false; idemOn = false;
    runIdem();
    ok('幂等：关闭后 3 请求 → 3 次扣款', $('#ioActual').textContent === '3' && $('#ioGap').textContent === '2');
    $('#idemKey').checked = true; idemOn = true; idemResetUI();

    fsmState = 'CREATED'; renderFsm();
    fsmApply('submit'); fsmApply('ok');
    ok('状态机：提交 + 成功 → SUCCESS', fsmState === 'SUCCESS');
    fsmApply('reset'); fsmApply('submit'); fsmApply('timeout');
    ok('状态机：超时 → UNKNOWN', fsmState === 'UNKNOWN');
    fsmApply('qok');
    ok('状态机：查询后补记成功', fsmState === 'SUCCESS');
    fsmApply('reset');

    setDrop(3);
    ok('掉单：3s 阈值窗口 2.8s', $('#dropWin').textContent === '2.8s' && $('#dropFalse').textContent === '2 笔');
    $('#btnQuery').click();
    ok('掉单：查询后补记成功', $('#dropLog').textContent.includes('补记为 SUCCESS'));
    setDrop(10);
    $('#btnDropReset').click();

    $('#riskBlack').checked = true;
    riskRun();
    ok('风控：黑名单 → 停止 8ms', $('#riskV').textContent === '停止' && $('#riskTotal').textContent === '8ms');
    $('#btnRiskReset').click();
    $('#riskExtra').checked = true;
    riskRun();
    ok('风控：规则叠加 → 32ms 超时通过', $('#riskV').textContent.includes('超时') && $('#riskTotal').textContent === '32ms');
    $('#btnRiskReset').click();

    $('#feeRange').value = 500;
    renderFee();
    ok('计费：500 万 → 8.00 万 / 1.6%', $('#feeDue').textContent === '8.00' && $('#feeRate').textContent === '1.6%');
    $('#feeRange').value = 1200;
    renderFee();
    ok('计费：1200 万 → 1.2% / 14.40 万', $('#feeRate').textContent === '1.2%' && $('#feeDue').textContent === '14.40');
    $('#feeRange').value = 500;
    renderFee();

    ok('账务：默认平衡 1000', $('#lgBal').textContent === '1,000.00' && $('#lgState').textContent === '平衡');
    $('#btnBad').click();
    ok('账务：直接改余额 → 不平', $('#lgState').textContent === '不平' && $('#lgDiffV').textContent === '100.00' && !$('#lgAlarm').hidden);
    $('#btnLedgerReset').click();
    $('#btnGood').click();
    ok('账务：先记凭证 → 平衡 1100', $('#lgBal').textContent === '1,100.00' && $('#lgState').textContent === '平衡');
    $('#btnLedgerReset').click();

    $('#batchRange').value = 100; renderBatch();
    ok('批量：100 笔 → 同步 100 / 批量 1', $('#batchSync').textContent === '100' && $('#batchAsync').textContent === '1');

    renderBank('b');
    ok('接入：银行 B 字段映射', $('#bankMap').textContent.includes('txnAmt') && $('#bankMap').textContent.includes('tradeNo'));
    renderBank('a');
    $('#storageRange').value = 18; renderStorage();
    ok('存储：18 月 → 归档库', $('#storageOut').textContent.includes('归档库'));
    $('#storageRange').value = 3; renderStorage();

    ok('收口：6 条铁律', $$('.three-law .law').length === 6);
    ok('自测题：4 道', $$('#quiz .q-item').length === 4);

    const fr = $('footer .foot-r');
    ok('页脚左右导航：第6章 / 第8章 / 章节索引',
      !!fr && fr.querySelector('a[href="../ch06/"]') && !!fr.querySelector('a[href="../ch08/"]') &&
      !!fr.querySelector('a[href="../"]'));

    ok('无横向溢出', document.documentElement.scrollWidth <= innerWidth + 1,
      `scrollWidth=${document.documentElement.scrollWidth} innerWidth=${innerWidth}`);

    return checks;
  };
})();
