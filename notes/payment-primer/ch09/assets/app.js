/* CH.09 · 支付的技术实现
   调用 / 批量 / 缓存五层 / 两条红线 / 日志六类六用 /
   日志架构 / 需求本质 / 99.9%^N / 日切批处理 */

(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fmt = (n) => Math.round(n).toLocaleString('en-US');

  /* ── 进度条 + 进场 ─────────────────────────────────── */
  const bar = $('#progress');
  const onScroll = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + '%';
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const REVEAL = '.sec-head, .flow-lab, .batch-lab, .cache-lab, .red-grid, .log-lab, .arch-lab, .req-lab, .rel-lab, .micro-lab, .cut-lab, .aside, .three-law, .quiz';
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

  /* ── §01 同步 / 异步调度台 ─────────────────────────── */
  const FLOW = { n: 12, windows: 3, processMs: 120, acceptMs: 5, speed: 0.12 };
  let flowMode = 'sync';
  let flowRaf = 0;
  let flowT = 0;

  function flowData(mode) {
    const jobs = [];
    for (let i = 0; i < FLOW.n; i++) {
      if (mode === 'sync') {
        const start = Math.floor(i / FLOW.windows) * FLOW.processMs;
        jobs.push({ i, accept: 0, start, end: start + FLOW.processMs });
      } else {
        const accept = Math.floor(i / FLOW.windows) * FLOW.acceptMs;
        const start = Math.max(accept, Math.floor(i / FLOW.windows) * FLOW.processMs);
        jobs.push({ i, accept, start, end: start + FLOW.processMs });
      }
    }
    return {
      jobs,
      entryClear: mode === 'sync' ? Math.max(...jobs.map((j) => j.end)) : Math.max(...jobs.map((j) => j.accept)),
      wait: mode === 'sync' ? FLOW.processMs : FLOW.acceptMs,
      queue: mode === 'sync' ? 0 : FLOW.n - FLOW.windows,
      total: Math.max(...jobs.map((j) => j.end))
    };
  }

  /* 队列深度：异步模式下已入队、消费者还没开工的条数（同步模式恒为 0） */
  function flowDepth(d, t) {
    if (flowMode !== 'async') return 0;
    let n = 0;
    for (const j of d.jobs) if (t >= j.accept && t < j.start) n++;
    return n;
  }

  function flowBuild() {
    const d = flowData(flowMode);
    $('#flowTrack').innerHTML = d.jobs.map((j) => `
      <div class="fjob" data-i="${j.i}"><i class="mono">J${String(j.i + 1).padStart(2, '0')}</i><em>等</em></div>
    `).join('');

    // 时间轴：入口占用条 + 队列积压阶梯面积。两种模式即使停在终态也一眼不同。
    const total = d.total;
    const cuts = [...new Set([0, total, ...d.jobs.flatMap((j) => [j.accept, j.start])])].sort((a, b) => a - b);
    let path = 'M0 10';
    let prev = 0;
    cuts.forEach((t) => {
      const dep = flowDepth(d, t);
      path += ` L${t} ${10 - prev} L${t} ${10 - dep}`;
      prev = dep;
    });
    path += ` L${total} 10 Z`;
    $('#flowTl').innerHTML = `
      <div class="tl-top mono"><span>时间轴</span><b id="flowClock">0 ms</b></div>
      <div class="tl-row">
        <span class="tl-k mono">入口占用</span>
        <div class="tl-plot"><i class="tl-fill" id="tlEntry"></i><i class="tl-head"></i></div>
        <b class="tl-v mono">${d.entryClear} ms</b>
      </div>
      <div class="tl-row">
        <span class="tl-k mono">队列积压</span>
        <div class="tl-plot"><div class="tl-clip" id="tlQueue"><svg viewBox="0 0 ${total} 10" preserveAspectRatio="none" aria-hidden="true"><path d="${path}"/></svg></div><i class="tl-head"></i></div>
        <b class="tl-v mono">${d.queue ? '峰值 ' + d.queue + ' 条' : '无积压'}</b>
      </div>
      <div class="tl-axis mono"><span>0</span><span>120</span><span>240</span><span>360</span><span>${total} ms</span></div>
    `;
  }

  function flowState(j, t) {
    if (t < (flowMode === 'async' ? j.accept : 0)) return 'wait';
    if (flowMode === 'async' && t < j.start) return 'accept';
    if (t < j.start) return 'wait';
    if (t < j.end) return 'work';
    return 'done';
  }

  function flowRenderAt(t) {
    const d = flowData(flowMode);
    $$('#flowTrack .fjob').forEach((el, i) => {
      const s = flowState(d.jobs[i], t);
      el.classList.remove('is-accept', 'is-work', 'is-done');
      if (s === 'accept') el.classList.add('is-accept');
      if (s === 'work') el.classList.add('is-work');
      if (s === 'done') el.classList.add('is-done');
      const label = { wait: '等', accept: '入', work: '算', done: '完' }[s];
      const em = el.querySelector('em');
      if (em) em.textContent = label;
    });

    // 时间轴同步推进
    const k = Math.max(0, Math.min(1, t / d.total));
    const entry = $('#tlEntry');
    if (entry) entry.style.width = (Math.min(t, d.entryClear) / d.total * 100) + '%';
    const clip = $('#tlQueue');
    if (clip) clip.style.clipPath = `inset(0 ${(1 - k) * 100}% 0 0)`;
    $$('#flowTl .tl-head').forEach((h) => { h.style.left = (k * 100) + '%'; });
    const clock = $('#flowClock');
    if (clock) clock.textContent = Math.round(Math.min(t, d.total)) + ' ms';
  }

  function flowStats() {
    const d = flowData(flowMode);
    $('#flowClear').textContent = d.entryClear + ' ms';
    $('#flowWait').textContent = d.wait + ' ms';
    $('#flowQueue').textContent = d.queue + ' 条';
    $('#flowTotal').textContent = d.total + ' ms';
    $('#flowNote').textContent = flowMode === 'sync'
      ? '同步模式：3 个受理窗口，每笔从头处理到尾 120ms；入口 480ms 才清空，12 个调用方轮流等。'
      : '异步模式：受理窗口只花 5ms 把请求入队，入口 15ms 清空；3 个消费者按 120ms 处理，内部最多积压 9 条，总完成仍 480ms。';
  }

  function flowStop() {
    if (flowRaf) { cancelAnimationFrame(flowRaf); flowRaf = 0; }
  }

  /* 回到 t=0 的初始态（还没放请求） */
  function flowReset() {
    flowStop();
    flowRenderAt(0);
  }

  function flowSet(mode, animate) {
    flowStop();
    flowMode = mode;
    $$('#flowTabs button').forEach((b) => b.classList.toggle('is-on', b.dataset.m === mode));
    flowBuild();
    flowStats();
    const d = flowData(flowMode);
    if (animate && !reduced) {
      // 按真实时间插值：480ms 的模拟时长放慢到约 4 秒，人才看得清差别
      const t0 = performance.now();
      flowT = 0;
      flowRenderAt(0);
      const step = (now) => {
        flowT = Math.max(0, (now - t0) * FLOW.speed);
        if (flowT >= d.total) {
          flowRenderAt(d.total + 1);
          flowStop();
          return;
        }
        flowRenderAt(flowT);
        flowRaf = requestAnimationFrame(step);
      };
      flowRaf = requestAnimationFrame(step);
    } else {
      flowRenderAt(d.total + 1);
    }
  }

  // 切模式即重放：同步 / 异步的差别必须在点击的那一刻就看得见
  $$('#flowTabs button').forEach((b) => b.addEventListener('click', () => flowSet(b.dataset.m, true)));
  $('#flowRun').addEventListener('click', () => flowSet(flowMode, true));
  $('#flowReset').addEventListener('click', flowReset);
  flowSet('sync', false);

  /* ── §02 异步批量入账 ─────────────────────────────── */
  const BV = [10000, 100000, 1000000];
  const BS = [1, 50, 100, 500, 1000];
  let bVol = 10000;
  let bIdx = 3;
  let bFail = false;

  function batchRender() {
    const records = bVol * 4;
    const calls = Math.ceil(records / BS[bIdx]);
    const rate = calls / 120;
    const cut = bIdx === 0 ? 0 : (1 - 1 / BS[bIdx]) * 100;
    const logMax = Math.log10(records + 1);
    const w2 = Math.max(2, (Math.log10(calls + 1) / logMax) * 100);

    $('#batchRecords').textContent = fmt(records) + ' 条';
    $('#batchCalls').textContent = fmt(calls) + ' 次';
    $('#batchRate').textContent = rate < 1 ? '<1 次/分' : fmt(rate) + ' 次/分';
    $('#batchCut').textContent = cut === 0 ? '0%' : cut.toFixed(1) + '%';
    $('#batchSizeT').textContent = BS[bIdx] + ' 条';
    $('#batchBar1').style.width = '100%';
    $('#batchBar2').style.width = w2 + '%';
    $('#batchBar1T').textContent = fmt(records) + ' 次';
    $('#batchBar2T').textContent = fmt(calls) + ' 次';
    const banner = $('#batchBanner');
    if (bFail) {
      banner.className = 'batch-banner is-good';
      banner.textContent = `数据库故障 30 秒：${fmt(records)} 条账务记录暂存在 MQ，消费者暂停写库；恢复后继续批量写入。丢失 0 条。`;
    } else {
      banner.className = 'batch-banner';
      banner.textContent = `常态：每 ${BS[bIdx]} 条一批；消费者按数据库忙闲决定何时写，批与批之间留出喘息。`;
    }
    $('#batchFail').textContent = bFail ? '恢复数据库' : '模拟数据库故障 30 秒';
    $$('#batchVol button').forEach((b) => b.classList.toggle('is-on', Number(b.dataset.v) === bVol));
  }

  $$('#batchVol button').forEach((b) => b.addEventListener('click', () => { bVol = Number(b.dataset.v); batchRender(); }));
  $('#batchSize').addEventListener('input', (e) => { bIdx = Number(e.target.value); batchRender(); });
  $('#batchFail').addEventListener('click', () => { bFail = !bFail; batchRender(); });
  batchRender();

  /* ── §03 缓存五层 ─────────────────────────────────── */
  const CACHE = {
    dns: {
      name: '域名层 · DNS', badge: '间接影响核心', cls: '',
      what: '让域名解析最快拿到正确结果；但 ISP、操作系统、浏览器各有各的缓存有效期，改 DNS 不一定立刻影响到 POS 或商户收单设备。',
      data: '域名 → IP 的解析结果', who: 'DNS 服务器、ISP、本地 OS、本地浏览器',
      fail: '解析慢或指向旧地址；变更要预留 TTL 余量', core: '间接影响；不能靠改 DNS 做紧急切流',
      note: 'DNS 缓存分 4 级：DNS 服务器、访问者 ISP、访问者本地 OS、访问者本地浏览器。最难控制的是 ISP 和终端。'
    },
    cdn: {
      name: '内容层 · CDN', badge: '外围服务', cls: 'no',
      what: '把用户要下载的内容预先放到靠近用户的网络边缘，缩短网络距离，分散集中访问的压力。',
      data: '图片、文档、静态内容', who: 'CDN 边缘节点、终端用户',
      fail: '内容回源变慢；支付核心不靠它', core: '不适合核心支付；适合商户介绍、支付前应用、商户后台',
      note: '如果 CDN 有智能路由能力，对核心支付也有帮助，尤其在多网络服务商的环境里。'
    },
    web: {
      name: '网络层 · Web', badge: '基本无关', cls: 'no',
      what: 'Web 服务器把访问者常用的网站信息放在缓存上（热数据），避免频繁访问磁盘上的冷数据。',
      data: '页面、静态资源、热数据', who: 'Web / 反向代理服务器',
      fail: '页面变慢；对支付请求处理影响很小', core: '以内容为核心的应用作用大；支付请求处理基本用不上',
      note: '支付应用的核心是交易处理，不是页面内容，所以 Web 缓存不是主战场。'
    },
    app: {
      name: '应用层 · App', badge: '核心常用', cls: 'core',
      what: '应用服务器把经常调用的数据放到缓存服务上，例如 Redis；支付应用用它存费率、黑白名单、日终报告等。',
      data: '费率、黑白名单、日终报告、会话', who: '支付应用 + Redis 等缓存服务',
      fail: '读变慢；若当唯一副本用，会丢数据', core: '支付核心最常用的一层；缓存放副本，不放唯一来源',
      note: 'App 层缓存最适合支付场景：高频读、变化不快、能容忍短时间不一致。'
    },
    db: {
      name: '数据库 · DB', badge: '最后兜底', cls: '',
      what: '数据库自带的缓存区，存放经常访问的查询结果；但访问缓存也要先访问数据库。',
      data: '查询结果、索引页、热记录', who: '数据库服务本身',
      fail: '查询变慢；压力最终仍落到数据库', core: '只能缓解，不能替代应用层缓存',
      note: '很多系统崩盘的最终原因不是数据库脆弱，而是应用没有正确使用数据库。'
    }
  };
  let cacheKey = 'dns';

  function cacheSet(k) {
    const d = CACHE[k];
    if (!d) return;
    cacheKey = k;
    $('#cacheName').textContent = d.name;
    $('#cacheBadge').textContent = d.badge;
    $('#cacheBadge').className = 'cache-badge' + (d.cls ? ' ' + d.cls : '');
    $('#cacheWhat').textContent = d.what;
    $('#cacheData').textContent = d.data;
    $('#cacheWho').textContent = d.who;
    $('#cacheFail').textContent = d.fail;
    $('#cacheCore').textContent = d.core;
    $('#cacheNote').textContent = d.note;
    $$('#cacheStack .clayer').forEach((b) => b.classList.toggle('is-on', b.dataset.k === k));
  }
  $$('#cacheStack .clayer').forEach((b) => b.addEventListener('click', () => cacheSet(b.dataset.k)));
  cacheSet('dns');

  /* ── §04 缓存红线：Redis / 邮局日终 ────────────────── */
  let redisMode = 'bad';
  let redisDead = false;

  function redisRender() {
    $$('#redisMode button').forEach((b) => b.classList.toggle('is-on', b.dataset.m === redisMode));
    $('#rpBad').classList.toggle('is-on', redisMode === 'bad');
    $('#rpGood').classList.toggle('is-on', redisMode === 'good');
    const v = $('#redisVerdict');
    if (redisMode === 'bad') {
      $('#rnRedisBad').className = 'rn ' + (redisDead ? 'bad' : 'gold');
      $('#rnRedisBad').textContent = redisDead ? 'Redis（已故障）' : 'Redis（唯一副本）';
      if (redisDead) {
        v.className = 'redis-verdict is-bad';
        v.textContent = 'Redis 挂了：这条支付请求只在 Redis 里有一份，直接丢失、无法恢复。后面解析、验签、提交指令全部没有依据。';
      } else {
        v.className = 'redis-verdict';
        v.textContent = '请求只在 Redis 里有一份。点「拔掉 Redis」看后果：这不是缓存，这是把仓库建在了货架上。';
      }
    } else {
      $('#rnMQGood').className = 'rn ' + (redisDead ? 'good' : 'good');
      $('#rnMQGood').textContent = redisDead ? 'MQ（仍持有 1 条）' : 'MQ（持久化）';
      if (redisDead) {
        v.className = 'redis-verdict is-good';
        v.textContent = 'Redis 挂了：0 笔丢失。消费者从 MQ 重放这条请求；Redis 恢复后再补副本。缓存只影响速度，不影响数据。';
      } else {
        v.className = 'redis-verdict';
        v.textContent = '请求先发布到 MQ 持久化，Redis 只放一个副本供后续读取；MQ 还可以做批量入库。';
      }
    }
  }
  $$('#redisMode button').forEach((b) => b.addEventListener('click', () => {
    redisMode = b.dataset.m; redisDead = false; redisRender();
  }));
  $('#redisKill').addEventListener('click', () => { redisDead = true; redisRender(); });
  $('#redisReset').addEventListener('click', () => { redisDead = false; redisRender(); });
  redisRender();

  let poMode = 'off';
  function poRender() {
    $$('#poMode button').forEach((b) => b.classList.toggle('is-on', b.dataset.p === poMode));
    const on = poMode === 'on';
    $('#poDbT').textContent = on ? '0 次' : '10,000+ 次';
    $('#poRedisT').textContent = on ? '10,000+ 次' : '0 次';
    $('#poDbBar').style.width = on ? '2%' : '100%';
    $('#poRedisBar').style.width = on ? '100%' : '0%';
    $('#poNote').textContent = on
      ? '用 Redis 映射表：每台 POS 在日终时随时从 Redis 读当前记录，打印和汇总都走缓存；数据库只承接白天的逐笔写入，不接 17:00 的读峰。'
      : '不用缓存：上万个分局 17:00 同时做日终，每台 POS 都要读自己当天完成的所有支付处理记录，还要按金融机构汇总——全部落到数据库，瞬间压垮资源，并严重冲击其他商户的正常支付。';
  }
  $$('#poMode button').forEach((b) => b.addEventListener('click', () => { poMode = b.dataset.p; poRender(); }));
  poRender();

  /* ── §05 日志六类六用 ─────────────────────────────── */
  const Q = {
    monitor: {
      k: 'VALUE 01 / MONITOR', name: '应用监控',
      desc: '按分钟聚合累积支付金额、累积交易额、累积出错次数，与上周同一天的同一分钟比较；偏离 5%–10% 就启动系统应急。',
      types: ['app'], fields: ['分钟', '累积金额', '累积交易额', '出错次数'],
      sample: 'minute=12:05 amount=1,932,000 txn=8,410 err=3'
    },
    attack: {
      k: 'VALUE 02 / ATTACK', name: '攻击预警',
      desc: '按来源 IP 和请求方式统计，持续观察哪些地区、哪些方法在试探或攻击；来源地区没有商户，很可能是攻击源，可加入黑名单。',
      types: ['net', 'sec'], fields: ['来源 IP', '地区', '请求方法', 'URL', '结果码'],
      sample: 'ip=203.0.113.9 region=XX method=GET url=/gateway status=403'
    },
    audit: {
      k: 'VALUE 03 / AUDIT', name: '运营审计',
      desc: '用日志调查是否有不符合运营管理规范的活动：未经审批改运营数据、未经授权下载客户联络信息等。',
      types: ['ops'], fields: ['操作人', '登录', '授权', '变更前/后', '审批单'],
      sample: 'operator=ops_102 action=UPDATE table=merchant before=0.6% after=0.3%'
    },
    flow: {
      k: 'VALUE 04 / FLOW', name: '流量控制',
      desc: '统计某类前端应用在单位时间的请求量；超过阈值就通知前端熔断或降级，避免系统被突然的流量压倒。',
      types: ['app'], fields: ['应用', '单位时间请求量', '阈值', '熔断/降级'],
      sample: 'app=pay-gateway rps=8,200 threshold=6,000 action=degrade'
    },
    trace: {
      k: 'VALUE 05 / TRACE', name: '调查问题',
      desc: '按 GUID 筛出同一笔支付的所有日志，按时间顺序排列，还原它经过的每个服务，快速定位故障应用。',
      types: ['app'], fields: ['GUID', '时间', '服务', '事件', '耗时'],
      sample: 'guid=9f2c... 10:03:11.204 pay-core recv 12ms'
    },
    product: {
      k: 'VALUE 06 / PRODUCT', name: '优化产品',
      desc: '统计每一步的进入数与成功数，找用户流失点；也可分析每种服务或数据库调用的性能，判断这次是快还是慢。',
      types: ['app'], fields: ['功能点', '进入数', '成功数', '转化率', 'p90 耗时'],
      sample: 'step=login 12,400 → step=3 8,900 → step=4 3,100'
    },
    db: {
      k: 'LOG TYPE / DATABASE', name: '数据库为什么慢',
      desc: '数据库日志记录增删改查、资源使用和内部事件；一条长期占资源的 SQL 就能拖垮其他应用，要靠它抓住元凶。',
      types: ['db'], fields: ['SQL', '执行时间', '锁等待', '资源占用'],
      sample: 'sql=SELECT ... elapsed=2,340ms rows=1 lock_wait=1,800ms'
    }
  };
  let logQ = 'monitor';

  function logSet(q) {
    const d = Q[q];
    if (!d) return;
    logQ = q;
    $('#logK').textContent = d.k;
    $('#logName').textContent = d.name;
    $('#logDesc').textContent = d.desc;
    $('#logFields').innerHTML = d.fields.map((f) => `<span class="lf">${f}</span>`).join('');
    $('#logSample').textContent = d.sample;
    $$('#logQs .lq').forEach((b) => b.classList.toggle('is-on', b.dataset.q === q));
    $$('#logKinds .lkind').forEach((b) => b.classList.toggle('is-on', d.types.includes(b.dataset.k)));
  }
  $$('#logQs .lq').forEach((b) => b.addEventListener('click', () => logSet(b.dataset.q)));
  logSet('monitor');

  /* ── §06 日志架构红线 ─────────────────────────────── */
  let archMode = 'bad';
  let archDead = false;

  function archRender() {
    $$('#archMode button').forEach((b) => b.classList.toggle('is-on', b.dataset.m === archMode));
    const bad = archMode === 'bad';
    $('#archDb').className = 'an' + (archDead ? ' bad' : '');
    $('#archLog').className = 'an' + (archDead ? (bad ? ' bad' : ' good') : '');
    $('#archFwd').className = 'an' + (archDead && bad ? ' bad' : (archDead && !bad ? ' good' : ''));

    const deliver = $('#archDeliver');
    const state = $('#archState');
    const core = $('#archCore');
    if (!archDead) {
      deliver.textContent = '100%'; deliver.className = 'as';
      state.textContent = '正常'; state.className = 'as';
      core.textContent = '正常'; core.className = 'as';
    } else if (bad) {
      deliver.textContent = '0%'; deliver.className = 'as bad';
      state.textContent = '已停止'; state.className = 'as bad';
      core.textContent = '通知中断'; core.className = 'as bad';
    } else {
      deliver.textContent = '100%'; deliver.className = 'as good';
      state.textContent = '降级运行'; state.className = 'as good';
      core.textContent = '正常'; core.className = 'as good';
    }

    const v = $('#archVerdict');
    if (!archDead) {
      v.className = 'arch-verdict';
      v.textContent = bad
        ? '默认：日志写失败时，日志应用停止工作——但它同时负责转发支付结果，于是通知也停了。'
        : '默认：日志写入失败或超时，日志应用放弃这次写入，但继续转发支付结果。';
    } else if (bad) {
      v.className = 'arch-verdict is-bad';
      v.textContent = '磁盘阵列故障 → 日志写库失败 → 日志应用停止 → 银行结果无法转发电商平台 → 所有商户通知中断。辅助服务反客为主，拖垮了主流程。';
    } else {
      v.className = 'arch-verdict is-good';
      v.textContent = '磁盘阵列故障 → 日志写库超时 → 日志应用果断放弃写入、继续转发 → 电商平台 100% 收到支付结果。日志降级，支付不受影响。';
    }
  }
  $$('#archMode button').forEach((b) => b.addEventListener('click', () => { archMode = b.dataset.m; archDead = false; archRender(); }));
  $('#archKill').addEventListener('click', () => { archDead = true; archRender(); });
  $('#archReset').addEventListener('click', () => { archDead = false; archRender(); });
  archRender();

  /* ── §07 需求翻译器 ───────────────────────────────── */
  const REQ = {
    literal: {
      fear: '100%', cost: '高', time: '2–3 秒（目标）',
      html: '<div class="mock-btn">生成 50 万张</div><p>点下去没有任何反馈。组织者不知道系统是在跑，还是已经宕机。</p>'
    },
    coffee: {
      fear: '20%', cost: '≈0', time: '2 分钟（实际）',
      html: '<div class="cup"></div><p>生成中 · 先喝杯咖啡，2 分钟后再回来。</p>'
    },
    bar: {
      fear: '8%', cost: '≈0', time: '2 分钟（实际）',
      html: '<div class="mock-bar"><b>68%</b><i id="reqBar" style="width:0"></i></div><p>已生成 34 万 / 50 万张，预计还需 1 分钟。</p>'
    },
    spin: {
      fear: '15%', cost: '≈0', time: '2 分钟（实际）',
      html: '<div class="spinner"></div><p>正在生成中，请稍候。</p>'
    }
  };
  let reqMode = 'literal';

  function reqSet(m) {
    const d = REQ[m];
    if (!d) return;
    reqMode = m;
    $('#reqFear').textContent = d.fear;
    $('#reqCost').textContent = d.cost;
    $('#reqTime').textContent = d.time;
    $('#reqMock').innerHTML = d.html;
    if (m === 'bar') {
      requestAnimationFrame(() => {
        const el = $('#reqBar');
        if (el) el.style.width = '68%';
      });
    }
    $$('#reqOptions button').forEach((b) => b.classList.toggle('is-on', b.dataset.r === m));
  }
  $$('#reqOptions button').forEach((b) => b.addEventListener('click', () => reqSet(b.dataset.r)));
  reqSet('literal');

  /* ── §08 大道至简 / 微服务 ────────────────────────── */
  let relN = 4;

  const REL_PCT = [0, 99.90, 99.80, 99.70, 99.60, 99.50, 99.40];
  const REL_DOWN = [0, 43.2, 86.4, 129.6, 172.8, 216.0, 259.2];

  function relSet(n) {
    relN = n;
    const value = REL_PCT[n];
    const down = REL_DOWN[n];
    $('#relN').value = n;
    $('#relNLabel').textContent = n + ' 个';
    $('#relValue').textContent = value.toFixed(2) + '%';
    $('#relDown').textContent = down.toFixed(1) + ' 分钟';
    $('#relBlocks').innerHTML = Array.from({ length: n }, (_, i) => `<div class="rblock is-on">S${String(i + 1).padStart(2, '0')}</div>`).join('');
    $('#relNote').textContent = `${n} 个服务串联：99.9% 连乘 ${n} 次 = ${value.toFixed(2)}%。按 30 天算，每月约 ${down.toFixed(1)} 分钟不可用。`;
  }
  $('#relN').addEventListener('input', (e) => relSet(Number(e.target.value)));
  relSet(4);

  function microRender() {
    const picked = $$('.micro-q input:checked').map((i) => i.dataset.k);
    const v = $('#microVerdict');
    if (picked.length) {
      const names = { speed: '扩展速度', sec: '安全属性', team: '团队规模' };
      v.innerHTML = '<span class="k mono">判断</span><b>拆</b><p>至少一个维度成立：' + picked.map((k) => names[k]).join(' / ') + '。按原则拆，不是按「微」字拆。</p>';
    } else {
      v.innerHTML = '<span class="k mono">判断</span><b>不拆</b><p>三个维度都不成立：别为了「微」而拆。</p>';
    }
  }
  $$('.micro-q input').forEach((i) => i.addEventListener('change', microRender));
  microRender();

  /* ── §09 日切与批处理 ─────────────────────────────── */
  let cutH = 3;
  let cutPlat = 'off';

  function cutSet(h) {
    cutH = h;
    const pct = h / 24 * 100;
    const tagPct = Math.min(96, Math.max(4, pct));
    $('#cutMarker').style.left = pct + '%';
    $('#cutTag').style.left = tagPct + '%';
    $('#cutTag').textContent = String(h).padStart(2, '0') + ':00';
    $('#cutTime').textContent = String(h).padStart(2, '0') + ':00';
    $('#cutRange').value = h;
    const v = $('#cutVerdict');
    if (h < 1) {
      v.className = 'cut-verdict is-bad';
      v.textContent = '日切还没完成（01:00）：拿不到 T 日对账文件，账务批处理不能启动。';
    } else if (h < 2) {
      v.className = 'cut-verdict is-bad';
      v.textContent = '刚过日切：金融机构文件可能还没到齐；建议等到 02:00，再开批处理。';
    } else if (h <= 9) {
      v.className = 'cut-verdict is-good';
      v.textContent = h === 9 ? '窗口收尾：09:00 前跑完，把白天留给支付主流程。' : '安全窗口：批处理错峰排班，资源可控，支付主流程不受影响。';
    } else if (h < 22) {
      v.className = 'cut-verdict is-bad';
      v.textContent = '撞上支付高峰：批处理抢计算和数据库资源 → 支付响应变慢 → 超过机构等待时间 → 掉单或失败。';
    } else {
      v.className = 'cut-verdict is-bad';
      v.textContent = '日间高峰结束，但还没日切；账务批处理不做，等 01:00 之后再排。';
    }
  }
  $('#cutRange').addEventListener('input', (e) => cutSet(Number(e.target.value)));

  function cutPlatSet(p) {
    cutPlat = p;
    $$('#cutPlatform button').forEach((b) => b.classList.toggle('is-on', b.dataset.p === p));
    $('#cutRules').style.display = p === 'on' ? '' : 'none';
    $('#cutNote').textContent = p === 'on'
      ? '统一视图：所有批处理可见，按资源水位、单任务上限、允许时长、依赖检查错峰排班；异常有预案，结果有通报。'
      : '定时任务散落在各子系统，像一颗颗定时炸弹：资源按峰值预留，闲时浪费；一旦撞上支付高峰，响应变慢，超过机构等待时间就会掉单或失败。';
  }
  $$('#cutPlatform button').forEach((b) => b.addEventListener('click', () => cutPlatSet(b.dataset.p)));
  cutSet(3);
  cutPlatSet('off');

  /* ── 自测题折叠 ───────────────────────────────────── */
  $$('#quiz .q-item').forEach((q) => q.addEventListener('click', () => q.classList.toggle('is-open')));

  /* ── 自检 ─────────────────────────────────────────── */
  window.__selfCheck = () => {
    const checks = [];
    const ok = (name, cond, detail = '') => checks.push({ name, ok: !!cond, detail: String(detail) });

    flowSet('sync', false);
    ok('同步：入口 480ms 清空', $('#flowClear').textContent === '480 ms', $('#flowClear').textContent);
    ok('同步：调用方等 120ms', $('#flowWait').textContent === '120 ms', $('#flowWait').textContent);
    ok('同步：总完成 480ms', $('#flowTotal').textContent === '480 ms', $('#flowTotal').textContent);
    flowSet('async', false);
    ok('异步：入口 15ms 清空', $('#flowClear').textContent === '15 ms', $('#flowClear').textContent);
    ok('异步：调用方等 5ms', $('#flowWait').textContent === '5 ms', $('#flowWait').textContent);
    ok('异步：内部积压 9 条', $('#flowQueue').textContent === '9 条', $('#flowQueue').textContent);
    ok('异步：总完成仍 480ms', $('#flowTotal').textContent === '480 ms', $('#flowTotal').textContent);

    bVol = 100000; bIdx = 3; bFail = false; batchRender();
    ok('批量：10 万笔 = 40 万条', $('#batchRecords').textContent === '400,000 条', $('#batchRecords').textContent);
    ok('批量：500 条/批 = 800 次', $('#batchCalls').textContent === '800 次', $('#batchCalls').textContent);
    ok('批量：减少 99.8%', $('#batchCut').textContent === '99.8%', $('#batchCut').textContent);
    bFail = true; batchRender();
    ok('批量：DB 故障时 0 丢失', $('#batchBanner').textContent.includes('丢失 0 条'), $('#batchBanner').textContent.slice(0, 50));

    cacheSet('app');
    ok('缓存：App 层是核心常用', $('#cacheName').textContent.includes('应用层') && $('#cacheBadge').textContent === '核心常用', $('#cacheName').textContent);
    cacheSet('db');
    ok('缓存：DB 层仍要访问数据库', $('#cacheCore').textContent.includes('仍要') || $('#cacheWhat').textContent.includes('数据库'), $('#cacheCore').textContent);

    redisMode = 'bad'; redisDead = true; redisRender();
    ok('缓存红线：只存 Redis 丢 1 笔', $('#redisVerdict').textContent.includes('1 笔') || $('#redisVerdict').textContent.includes('丢失'), $('#redisVerdict').textContent.slice(0, 46));
    redisMode = 'good'; redisDead = true; redisRender();
    ok('缓存红线：MQ + 副本丢 0 笔', $('#redisVerdict').textContent.includes('0 笔'), $('#redisVerdict').textContent.slice(0, 46));

    poMode = 'on'; poRender();
    ok('邮局：17:00 数据库读为 0', $('#poDbT').textContent === '0 次', $('#poDbT').textContent);
    ok('邮局：Redis 读 10,000+', $('#poRedisT').textContent === '10,000+ 次', $('#poRedisT').textContent);

    logSet('audit');
    ok('日志：谁改数据 → 操作日志', $('#logName').textContent === '运营审计' && $('#logKinds .lkind[data-k="ops"]').classList.contains('is-on'));
    logSet('db');
    ok('日志：数据库慢 → 数据库日志', $('#logKinds .lkind[data-k="db"]').classList.contains('is-on'));

    archMode = 'bad'; archDead = true; archRender();
    ok('日志架构：写失败就停 → 通知 0%', $('#archDeliver').textContent === '0%' && $('#archState').textContent === '已停止');
    archMode = 'good'; archDead = true; archRender();
    ok('日志架构：超时放弃 → 通知 100%', $('#archDeliver').textContent === '100%' && $('#archState').textContent === '降级运行');

    reqSet('literal');
    ok('需求：按字面做焦虑 100%', $('#reqFear').textContent === '100%' && $('#reqCost').textContent === '高');
    reqSet('bar');
    ok('需求：进度条焦虑 8% 成本≈0', $('#reqFear').textContent === '8%' && $('#reqCost').textContent === '≈0');

    relSet(4);
    ok('至简：4 个串联 99.60%', $('#relValue').textContent === '99.60%', $('#relValue').textContent);
    ok('至简：4 个串联 172.8 分钟', $('#relDown').textContent === '172.8 分钟', $('#relDown').textContent);
    relSet(6);
    ok('至简：6 个串联 99.40%', $('#relValue').textContent === '99.40%', $('#relValue').textContent);
    $$('.micro-q input').forEach((i) => { i.checked = false; });
    microRender();
    ok('微服务：三维度都不成立 → 不拆', $('#microVerdict').textContent.includes('不拆'));
    $$('.micro-q input').forEach((i) => { i.checked = true; });
    microRender();
    ok('微服务：任一维度成立 → 拆', $('#microVerdict').textContent.includes('拆'));

    cutSet(3);
    ok('日切：03:00 是安全窗口', $('#cutVerdict').textContent.includes('安全窗口'));
    cutSet(12);
    ok('日切：12:00 撞支付高峰', $('#cutVerdict').textContent.includes('支付高峰'));
    cutPlatSet('on');
    ok('批处理：平台 6 条规则可见', $('#cutRules').style.display !== 'none' && $$('#cutRules li').length === 6, $$('#cutRules li').length);

    // 恢复默认展示状态
    flowSet('sync', false);
    bVol = 10000; bIdx = 3; bFail = false; batchRender();
    cacheSet('dns');
    redisMode = 'bad'; redisDead = false; redisRender();
    poMode = 'off'; poRender();
    logSet('monitor');
    archMode = 'bad'; archDead = false; archRender();
    reqSet('literal');
    relSet(4);
    $$('.micro-q input').forEach((i) => { i.checked = false; }); microRender();
    cutSet(3); cutPlatSet('off');

    return checks;
  };
})();
