/* CH.10 · 支付的技术运维
   飞行中换引擎 · 载体 / 云商 / 容器 / 基础 / 多活 /
   灰度 / 监控 / 灾备 / 自动化 */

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

  const REVEAL = '.sec-head, .era-lab, .vendor-lab, .box-lab, .base-lab, .aa-lab, .db-lab, .canary-lab, .mon-lab, .dr-lab, .auto-lab, .three-law, .quiz, .aside';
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

  /* ── §01 四个时代 ─────────────────────────────────── */
  const ERA = {
    main: { unit: '一台主机', scale: '买更大的机器', speed: '以月计', cost: '贵、慢', note: '主机时代：一个系统住在一台大机器里，稳定但昂贵；扩容靠买更大的机器，交付以月计。' },
    idc: { unit: '一柜 / 一批服务器', scale: '加机柜、加带宽', speed: '以周 / 月计', cost: '自建机房、利用率低', note: 'IDC 时代：自己建机房，电力、空调、网络全包；服务器按峰值买，闲时大量浪费，交付以周或月计。' },
    vm: { unit: '一台虚拟机', scale: '一台物理机切 10 台 VM', speed: '以天计', cost: '每台 VM 都带操作系统', note: '虚拟化时代：一台物理机切成多台 VM，资源利用率上来了，但每台 VM 仍带一套操作系统，20GB 起步。' },
    cloud: { unit: '一个容器 / 一个实例', scale: '按需申请、分钟级扩容', speed: '以分钟计', cost: '供应商锁定、账单风险', note: '云服务时代：按需取用，分钟级交付；容器把应用和依赖打包，资源更细。但云商会涨价，迁移出口要提前留。' }
  };
  let era = 'main';
  function eraSet(k) {
    const d = ERA[k]; era = k;
    $('#eraUnit').textContent = d.unit;
    $('#eraScale').textContent = d.scale;
    $('#eraSpeed').textContent = d.speed;
    $('#eraCost').textContent = d.cost;
    $('#eraNote').textContent = d.note;
    $$('#eraTabs button').forEach((b) => b.classList.toggle('is-on', b.dataset.e === k));
    $$('#eraTrack .era-node').forEach((b) => b.classList.toggle('is-on', b.dataset.e === k));
  }
  $$('#eraTabs button').forEach((b) => b.addEventListener('click', () => eraSet(b.dataset.e)));
  $$('#eraTrack .era-node').forEach((b) => b.addEventListener('click', () => eraSet(b.dataset.e)));
  eraSet('main');

  /* ── §02 云商 ─────────────────────────────────────── */
  const VENDOR = {
    single: {
      name: 'A 云', bill: '¥ 数百万 / 月', term: '第二年续费',
      b: '—', bterm: '尚未接入', link: '全部系统',
      bar: 90, risk: '高',
      note: '单供应商：第一年免费迁移、费用减免；第二年每月数百万元。想走，迁移成本高，议价空间小。'
    },
    dual: {
      name: 'A 云', bill: '¥ 议价后', term: '50% 服务 / 流量',
      b: 'B 云', bterm: '50% 服务 / 流量', link: '双活 / 主备',
      bar: 45, risk: '低',
      note: '双供应商：日常 50/50 或主备；一家涨价，迁出 50% 就有议价权。平时多养一条腿，急时才有路走。'
    }
  };
  let vendor = 'single';
  function vendorSet(k) {
    const d = VENDOR[k]; vendor = k;
    $('#vendorName').textContent = d.name;
    $('#vendorBill').textContent = d.bill;
    $('#vendorTerm').textContent = d.term;
    $('#vendorB').textContent = d.b;
    $('#vendorBTerm').textContent = d.bterm;
    $('#vendorLink').textContent = d.link;
    $('#vendorBar').style.width = d.bar + '%';
    $('#vendorRisk').textContent = d.risk;
    $('#vendorNote').textContent = d.note;
    $('#vendorBoard .vendor-cloud.second').classList.toggle('is-off', k === 'single');
    $$('#vendorTabs button').forEach((b) => b.classList.toggle('is-on', b.dataset.v === k));
  }
  $$('#vendorTabs button').forEach((b) => b.addEventListener('click', () => vendorSet(b.dataset.v)));
  vendorSet('single');

  /* ── §03 容器 ─────────────────────────────────────── */
  const BOX = {
    vm: {
      size: '约 20 GB', count: '约 10 台', boot: '分钟级',
      b1: 100, b1t: '100%', b2: 10, b2t: '10 个',
      note: 'VMware：每台 VM 都带一套操作系统，20GB 起步；一台物理机通常跑 10 台，运维还管得过来。'
    },
    docker: {
      size: '约 200 MB', count: '约 1000 个', boot: '秒级',
      b1: 5, b1t: '5%', b2: 100, b2t: '1000 个',
      note: 'Docker：同一个应用 VM 约 20GB，容器约 200MB，差 100 倍；一台物理机可跑 1000 个容器，但必须靠 K8s 编排，否则运维会被小盒子淹没。'
    }
  };
  let box = 'vm';
  function boxSet(k) {
    const d = BOX[k]; box = k;
    $('#boxSize').textContent = d.size;
    $('#boxCount').textContent = d.count;
    $('#boxBoot').textContent = d.boot;
    $('#boxBar1').style.width = d.b1 + '%';
    $('#boxBar1T').textContent = d.b1t;
    $('#boxBar2').style.width = d.b2 + '%';
    $('#boxBar2T').textContent = d.b2t;
    $('#boxNote').textContent = d.note;
    $$('#boxTabs button').forEach((b) => b.classList.toggle('is-on', b.dataset.b === k));
  }
  $$('#boxTabs button').forEach((b) => b.addEventListener('click', () => boxSet(b.dataset.b)));
  boxSet('vm');

  /* ── §04 基础服务 ─────────────────────────────────── */
  const BASE = {
    dns: {
      k: 'BASE 01 / DNS', name: '域名解析',
      what: '把域名翻译成 IP。所有支付请求的第一步，几乎都要先过它。',
      fail: '域名解析不了，网站和支付入口一起消失。',
      backup: '多线路、多供应商、变更窗口、保留旧解析、应急切流。',
      note: '书里的案例：DNS 集群做例行路由器升级，同步机制被自动升级，整个集群中断，从夜里持续到第二天 10:00，大量支付不可用。'
    },
    ntp: {
      k: 'BASE 02 / NTP', name: '标准时间',
      what: '让所有服务器和时间源保持高度一致；交易时间戳、日志排序、对账都靠它。',
      fail: '时间漂移，交易顺序和对账口径错乱，日志先后也说不清。',
      backup: '多时间源、分层同步（Stratum 0–16）、漂移监控、异常切换。',
      note: '书里的例子：中国（GMT+8）与巴西（GMT−3）差 11 小时；NTP 分层同步，原子钟 160 亿年误差不超过 1 秒。'
    },
    backup: {
      k: 'BASE 03 / BACKUP', name: '数据备份',
      what: '定期把数据库和应用镜像复制到磁带或虚拟带库；备份完要能恢复，才算备份。',
      fail: '删库、磁盘故障、勒索软件之后，没有可用数据可恢复。',
      backup: '全量 + 增量、离线存管、定期恢复演练、重大升级前全量备份。',
      note: '书里的提醒：备份不是把磁带封存就完了；技术运维要经常做恢复操作，确认存下去的数据真的能变成生产数据。'
    }
  };
  let base = 'dns';
  function baseSet(k) {
    const d = BASE[k]; base = k;
    $('#baseK').textContent = d.k;
    $('#baseName').textContent = d.name;
    $('#baseWhat').textContent = d.what;
    $('#baseFail').textContent = d.fail;
    $('#baseBackup').textContent = d.backup;
    $('#baseNote').textContent = d.note;
    $$('#baseChain .base-node').forEach((b) => b.classList.toggle('is-on', b.dataset.s === k));
  }
  $$('#baseChain .base-node').forEach((b) => b.addEventListener('click', () => baseSet(b.dataset.s)));
  baseSet('dns');

  /* ── §05 双活 / 多活 ─────────────────────────────── */
  const AA = {
    single: {
      a: '读写', af: '100% 流量', b: '—', bf: '0% 流量', off: true,
      lat: '无跨中心', write: '100%', read: '0%', sw: '不可',
      note: '单活：一个中心读写，另一个中心不存在；出了事只能原地修。'
    },
    dual: {
      a: '读写', af: '写 + 部分读', b: '只读', bf: '大部分读', off: false,
      lat: '2–5ms', write: '10%', read: '90%', sw: '可',
      note: '同城双活：A 读写、B 只读，网络延时 2–5ms；支付写入约 10%，读取约 90%，一个写库 + 一个读库足够。AB 可切换来做高风险维护。'
    },
    multi: {
      a: '读写', af: '1/N 流量', b: '多中心', bf: '1/N 流量', off: false,
      lat: '同城 2–5ms / 异地 10ms', write: '10%', read: '90%', sw: 'N−1 接管',
      note: '多活：N 个中心同时服务；一个中心故障，工作由 N−1 个幸存中心接管。资源不是简单乘 N，后面算总账。'
    }
  };
  let aa = 'single';
  function aaSet(k) {
    const d = AA[k]; aa = k;
    $('#aaA').innerHTML = `<b>A 中心</b><span>${d.a}</span><em>${d.af}</em>`;
    $('#aaB').innerHTML = `<b>B 中心</b><span>${d.b}</span><em>${d.bf}</em>`;
    $('#aaB').classList.toggle('is-off', d.off);
    $('#aaLatency').textContent = d.lat;
    $('#aaWrite').textContent = d.write;
    $('#aaRead').textContent = d.read;
    $('#aaSwitch').textContent = d.sw;
    $('#aaNote').textContent = d.note;
    $('.aa-res').style.display = k === 'multi' ? '' : 'none';
    $$('#aaTabs button').forEach((b) => b.classList.toggle('is-on', b.dataset.a === k));
  }
  $$('#aaTabs button').forEach((b) => b.addEventListener('click', () => aaSet(b.dataset.a)));

  const RES = { 2: 200, 3: 150, 4: 136, 5: 125, 6: 120 };
  function aaResSet(n) {
    $('#aaN').value = n;
    $('#aaNLabel').textContent = n + ' 个中心';
    $('#aaResource').textContent = RES[n] + ' 个资源';
    $('#aaFormula').textContent = '100 + 100/(' + n + '−1) = ' + RES[n];
  }
  $('#aaN').addEventListener('input', (e) => aaResSet(Number(e.target.value)));
  aaSet('single');
  aaResSet(2);

  /* 数据库梯级 */
  let db = 'main';
  function dbSet(k) {
    db = k;
    const delay = k === 'delay';
    $('#dbDelayNode').classList.toggle('dim', !delay);
    $('#dbArrow2').style.opacity = delay ? '1' : '.15';
    $('#dbDelay').textContent = delay ? '8 小时' : '0 小时';
    $('#dbRisk').textContent = delay ? '延时库保留 8h 前数据' : '同步到备库';
    $('#dbSource').textContent = delay ? '延时库' : '备库';
    $('#dbNote').textContent = delay
      ? '主 + 备 + 延：延时库比备库晚 8 小时。误删、恶意删库会先同步到备库，但延时库还留着 8 小时前的数据，可以从它恢复。'
      : '主 + 备：任何变更都会同步到备库。一次误删、一次恶意删库，备库也会跟着没。';
    $$('#dbTabs button').forEach((b) => b.classList.toggle('is-on', b.dataset.d === k));
  }
  $$('#dbTabs button').forEach((b) => b.addEventListener('click', () => dbSet(b.dataset.d)));
  dbSet('main');

  /* ── §06 灰度 ─────────────────────────────────────── */
  const CANARY = [
    { p: 1, wait: '24 小时', note: '1% 进灰度池，观察 24 小时；没有大问题，再放到 5%。' },
    { p: 5, wait: '4 小时', note: '5% 进灰度池，观察 4 小时；重点看错误率、延迟、日志和用户反馈。' },
    { p: 25, wait: '4 小时', note: '25% 进灰度池，观察 4 小时；影响面扩大，但仍有回滚空间。' },
    { p: 50, wait: '4 小时', note: '50% 进灰度池，观察 4 小时；这是最后的刹车点，再往前就是全量。' },
    { p: 100, wait: '无', note: '100% 全量：没有灰度保护，出错就是全量出错。' }
  ];
  function canarySet(i) {
    const d = CANARY[i];
    const pool = 100000;
    $('#canaryPct').textContent = d.p + '%';
    $('#canaryWait').textContent = d.wait === '无' ? '全量发布' : '观察 ' + d.wait;
    $('#canaryBar').style.width = d.p + '%';
    $('#canaryPool').textContent = Math.round(pool * d.p / 100).toLocaleString('en-US') + ' / ' + pool.toLocaleString('en-US') + ' 笔/分钟';
    $('#canaryNote').textContent = d.note;
    $('#canaryStorm').classList.toggle('is-on', i === 4);
    $('#canaryRange').value = i;
    $$('#canarySteps span').forEach((s, j) => s.classList.toggle('is-on', j === i));
  }
  $('#canaryRange').addEventListener('input', (e) => canarySet(Number(e.target.value)));
  canarySet(0);

  /* ── §07 监控 ─────────────────────────────────────── */
  let monMode = 'manual';
  function monSet(v) {
    const bad = Math.abs(v) > 5;
    $('#monValue').textContent = (v > 0 ? '+' : '') + v + '%';
    $('#monState').textContent = bad ? '越带 · 告警' : '正常';
    $('#monState').classList.toggle('is-bad', bad);
    $('#monMarker').style.top = (50 - v * 2.3) + '%';
    $('#monMarker').style.left = '62%';
    $('#monMarker').classList.toggle('is-bad', bad);
    $('#monRange').value = v;
    const delay = monMode === 'manual'
      ? (bad ? '客服电话 · 数分钟到数十分钟' : '人盯屏 · 被动')
      : (bad ? '秒级拉起电话会议' : '秒级巡检');
    $('#monDelay').textContent = delay;
    $('#monNote').textContent = monMode === 'manual'
      ? '人工盯屏：真正由监控人员先发现的情况很少，通常是客户打客服电话才知道。'
      : '自动告警：越过 ±5% 预警带，直接拉起电话会议，值班人员再判断。';
  }
  $('#monRange').addEventListener('input', (e) => monSet(Number(e.target.value)));
  $$('#monTabs button').forEach((b) => b.addEventListener('click', () => {
    monMode = b.dataset.m;
    $$('#monTabs button').forEach((x) => x.classList.toggle('is-on', x === b));
    monSet(Number($('#monRange').value));
  }));
  monSet(0);

  /* ── §08 灾备 ─────────────────────────────────────── */
  function drSet() {
    const rto = Number($('#drRto').value);
    const rpo = Number($('#drRpo').value);
    $('#drRtoVal').textContent = rto + ' 分钟';
    $('#drRpoVal').textContent = rpo + ' 分钟';
    const ok = rto <= 30 && rpo <= 5;
    const v = $('#drVerdict');
    v.className = 'dr-verdict' + (ok ? '' : ' is-bad');
    v.textContent = ok
      ? '达标：RTO ≤ 30 分钟，RPO ≤ 5 分钟。'
      : `超目标：当前 RTO ${rto} 分钟、RPO ${rpo} 分钟；业务要么接受更长中断/更多丢数，要么加投入。`;
    $('#drFill').style.left = '50%';
    $('#drFill').style.width = (rto / 60 * 100) + '%';
  }
  $('#drRto').addEventListener('input', drSet);
  $('#drRpo').addEventListener('input', drSet);
  drSet();

  /* ── §09 自动化 ───────────────────────────────────── */
  let autoMode = 'global';
  function autoRender() {
    const guard = autoMode === 'guard';
    const cells = Array.from({ length: 100 }, (_, i) => {
      if (guard) {
        if (i < 5) return '<div class="auto-cell bad"></div>';
        if (i < 15) return '<div class="auto-cell skip"></div>';
        return '<div class="auto-cell ok"></div>';
      }
      return '<div class="auto-cell bad"></div>';
    }).join('');
    $('#autoFleet').innerHTML = cells;
    $('#autoBlast').textContent = guard ? '25 台' : '500 台';
    $('#autoTime').textContent = guard ? '分钟级' : '数小时';
    $('#autoRollback').textContent = guard ? '一键回滚' : '没有';
    $('#autoNote').textContent = guard
      ? '灰度 + 审批 + 回滚：先放 5%（25 台）观察，确认没问题再分批放大；出错一键回滚，爆炸半径可控。'
      : '全局脚本：一条命令推全量，错了就是全量错。JDK 更新还顺手改了 JVM 参数，测试没覆盖到，夜里直接打挂。';
    $$('#autoTabs button').forEach((b) => b.classList.toggle('is-on', b.dataset.a === autoMode));
  }
  $$('#autoTabs button').forEach((b) => b.addEventListener('click', () => { autoMode = b.dataset.a; autoRender(); }));
  autoRender();

  /* ── 自测题折叠 ───────────────────────────────────── */
  $$('#quiz .q-item').forEach((q) => {
    q.setAttribute('role', 'button');
    q.setAttribute('tabindex', '0');
    const sync = () => q.setAttribute('aria-expanded', q.classList.contains('is-open') ? 'true' : 'false');
    q.addEventListener('click', () => { q.classList.toggle('is-open'); sync(); });
    q.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); q.classList.toggle('is-open'); sync(); }
    });
    sync();
  });

  /* ── 自检 ─────────────────────────────────────────── */
  window.__selfCheck = () => {
    const checks = [];
    const ok = (name, cond, detail = '') => checks.push({ name, ok: !!cond, detail: String(detail) });

    eraSet('cloud');
    ok('载体：云时代交付以分钟计', $('#eraSpeed').textContent === '以分钟计', $('#eraSpeed').textContent);
    ok('载体：云时代单位是容器/实例', $('#eraUnit').textContent.includes('容器'), $('#eraUnit').textContent);

    vendorSet('dual');
    ok('云商：双供应商风险低', $('#vendorRisk').textContent === '低', $('#vendorRisk').textContent);
    ok('云商：双供应商有 B 云', $('#vendorB').textContent === 'B 云', $('#vendorB').textContent);

    boxSet('docker');
    ok('容器：约 200MB', $('#boxSize').textContent.includes('200 MB'), $('#boxSize').textContent);
    ok('容器：约 1000 个', $('#boxCount').textContent.includes('1000'), $('#boxCount').textContent);
    ok('容器：需要 K8s', $('#boxNote').textContent.includes('K8s'), $('#boxNote').textContent.slice(0, 30));

    baseSet('dns');
    ok('基础：DNS 故障可到次日 10:00', $('#baseNote').textContent.includes('10:00'), $('#baseNote').textContent.slice(0, 30));
    baseSet('ntp');
    ok('基础：跨时区差 11 小时', $('#baseNote').textContent.includes('11 小时'), $('#baseNote').textContent.slice(0, 30));
    baseSet('backup');
    ok('基础：备份要能恢复', $('#baseNote').textContent.includes('恢复'), $('#baseNote').textContent.slice(0, 30));

    aaSet('dual');
    ok('双活：写 10% / 读 90%', $('#aaWrite').textContent === '10%' && $('#aaRead').textContent === '90%');
    ok('双活：延时 2–5ms', $('#aaLatency').textContent === '2–5ms', $('#aaLatency').textContent);
    aaSet('multi');
    aaResSet(4);
    ok('多活：4 个中心 136 资源', $('#aaResource').textContent === '136 个资源', $('#aaResource').textContent);

    dbSet('delay');
    ok('数据库：延时 8 小时', $('#dbDelay').textContent === '8 小时', $('#dbDelay').textContent);
    ok('数据库：可从延时库恢复', $('#dbSource').textContent === '延时库', $('#dbSource').textContent);

    canarySet(0);
    ok('灰度：1% 池 1,000 笔/分', $('#canaryPool').textContent.includes('1,000'), $('#canaryPool').textContent);
    canarySet(4);
    ok('灰度：100% 显示风暴警告', $('#canaryStorm').classList.contains('is-on'));

    monMode = 'auto';
    $$('#monTabs button').forEach((b) => b.classList.toggle('is-on', b.dataset.m === 'auto'));
    monSet(-10);
    ok('监控：-10% 越带告警', $('#monState').textContent.includes('告警'), $('#monState').textContent);
    ok('监控：自动告警秒级', $('#monDelay').textContent.includes('秒级'), $('#monDelay').textContent);

    $('#drRto').value = 30; $('#drRpo').value = 5; drSet();
    ok('灾备：30/5 达标', $('#drVerdict').textContent.includes('达标'), $('#drVerdict').textContent);
    $('#drRto').value = 60; $('#drRpo').value = 30; drSet();
    ok('灾备：60/30 超目标', $('#drVerdict').textContent.includes('超目标'), $('#drVerdict').textContent);

    autoMode = 'global'; autoRender();
    ok('自动化：全局爆炸半径 500 台', $('#autoBlast').textContent === '500 台', $('#autoBlast').textContent);
    autoMode = 'guard'; autoRender();
    ok('自动化：灰度爆炸半径 25 台', $('#autoBlast').textContent === '25 台', $('#autoBlast').textContent);

    // 恢复默认展示
    eraSet('main');
    vendorSet('single');
    boxSet('vm');
    baseSet('dns');
    aaSet('single');
    dbSet('main');
    canarySet(0);
    monMode = 'manual';
    $$('#monTabs button').forEach((b) => b.classList.toggle('is-on', b.dataset.m === 'manual'));
    monSet(0);
    $('#drRto').value = 30; $('#drRpo').value = 5; drSet();
    autoMode = 'global'; autoRender();

    return checks;
  };
})();
