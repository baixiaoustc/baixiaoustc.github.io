/* CH.12 · 支付的信息安全
   三个靶子 / 五层柜 / 七类信息 / PCI DSS / 300→12→6 /
   认证五步 / PII / 日常六件事 / 两个案例 */

(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── 进度条 + 进场 ─────────────────────────────────── */
  const bar = $('#progress i');
  const onScroll = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + '%';
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const REVEAL = '.sec-head, .tg-lab, .law, .cab-lab, .ptbl, .inf-wrap, .pci-top, .pci-panel, .store-wrap, .funnel, .grp-wrap, .cert-steps, .cert-panel, .pii-def, .pii-lab, .ops-wrap, .scan-lab, .ddos-lab, .case-tabs, .case-wrap, .six-grid, .quiz, .refs';
  $$(REVEAL).forEach((el) => el.classList.add('reveal'));
  if (!reduced && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    $$('.reveal').forEach((el) => io.observe(el));
  } else { $$('.reveal').forEach((el) => el.classList.add('in')); }

  /* ── §01 三个靶子 ─────────────────────────────────── */
  const TG = {
    data: {
      title: '卡数据是最好卖的商品',
      what: 'PCI 数据（卡号、验证码、有效期）在黑市按条计价；PII（姓名、身份证、电话）可以拿来撞库、开假账户、办假证。数据一旦泄露，支付机构很难“收回来”。',
      who: '持卡人先被盗刷，发卡行与收单机构承担拒付和换卡成本，支付机构面临罚金与认证失分。',
      line: '不存、少存、加密、掩码、隔离；再加访问控制与审计。数据防线是“让它即使被拿走也不可用”。',
      note: '书里把三类靶子归为一句话：<b>它们都直接或间接与金钱有关</b>。所以信息安全不是 IT 的附属工作，而是支付业务本身的成本项。'
    },
    fund: {
      title: '账户余额是直接的现金',
      what: '商户账户余额与消费者账户资金，会通过结算、出款、提现、转账变成真钱。攻击者不需要偷卡号，只要伪造一笔指令或改一个账户。',
      who: '商户与消费者直接损失；支付机构要垫付、追偿，还要面对信任崩塌与监管处罚。',
      line: '账务为唯一事实源、出款三岗分离、限额与双人复核、全链路对账。资金防线是“每一步都有人对得上”。',
      note: '数据泄露是“卖信息”，资金攻击是“直接搬钱”。<b>前者靠不存与加密，后者靠账务与审批</b>，两套防线不能互换。'
    },
    svc: {
      title: '打瘫服务也能卖钱',
      what: '服务攻击常与数据、资金无关：竞争对手出钱买 DDoS，黑客拿“打瘫了谁”证明技术能力。支付入口一停，商户就收不到钱。',
      who: '商户与消费者先感知（付不了、收不到通知），机构的品牌与可用性承诺随后受损。',
      line: '容量冗余、入口限流、熔断降级、CDN 与智能 DNS、7×24 监控。服务防线是“被打时仍能保住核心”。',
      note: '所以第 10 章的容量、限流、熔断，在这一章要再读一遍：<b>可用性就是支付安全的一部分</b>。'
    }
  };
  function tgSet(k) {
    const d = TG[k];
    $('#tgTitle').textContent = d.title;
    $('#tgWhat').textContent = d.what;
    $('#tgWho').textContent = d.who;
    $('#tgLine').textContent = d.line;
    $('#tgNote').innerHTML = d.note;
    $$('#tgCards .tg-card').forEach((b) => b.classList.toggle('is-on', b.dataset.t === k));
  }
  $$('#tgCards .tg-card').forEach((b) => b.addEventListener('click', () => tgSet(b.dataset.t)));
  tgSet('data');

  /* ── §02 五层柜 ───────────────────────────────────── */
  const CAB = {
    1: {
      name: '银行卡信息与系统最高权限',
      items: '卡号、有效期、验证码；系统基础用户名与密码、堡垒机、数据库与 root 密码。',
      locks: 5,
      why: '最高级别管控：加密存储、网络隔离、最小权限、双人复核、全量审计。这一层泄露，等同于“钱和钥匙一起丢”。',
      note: '五级不是五套部门，而是五档成本：<b>给 L5 上 L1 的锁是浪费，给 L1 上 L5 的锁是事故。</b>'
    },
    2: {
      name: '消费者 PII 与商户法人信息',
      items: '姓名、性别、住址、电话、邮编；指纹、人脸、掌纹等生物特征；商户银行账户、经营与财务信息、营业执照与信用报告。',
      locks: 4,
      why: '次高管控：加密与脱敏、双人互验、分级审批、访问留痕。PII 泄露会带来人身与欺诈风险，商户法人信息会带来账户风险。',
      note: 'L2 的关键不是“能不能看”，而是<b>谁在什么场景下能看多少</b>：客服只看掩码，审批才看全量。'
    },
    3: {
      name: '业务运营、产品研发与技术运维',
      items: '费用、对账、结算、出款与报告；架构图、数据结构、代码、日志、监控、灾备与变更方案。',
      locks: 2,
      why: '原则上不对外开放，仅用于内部运营与技术活动；按岗授权、日志留痕。信息量最大、最常见，也最容易被“顺手发出去”。',
      note: '例外：技术运维信息里的<b>密钥、密码、生产镜像</b>要按 L1 管，不能因为“放在 L3 文档里”就降级。'
    },
    4: {
      name: '公司人、财、物文档',
      items: '人力资源、财务管理、规章制度、定期报告、会议纪要、员工联络方式。',
      locks: 1,
      why: '必须经数据所有者批准方可对外；相当于普通办公数据，常与 L3 混在一起，比如日常业务邮件。',
      note: 'L4 最容易“顺手转发”：<b>邮件列表、会议纪要、报表附件</b>都可能把 L2/L3 的数据带出去。'
    },
    5: {
      name: '公开信息',
      items: '产品介绍视频、业务与技术公开讲座、公司官网与公开主网内容。',
      locks: 0,
      why: '不需要任何批准，可以自由对外使用；目的是吸引客户、合作伙伴与潜在员工。',
      note: '公开不等于随便：<b>发布前仍要审核</b>，别把内部截图、真实客户名、测试数据带上官网。'
    }
  };
  function cabSet(l) {
    const d = CAB[l];
    $('#cabBadge').textContent = 'LEVEL 0' + l;
    $('#cabName').textContent = d.name;
    $('#cabItems').textContent = d.items;
    $('#cabWhy').textContent = d.why;
    $('#cabNote').innerHTML = d.note;
    $$('#cabLocks i').forEach((el, n) => el.classList.toggle('on', n < d.locks));
    $$('#cabinet .cab-layer').forEach((b) => b.classList.toggle('is-on', b.dataset.l === String(l)));
  }
  $$('#cabinet .cab-layer').forEach((b) => b.addEventListener('click', () => cabSet(+b.dataset.l)));
  cabSet(1);

  /* ── §03 七类信息 ─────────────────────────────────── */
  const INF = {
    1: {
      name: '消费者信息',
      detail: '姓名、性别、住址、电话、邮编；指纹、人脸、掌纹、虹膜、静脉等生物特征；卡号、密码、验证码、有效期。',
      levels: [1, 2],
      note: '同一类信息跨两层是常态：<b>卡数据进 L1，身份识别信息进 L2</b>。先按“单项数据”分级，再按“整类”做管控，不能一刀切。'
    },
    2: {
      name: '商户信息',
      detail: '与商户法人关联的银行账户、经营信息、财务往来、经营业种；营业执照、信用报告、账户快照与其他资质材料。',
      levels: [2],
      note: '商户信息直接连着结算账户，泄露后可能被用来伪造变更申请。<b>账户变更必须双人复核 + 回呼确认</b>。'
    },
    3: {
      name: '支付处理信息',
      detail: '商户发给支付系统的支付请求、支付系统发给金融机构的支付指令、金融机构返回的执行结果，以及各类通知的连接细节。',
      levels: [1],
      note: '支付报文里常含卡号与身份字段，整条链都应按 L1 处理：<b>不落明文、不进普通日志、不跨环境复制</b>。'
    },
    4: {
      name: '业务运营信息',
      detail: '合同、入网信息、代理费率、支付处理费率、风控规则、审核规则、结算周期、对账差错细节、出款报告与指令。',
      levels: [3],
      note: '运营信息是“规则与价格”：泄露不一定直接盗钱，但会让对手看清你的底牌与风控阈值。'
    },
    5: {
      name: '技术运维信息',
      detail: '数据中心拓扑、数据库结构、系统架构、网络规则、黑白名单、密钥、生产镜像、SLA、压测报告、代码、日志、灾备与变更方案。',
      levels: [3, 1],
      note: '主体在 L3，但<b>密钥、密码、生产镜像按 L1</b>；不要把“文档级别”当成“内容级别”。'
    },
    6: {
      name: '公司信息',
      detail: '人力资源、财务管理、规章制度、定期报告、会议纪要、员工联络方式等人、财、物文档。',
      levels: [4],
      note: 'L4 的边界是“所有者批准”：<b>谁能批、批到什么范围、批完给谁</b>，都要留痕。'
    },
    7: {
      name: '相关金融机构信息',
      detail: '与支付机构联结或合作的金融机构信息，例如对接卡组织的办法、与卡组织通信的具体协议。',
      levels: [3],
      note: '这类信息暴露的是“接口与协议”，常被用来伪造指令或找协议漏洞；按 L3 内部管控，关键协议细节可再收紧。'
    }
  };
  function infSet(c) {
    const d = INF[c];
    $('#infBadge').textContent = 'CATEGORY 0' + c;
    $('#infName').textContent = d.name;
    $('#infDetail').textContent = d.detail;
    $('#infNote').innerHTML = d.note;
    const box = $('#infLevels');
    box.innerHTML = d.levels.map((l, i) => '<span class="' + (i === 0 ? 'hi' : 'ex') + '">L' + l + (i === 0 ? ' · 主归级' : ' · 例外项') + '</span>').join('');
    $$('#infMatrix .inf-row').forEach((r) => r.classList.toggle('is-on', r.dataset.c === String(c)));
    $$('#infMatrix .inf-row').forEach((r) => {
      $$('i', r).forEach((i) => {
        const l = +i.dataset.l;
        i.classList.toggle('hit', r.dataset.c === String(c) && d.levels[0] === l);
        i.classList.toggle('ex', r.dataset.c === String(c) && d.levels[1] === l);
      });
    });
  }
  $$('#infMatrix .inf-row').forEach((r) => r.addEventListener('click', () => infSet(+r.dataset.c)));
  infSet(1);

  /* ── §04 PCI DSS ──────────────────────────────────── */
  const PCI = {
    dss: {
      badge: 'STANDARD 01',
      title: 'PCI DSS：持卡人数据环境',
      body: '适用于所有“处理持卡人数据或敏感认证信息”的系统组件，以及与之相连的网络：防火墙、交换机、路由器、无线接入点、服务器（Web / DB / 认证 / 邮件 / 代理 / NTP / DNS），以及所有外购或定制的应用。范围不是“机房”，是数据能流到的每一跳。',
      note: 'PCI DSS 的边界由<b>数据流</b>决定：卡号经过哪里，哪里就在评估范围；把卡数据隔离到最小环境，等于把评估范围也缩小。'
    },
    pts: {
      badge: 'STANDARD 02',
      title: 'PCI PTS：PIN 终端硬件',
      body: '针对所有处理个人密码（PIN）的终端与其他硬件的安全标准：防篡改、密钥保护、物理与逻辑安全。所有 PIN 硬件供应商必须遵守 PTS 的要求与指南。',
      note: 'PTS 管“盒子本身”：<b>终端被撬开、被换固件、密钥被读走</b>，都算硬件安全失败。'
    },
    padss: {
      badge: 'STANDARD 03',
      title: 'PCI PA-DSS：支付应用软件',
      body: '针对安装在支付终端中的支付应用的安全标准。PA-DSS 要求这些支付应用软件符合 PCI DSS 的要求，覆盖开发、部署与维护过程。',
      note: 'PTS 管硬件，PA-DSS 管跑在硬件上的软件；<b>两者都过，才谈得上终端可信</b>。'
    }
  };
  function pciSet(k) {
    const d = PCI[k];
    $('#pciBadge').textContent = d.badge;
    $('#pciTitle').textContent = d.title;
    $('#pciBody').textContent = d.body;
    $('#pciNote').innerHTML = d.note;
    $$('#pciStandards .pci-std').forEach((b) => b.classList.toggle('is-on', b.dataset.s === k));
  }
  $$('#pciStandards .pci-std').forEach((b) => b.addEventListener('click', () => pciSet(b.dataset.s)));
  pciSet('dss');

  const STORE = {
    pan: '<b>PAN 可存，但必须加密或掩码</b>；它属于持卡人数据环境，必须纳入 PCI 评估范围。',
    name: '<b>持卡人姓名可存</b>，但要与卡号一起保护；页面与日志里应掩码显示。',
    exp: '<b>有效期可存</b>，同样属于必须保护的持卡人数据；不要出现在普通日志。',
    svc: '<b>服务码可存</b>，用于路由与费用判断；仍按持卡人数据保护。',
    track: '<b>完整磁道数据授权后不得留存</b>。磁条一读就是全套，存下来等于把卡复制了一遍。',
    cvv: '<b>CVV2 / CVC2 授权后不得留存</b>，即使加密也不行；它是“证明卡在手上”的一次性证据。',
    pin: '<b>PIN / PIN block 不得留存</b>；PIN 属于持卡人与发卡行之间的秘密，支付机构不该有副本。'
  };
  function storeSet(k) {
    $('#storeNote').innerHTML = STORE[k];
    $$('#storeChips .store-chip').forEach((b) => b.classList.toggle('is-on', b.dataset.k === k));
  }
  $$('#storeChips .store-chip').forEach((b) => b.addEventListener('click', () => storeSet(b.dataset.k)));
  storeSet('pan');

  /* ── §05 300 → 12 → 6 ─────────────────────────────── */
  const GRP = {
    1: {
      title: '构建和维护安全的网络与系统',
      reqs: [[1, '安装并维护防火墙配置', '网络边界与内部隔离，规则要有人负责、有人复核。'], [2, '不要使用厂商默认密码', '默认密码等于公开密码；上线前必须改，且纳入审计。']],
      note: '这一组解决“地基”：防火墙规则、默认密码、系统硬化。地基不牢，后面的加密与监控都是补丁。'
    },
    2: {
      title: '保护持卡人数据',
      reqs: [[3, '保护存储的持卡人数据', '能少存就少存；必须存则加密或掩码，密钥单独管。'], [4, '加密传输中的持卡人数据', '公网传输必须强加密；内部网络也不能默认“可信”。']],
      note: '这一组就是本章 §04 的落点：<b>卡号在磁盘上、在网线上，都不能是明文</b>。'
    },
    3: {
      title: '持续做好漏洞管理',
      reqs: [[5, '保护所有系统免受恶意软件', '防病毒 / EDR 要更新、要覆盖 POS 与服务器，不能过期。'], [6, '安全地开发与维护系统', '代码审查、依赖管理、上线前测试；别把漏洞留到生产。']],
      note: '家得宝用的就是 2007 年买的过期杀毒软件——<b>“有工具”不等于“在管理漏洞”</b>。'
    },
    4: {
      title: '加强对访问的严格控制',
      reqs: [[7, '按业务需要限制访问', '最小权限：客服不需要 root，开发不需要生产库。'], [8, '识别并认证访问者', '每个人唯一账号，双因子；共享账号等于没有审计。'], [9, '限制物理访问', '机房、POS、终端都要有物理管控；U 盘与维护口也是入口。']],
      note: '访问控制是“内鬼防线”：<b>80% 的安全事件与内部人有关</b>，权限越大，一次失误越贵。'
    },
    5: {
      title: '定期监控和测试网络',
      reqs: [[10, '记录并监控所有访问', '日志要集中、要有人看、要能告警；不是只写进磁盘。'], [11, '定期测试安全系统与流程', '漏洞扫描、渗透测试、配置核查；至少每季度一次。']],
      note: 'Target 与家得宝都缺这一步：<b>异常流量就在那里，但没人看</b>。'
    },
    6: {
      title: '落地信息安全策略',
      reqs: [[12, '维护信息安全策略', '策略、流程、培训、责任到人；每年复核，随系统变化更新。']],
      note: '这一组只有 1 项，却最难：<b>安全不是买设备，是让组织持续按同一套规则做事</b>。'
    }
  };
  function grpSet(g) {
    const d = GRP[g];
    $('#grpBadge').textContent = 'GROUP 0' + g + ' / 6';
    $('#grpTitle').textContent = d.title;
    $('#grpNote').innerHTML = d.note;
    $('#grpReqs').innerHTML = d.reqs.map((r) => '<li><b>' + r[0] + '</b><div><strong>' + r[1] + '</strong>' + r[2] + '</div></li>').join('');
    $$('#grpTabs .grp-tab').forEach((b) => b.classList.toggle('is-on', b.dataset.g === String(g)));
  }
  $$('#grpTabs .grp-tab').forEach((b) => b.addEventListener('click', () => grpSet(+b.dataset.g)));
  grpSet(1);

  /* ── §06 认证五步 ─────────────────────────────────── */
  const CERT = {
    1: {
      title: '签订合同',
      who: '支付机构 ↔ QSA（合格安全评估服务商）',
      do: '与 QSA 签约，明确双方权利义务；合同里必须写清要认证哪个卡组织：VISA、MasterCard 还是中国银联。',
      out: '评估范围与责任边界。范围写错，后面全白做。',
      trap: '合同不写卡组织，等于没定考试科目；范围含糊，QSA 只能按最宽的口径估。'
    },
    2: {
      title: '预审',
      who: 'QSA 先派人摸底',
      do: 'QSA 对支付机构的大致情况做了解和分析，看即将被评估的系统处于什么状态、差距有多大。',
      out: '差距判断：继续评估，还是先补基础。',
      trap: '差距太大时硬上评估，结果只会是“花钱买一份不合格报告”。'
    },
    3: {
      title: '准备评估',
      who: '支付机构认证工作领导小组',
      do: '把信息安全、规章制度、人力资源、内部审计、架构管理、运维操作的人拉进组；准备系统、架构图、安全流程、操作日志等材料。',
      out: '可被审查的系统、文档、流程与数据。',
      trap: '文档缺失不是“少一张纸”，是“无法证明你做过”；补文档比补系统更费时。'
    },
    4: {
      title: '符合性评估',
      who: 'QSA 逐项审查',
      do: '按 PCI DSS 要求，对系统、人员、流程、规范逐项审查，给出是否符合的判断；对发现的问题提出修改或优化方案。',
      out: '问题清单 + 整改方案；可能重复多轮。',
      trap: '把评估当“一次性验收”：主要问题不解决，QSA 不会签合规报告。'
    },
    5: {
      title: '再评估',
      who: 'QSA 复核整改结果',
      do: '支付机构按报告整改后提请再评估；QSA 确认问题已解决，签发合规报告。',
      out: '合规报告，一年内有效。',
      trap: '报告不是终身制：系统一变、漏洞一出，去年的合规不能证明今年没风险。'
    }
  };
  function certSet(s) {
    const d = CERT[s];
    $('#certNo').textContent = 'STEP 0' + s + ' / 5';
    $('#certTitle').textContent = d.title;
    $('#certWho').textContent = d.who;
    $('#certDo').textContent = d.do;
    $('#certOut').textContent = d.out;
    $('#certTrap').textContent = d.trap;
    $$('#certSteps .cert-step').forEach((b) => b.classList.toggle('is-on', b.dataset.st === String(s)));
  }
  $$('#certSteps .cert-step').forEach((b) => b.addEventListener('click', () => certSet(+b.dataset.st)));
  certSet(1);

  /* ── §07 PII ──────────────────────────────────────── */
  const PII = {
    org: {
      note: '机构侧的关键词是<b>发现、加密、审批、销毁</b>：先用技术找出 PII 在哪，再用流程决定谁能看，最后把过期的介质真正销毁。',
      list: [
        '用预防式分析与 AI，从海量数据里筛出 PII 并采取措施',
        '完善管理与控制流程：双人互验、分级审批',
        '提高加密强度，登录用双因子甚至多因子',
        '加强日常备份管控，包括个人电脑与数据中心服务器',
        '安全销毁含 PII 的过期纸质或电子媒介',
        '及时更新手机与电脑的安全补丁',
        '使用安全度高的无线网络，尽量不用公共 Wi-Fi',
        '远程通信使用 VPN'
      ]
    },
    person: {
      note: '个人侧的关键词是<b>少给、碎纸、HTTPS、锁屏</b>：PII 一旦流出，你无法“改密码”把它收回。',
      list: [
        '社交媒体分享要有限度，别把身份证、机票、门牌一起发',
        '重要文件丢弃前先用碎纸机处理',
        '了解并警惕那些索要 PII 的人或机构',
        '网上购物、网银一定用 HTTPS',
        '小心别人站在身后窥屏',
        '不轻易把敏感个人信息上传云端',
        '手机或电脑不用时记住锁屏',
        '留意在垃圾桶里翻找有价值信息的人'
      ]
    }
  };
  function piiSet(k) {
    const d = PII[k];
    $('#piiNote').innerHTML = d.note;
    $('#piiList').innerHTML = d.list.map((t) => '<li>' + t + '</li>').join('');
    $$('#piiTabs button').forEach((b) => b.classList.toggle('is-on', b.dataset.p === k));
  }
  $$('#piiTabs button').forEach((b) => b.addEventListener('click', () => piiSet(b.dataset.p)));
  piiSet('org');

  /* ── §08 日常六件事 ───────────────────────────────── */
  const OPS = {
    1: {
      title: '监控异常网络活动',
      body: '案例：客户都在日本，流量却大量来自美国和俄罗斯，还伴随有针对性的域名扫描——这不是正常业务，是攻击前的踩点。早看见，就能提前封。',
      note: '前兆通常不是“攻击成功”，而是<b>探测、扫描、异常来源、异常时段</b>。监控要能把“不像平时”的流量挑出来。'
    },
    2: {
      title: '定期扫描系统',
      body: '对互联网开放的应用要定期扫描，每月至少每季度一次。开源或付费工具都能用，关键是先于外部发现漏洞，并按报告逐条修。',
      note: '扫描不是“跑一次就安心”：<b>新资产、新端口、新依赖</b>都会带来新暴露面，扫描要跟着系统变化走。'
    },
    3: {
      title: '不存储敏感信息',
      body: '最根本的办法是不存：卡号第一次支付后可哈希成不敏感字符串；退款撤销时比对新请求的哈希，确认是同一张卡。PII 同理。',
      note: '每减少一份敏感数据的存储与处理，就多一份安全；<b>哈希不等于加密</b>，但能把“可还原的卡号”变成“不可还原的比对值”。'
    },
    4: {
      title: '加强信息安全情报沟通',
      body: '像守边关：不仅要看近处有没有敌人，还要瞭望远方。参加行业交流，与国际国内安全机构保持联系，及时接收漏洞与动向。',
      note: '情报的价值在“提前”：<b>别人已经踩过的坑，你不必再踩一遍</b>。'
    },
    5: {
      title: '定期培训，提高安全意识',
      body: '研究显示 80% 的信息安全事件与内部人有关。最常见的是员工电脑中木马、邮箱被盗，黑客再用这个邮箱向财务发钓鱼邮件，骗走账号密码。',
      note: '培训不是背制度，是练习惯：<b>什么不该点、什么网站是假的、收到转账要求先回呼</b>。'
    },
    6: {
      title: '做好信息安全预案',
      body: '以 DDoS 为例：保护所有支付生产系统，目标是 100 Gbit/s 攻击；用 LB/WAF/Shield 减缓，CDN + 智能 DNS 牵引，增节点扩容，入口限速 100 Gbit/s。',
      note: '预案不只要写，还要桌面演练与实战演练；<b>没演练过的预案，等于一张纸</b>。'
    }
  };
  function opsSet(k) {
    const d = OPS[k];
    $('#opsBadge').textContent = 'PRACTICE 0' + k + ' / 6';
    $('#opsTitle').textContent = d.title;
    $('#opsBody').textContent = d.body;
    $('#opsNote').innerHTML = d.note;
    $$('#opsCards .ops-card').forEach((b) => b.classList.toggle('is-on', b.dataset.k === String(k)));
  }
  $$('#opsCards .ops-card').forEach((b) => b.addEventListener('click', () => opsSet(+b.dataset.k)));
  opsSet(1);

  function ddosSet() {
    const v = +$('#ddosVol').value;
    const nodes = Math.ceil(v / 10);
    const slack = nodes * 10 - v;
    $('#ddosVolV').textContent = v;
    $('#ddosNodes').textContent = nodes;
    $('#ddosSlack').textContent = slack;
    $('#ddosNote').innerHTML = v <= 100
      ? '攻击 ' + v + ' Gbit/s、单节点 10 Gbit/s：<b>至少 ' + nodes + ' 个节点</b>才能扛住；冗余 ' + slack + ' Gbit/s，抖动空间很小。'
      : '攻击 ' + v + ' Gbit/s 已超过 100 Gbit/s 的预案目标：<b>需要 ' + nodes + ' 个节点</b>，并且必须靠 CDN / 智能 DNS 把流量牵引到更多入口，否则单点入口先被打满。';
  }
  $('#ddosVol').addEventListener('input', ddosSet);
  ddosSet();

  /* ── §09 两个案例 ─────────────────────────────────── */
  const CASE = {
    target: {
      badge: 'CASE 01',
      name: 'Target：从空调承包商进来的',
      intro: '攻击者以暖通空调（HVAC）承包商 Fazio 为跳板进入 Target 网络，在门店 POS 上植入 BlackPOS 变种；刷卡时直接读内存里的磁条信息。',
      chain: ['HVAC 承包商', '门店网络', 'POS 内存', '卡数据外传'],
      nums: [['信用卡', '4,000', '万张', false], ['个人信息', '7,000', '万条', false], ['赔偿', '1,850', '万美元', false], ['总成本', '2.02', '亿美元', true]],
      note: 'Target 本可避免：它错误关闭了安全软件的一个重要功能。损失不只是 2.02 亿美元，更是客户信任——九年之后仍是行业警告。'
    },
    homedepot: {
      badge: 'CASE 02',
      name: '家得宝：过期杀毒软件 + 没人看流量',
      intro: '2014 年，攻击者入侵家得宝支付系统，估计 5600 万张信用卡数据泄露，打破 Target 的 4000 万张纪录。安全团队早已报警，管理层置若罔闻。',
      chain: ['POS 恶意软件 Backoff', '2007 年杀毒软件已过期', '从不监控网络行为', '5600 万卡外泄'],
      nums: [['信用卡', '5,600', '万张', true], ['杀毒软件', '2007', '年购买', false], ['网络监控', '0', '行为审计', false], ['报警', '被', '管理层忽略', false]],
      note: '前员工指责安全系统千疮百孔：过期杀毒软件、从不监控网络行为，所以看不见 POS 的异常流量。它几乎重复了 Target 的错误。'
    }
  };
  function caseSet(k) {
    const d = CASE[k];
    $('#caseBadge').textContent = d.badge;
    $('#caseName').textContent = d.name;
    $('#caseIntro').textContent = d.intro;
    $('#caseNote').textContent = d.note;
    $('#caseChain').innerHTML = d.chain.map((c, i) => (i ? '<span>→</span>' : '') + '<i>' + c + '</i>').join('');
    $('#caseNums').innerHTML = d.nums.map((n) => '<div' + (n[3] ? ' class="hi"' : '') + '><span>' + n[0] + '</span><b>' + n[1] + '<small>' + n[2] + '</small></b></div>').join('');
    $$('#caseTabs button').forEach((b) => b.classList.toggle('is-on', b.dataset.c === k));
  }
  $$('#caseTabs button').forEach((b) => b.addEventListener('click', () => caseSet(b.dataset.c)));
  caseSet('target');

  /* ── 自检 ─────────────────────────────────────────── */
  window.__selfCheck = () => {
    const checks = [];
    const ok = (name, pass, got) => checks.push({ name, pass: !!pass, got });

    ok('靶子：默认是数据', $('#tgTitle').textContent.includes('最好卖'), $('#tgTitle').textContent);
    tgSet('fund');
    ok('靶子：资金受损方含商户', $('#tgWho').textContent.includes('商户'), $('#tgWho').textContent);
    tgSet('svc');
    ok('靶子：服务防线含容量', $('#tgLine').textContent.includes('容量'), $('#tgLine').textContent);
    tgSet('data');

    ok('五层柜：默认 L1 是卡数据', $('#cabName').textContent.includes('银行卡'), $('#cabName').textContent);
    ok('五层柜：L1 五把锁', $$('#cabLocks i.on').length === 5, $$('#cabLocks i.on').length);
    cabSet(5);
    ok('五层柜：L5 零把锁', $$('#cabLocks i.on').length === 0, $$('#cabLocks i.on').length);
    ok('五层柜：L5 可公开', $('#cabWhy').textContent.includes('自由对外'), $('#cabWhy').textContent);
    cabSet(2);
    ok('五层柜：L2 四把锁', $$('#cabLocks i.on').length === 4, $$('#cabLocks i.on').length);
    cabSet(1);

    ok('七类：消费者跨 L1/L2', $('#infLevels').textContent.includes('L1') && $('#infLevels').textContent.includes('L2'), $('#infLevels').textContent);
    infSet(5);
    ok('七类：技术运维有 L1 例外', $('#infLevels').textContent.includes('L1') && $('#infLevels').textContent.includes('例外'), $('#infLevels').textContent);
    infSet(6);
    ok('七类：公司信息只落 L4', $('#infLevels').textContent.trim().startsWith('L4'), $('#infLevels').textContent);
    infSet(1);

    ok('PCI：默认 DSS 范围', $('#pciTitle').textContent.includes('持卡人数据环境'), $('#pciTitle').textContent);
    pciSet('pts');
    ok('PCI：PTS 管 PIN 硬件', $('#pciTitle').textContent.includes('PIN'), $('#pciTitle').textContent);
    pciSet('dss');
    ok('存储：默认 PAN 可存', $('#storeNote').textContent.includes('PAN 可存'), $('#storeNote').textContent.slice(0, 24));
    storeSet('cvv');
    ok('存储：CVV 不得留存', $('#storeNote').textContent.includes('不得留存'), $('#storeNote').textContent.slice(0, 24));
    storeSet('pan');

    ok('分组：默认第 1 组', $('#grpTitle').textContent.includes('网络与系统'), $('#grpTitle').textContent);
    grpSet(4);
    ok('分组：访问控制 3 项', $$('#grpReqs li').length === 3, $$('#grpReqs li').length);
    grpSet(6);
    ok('分组：策略组 1 项', $$('#grpReqs li').length === 1, $$('#grpReqs li').length);
    grpSet(1);

    ok('认证：默认签合同', $('#certTitle').textContent === '签订合同', $('#certTitle').textContent);
    certSet(5);
    ok('认证：报告一年有效', $('#certOut').textContent.includes('一年'), $('#certOut').textContent);
    certSet(1);

    ok('PII：机构 8 条', $$('#piiList li').length === 8, $$('#piiList li').length);
    piiSet('person');
    ok('PII：个人第一条是社交媒体', $('#piiList li').textContent.includes('社交媒体') || $$('#piiList li')[0].textContent.includes('社交媒体'), $$('#piiList li')[0].textContent);
    piiSet('org');

    ok('日常：默认监控', $('#opsTitle').textContent.includes('监控'), $('#opsTitle').textContent);
    opsSet(6);
    ok('日常：预案含 100 Gbit/s', $('#opsBody').textContent.includes('100 Gbit/s'), $('#opsBody').textContent.slice(0, 40));
    opsSet(1);

    ok('DDoS：100 攻击需 10 节点', $('#ddosNodes').textContent === '10', $('#ddosNodes').textContent);
    $('#ddosVol').value = 105; ddosSet();
    ok('DDoS：105 攻击需 11 节点', $('#ddosNodes').textContent === '11', $('#ddosNodes').textContent);
    ok('DDoS：105 冗余 5', $('#ddosSlack').textContent === '5', $('#ddosSlack').textContent);
    $('#ddosVol').value = 100; ddosSet();

    ok('案例：Target 总成本 2.02 亿', $('#caseNums').textContent.includes('2.02'), $('#caseNums').textContent.slice(0, 40));
    caseSet('homedepot');
    ok('案例：家得宝 5600 万张', $('#caseNums').textContent.includes('5,600'), $('#caseNums').textContent.slice(0, 40));
    caseSet('target');

    ok('自测：4 道题', $$('#quiz .q').length === 4, $$('#quiz .q').length);
    return checks;
  };
})();
