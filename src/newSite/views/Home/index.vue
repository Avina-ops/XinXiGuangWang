<template>
  <!-- 首屏 -->
  <section class="hero">
    <div class="hero-bg"></div>
    <div class="hero-grid"></div>
    <div class="glow-orb hero-orb-1"></div>
    <div class="glow-orb hero-orb-2"></div>
    <div class="hero-visual">
      <svg fill="none" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
        <circle cx="200" cy="200" r="170" stroke="rgba(96,165,250,0.2)" stroke-dasharray="4 6" stroke-width="1" />
        <g class="orbit-ring">
          <circle cx="200" cy="200" r="140" stroke="rgba(34,211,238,0.35)" stroke-dasharray="120 40 30 40"
            stroke-width="1.5" />
          <circle cx="200" cy="60" fill="#22D3EE" r="5" />
          <circle cx="200" cy="60" opacity="0.5" r="11" stroke="#22D3EE" stroke-width="1" />
        </g>
        <g class="orbit-ring-rev">
          <circle cx="200" cy="200" r="105" stroke="rgba(96,165,250,0.5)" stroke-dasharray="80 30 60 30"
            stroke-width="1.5" />
          <circle cx="305" cy="200" fill="#60A5FA" r="5" />
        </g>
        <path d="M200 95 L292 150 L292 250 L200 305 L108 250 L108 150 Z" stroke="rgba(96,165,250,0.35)"
          stroke-width="1" />
        <path d="M200 95 L200 305 M108 150 L292 250 M292 150 L108 250" stroke="rgba(96,165,250,0.15)"
          stroke-width="1" />
        <circle cx="200" cy="200" fill="url(#hg)" r="44" />
        <circle cx="200" cy="200" fill="#0C1735" r="30" stroke="#22D3EE" stroke-width="1.5" />
        <text fill="#22D3EE" font-family="Arial" font-size="13" font-weight="700" text-anchor="middle" x="200"
          y="205">AI</text>
        <g class="node-pulse">
          <circle cx="292" cy="150" fill="#22D3EE" r="4" />
        </g>
        <g class="node-pulse">
          <circle cx="108" cy="250" fill="#60A5FA" r="4" />
        </g>
        <circle cx="292" cy="250" fill="#8B5CF6" r="4" />
        <circle cx="108" cy="150" fill="#22D3EE" r="4" />
        <circle cx="200" cy="305" fill="#60A5FA" r="4" />
        <defs>
          <linearGradient id="hg" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stop-color="#2563EB" />
            <stop offset="1" stop-color="#22D3EE" />
          </linearGradient>
        </defs>
      </svg>
    </div>
    <div class="container">
      <div class="hero-content">
        <div class="hero-badge"><span class="dot"></span> AI-Driven Marketing Technology Company · 2026</div>
        <div class="hero-eyebrow">A Marketing Technology Company Powered by AI</div>
        <h1 class="hero-title">
          <span class="en">Agentic MarTech</span>
          <span class="cn">AI 驱动的<br>营销科技公司</span>
        </h1>
        <p class="hero-sub">新熙科技以 AI 与智能体工程为核心，打造<strong>面向全球与本土的数智化全域增长平台</strong>——1 个 Agentic OS 底座 + 3
          大核心业务云 + 12 款标准产品 + 3 大战略行业套件，为企业智慧经营与全域增长全面赋能。</p>
        <div class="hero-btns">
          <RouterLink class="btn btn-primary btn-lg" to="/contact.html#book">预约产品演示
            <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </RouterLink>
          <a class="btn btn-outline-light btn-lg" href="#products">探索产品矩阵</a>
        </div>
      </div>
    </div>
    <div class="hero-stats">
      <div class="hero-stats-inner">
        <div class="hero-stat">
          <div class="hero-stat-num"><span>100</span>%</div>
          <div class="hero-stat-label">38 项原生 + 7 项二阶痛点全覆盖</div>
        </div>
        <div class="hero-stat">
          <div class="hero-stat-num"><span>12</span> + <span>3</span></div>
          <div class="hero-stat-label">标准产品矩阵 + 战略行业套件</div>
        </div>
        <div class="hero-stat">
          <div class="hero-stat-num"><span>71</span> 项</div>
          <div class="hero-stat-label">标准化原子能力与人机边界</div>
        </div>
        <div class="hero-stat">
          <div class="hero-stat-num"><span>18</span> 个月</div>
          <div class="hero-stat-label">5 人精锐四阶段务实落地路线</div>
        </div>
      </div>
    </div>
  </section>

  <!-- 我们是谁 -->
  <section class="section section-white positioning-section">
    <div class="container">
      <div class="positioning-statement reveal">
        <div class="sec-tag">Who We Are</div>
        <h2 class="positioning-title">致力于成为一家在 <span class="hl">AI 时代</span>，<br>为企业智慧经营与全域增长<br>全面赋能的<span
            class="hl">营销科技公司</span></h2>
        <p class="positioning-en">A marketing technology company dedicated to empowering enterprises' intelligent
          management and omnichannel growth in the age of AI.</p>
      </div>
      <div class="positioning-grid">
        <RouterLink class="positioning-item reveal" to="/products.html">
          <div class="positioning-icon"><svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
              <path d="M3 3v18h18M7 15l4-5 3 3 5-7" />
            </svg></div>
          <h3>全域增长</h3>
          <p>覆盖获客、转化、私域到复购的全链路增长能力，让每一分投入可衡量。</p>
          <span class="positioning-more">了解详情 →</span>
        </RouterLink>
        <RouterLink class="positioning-item reveal reveal-delay-1" to="/products.html">
          <div class="positioning-icon"><svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
              <path d="M12 2a5 5 0 0 0-5 5v2a5 5 0 0 0 10 0V7a5 5 0 0 0-5-5zM19 14a5 5 0 0 1-5 5M5 14a5 5 0 0 0 5 5" />
            </svg></div>
          <h3>内容智能</h3>
          <p>知识溯源驱动的文案、视觉、视频可信内容工场，实现规模化合规生产。</p>
          <span class="positioning-more">了解详情 →</span>
        </RouterLink>
        <RouterLink class="positioning-item reveal reveal-delay-2" to="/solutions.html">
          <div class="positioning-icon"><svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" />
              <path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z" />
            </svg></div>
          <h3>全球出海</h3>
          <p>多语种建站、海外 GEO 与展会 GTM，护航中国品牌抢占全球市场。</p>
          <span class="positioning-more">了解详情 →</span>
        </RouterLink>
        <RouterLink class="positioning-item reveal reveal-delay-3" to="/technology.html">
          <div class="positioning-icon"><svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
              <rect height="18" rx="2" width="18" x="3" y="3" />
              <path d="M9 9h6v6H9zM9 1v2M15 1v2M9 21v2M15 21v2" />
            </svg></div>
          <h3>智能体底座</h3>
          <p>Agentic OS 与六大工程机制，构建生产级智能体基础设施。</p>
          <span class="positioning-more">了解详情 →</span>
        </RouterLink>
      </div>
    </div>
  </section>

  <!-- 行业痛点 -->
  <section class="section section-white" id="pain">
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag">Industry Challenges</div>
        <h2 class="sec-title">企业全域增长的<span class="hl">四大核心痛点</span></h2>
        <p class="sec-desc">系统拆解 38 项原生痛点 + 7 项二阶深水区痛点，四大象限逐一对应标准产品与代际升级机制，让每一个增长瓶颈都有解。</p>
      </div>
      <div class="pain-grid">
        <div class="pain-card reveal reveal-delay-1">
          <div class="pain-num">01 / REACH</div>
          <h3 class="pain-title">全域渠道触达与品牌声量困境</h3>
          <p class="pain-desc">社媒矩阵运营分散、短视频产能不足、GEO 生成式搜索优化缺位，品牌在全球与本土渠道难以形成统一声量与高效触达。</p>
        </div>
        <div class="pain-card reveal reveal-delay-2">
          <div class="pain-num">02 / CONVERT</div>
          <h3 class="pain-title">线索转化断层与销售效能瓶颈</h3>
          <p class="pain-desc">线索分散难归集、公海流转混乱、销售跟进无抓手，从触达到成交的链路断裂，人效与转化率长期停滞。</p>
        </div>
        <div class="pain-card reveal reveal-delay-3">
          <div class="pain-num">03 / CONTENT</div>
          <h3 class="pain-title">内容产能与合规风控双重压力</h3>
          <p class="pain-desc">AI 文案不贴合业务、风格漂移、反复调教 Prompt 繁琐；视觉素材缺口大、数字人侵权风险高，内容生产难以规模化且合规。</p>
        </div>
        <div class="pain-card reveal reveal-delay-1">
          <div class="pain-num">04 / DATA</div>
          <h3 class="pain-title">数据孤岛、归因失效与决策滞后</h3>
          <p class="pain-desc">投入前没底、看不清钱花在哪、运营每天干了啥说不清，4 万预算 0 询盘难归因，经营决策缺乏实时数据支撑。</p>
        </div>
        <div class="pain-card reveal reveal-delay-2">
          <div class="pain-num">05 / GLOBAL</div>
          <h3 class="pain-title">出海本地化与多语言运营障碍</h3>
          <p class="pain-desc">多语种建站与内容创译能力缺失，海外主流流量平台与 GEO 规则不熟悉，出海全链路增长难以闭环。</p>
        </div>
        <div class="pain-card reveal reveal-delay-3">
          <div class="pain-num">06 / SECURITY</div>
          <h3 class="pain-title">数据安全、权限治理与信任危机</h3>
          <p class="pain-desc">政企与强监管行业面临数据不出域、人责可追溯的红线要求，缺乏可信传播与品牌声誉治理体系。</p>
        </div>
      </div>
    </div>
  </section>

  <!-- 产品矩阵 -->
  <section class="section section-light" id="products">
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag">Product Matrix</div>
        <h2 class="sec-title">三大业务云 · <span class="hl">12 款标准产品</span></h2>
        <p class="sec-desc">乐高式产品矩阵，覆盖从全域获客、可信内容生产到数智经营的全链路，产品边界清晰、销售易打包、客户按需起步。</p>
      </div>
      <div class="cloud-tabs reveal">
        <button v-for="cloud in clouds" :key="cloud.id" class="cloud-tab" :class="{ active: selected.id === cloud.id }"
          :aria-pressed="selected.id === cloud.id" @click="selected = cloud">
          {{ cloud.label }} <span class="cnt">{{ cloud.products.length }} 款</span>
        </button>
      </div>
      <ProductGrid :products="selected.products" compact />
      <div class="reveal home-more">
        <RouterLink class="btn btn-outline" to="/products.html">查看全部产品详情
          <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </RouterLink>
      </div>
    </div>
  </section>

  <!-- 旗舰产品 GEO -->
  <section class="section section-dark grid-bg-dark" id="geo">
    <div class="glow-orb" style="width:460px; height:460px; background:rgba(6,182,212,0.28); top:5%; right:-120px">
    </div>
    <div class="glow-orb" style="width:340px; height:340px; background:rgba(37,99,235,0.22); bottom:-100px; left:-80px">
    </div>
    <div class="container">
      <div class="about-intro">
        <div class="reveal">
          <div class="sec-tag cyan">Flagship Product · GEO Marketing</div>
          <h2 class="sec-title home-geo-title">让品牌在 <span class="hl">AI 搜索中</span><br>被看见、被推荐、被选择</h2>
          <p class="about-text home-geo-text">当用户不再输入关键词，而是向 AI 提问——我们的旗舰产品<strong>全栈 GEO
              智擎</strong>，通过合规原子源重构与 L1-L4 探针监测，让品牌内容成为 AI 答案的一部分。以 <strong>AVI
              品牌可见度指数</strong>六维量化 AI 表现，让每一次推荐可量化、可审计、可横评。</p>
          <div class="about-highlights home-geo-highlights">
            <div class="about-highlight home-geo-item">
              <div class="about-highlight-num">14+</div>
              <div class="about-highlight-label">主流 AI 引擎覆盖</div>
            </div>
            <div class="about-highlight home-geo-item">
              <div class="about-highlight-num">L1-L4</div>
              <div class="about-highlight-label">分级探针监测体系</div>
            </div>
            <div class="about-highlight home-geo-item is-wide">
              <div class="about-highlight-num">AVI</div>
              <div class="about-highlight-label">六维品牌可见度指数 · 引用率 / 推荐排名 / 信息准确率 / 抓取率 / 语义匹配 / 情感</div>
            </div>
          </div>
          <div class="home-geo-btns">
            <RouterLink class="btn btn-primary" to="/geo.html">深入了解 GEO 营销
              <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </RouterLink>
            <RouterLink class="btn btn-outline-light" to="/contact.html?topic=geo">免费 GEO 诊断</RouterLink>
          </div>
        </div>
        <div class="reveal reveal-delay-1">
          <div class="home-geo-panel">
            <div class="home-geo-panel-title">GEO 全链路闭环</div>
            <div class="home-geo-steps">
              <div v-for="step in geoSteps" :key="step.num" class="home-geo-step">
                <div class="home-geo-step-num">{{ step.num }}</div>
                <div class="home-geo-step-name">{{ step.name }}</div>
                <div class="home-geo-step-desc">{{ step.desc }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 三大战略行业增强套件 -->
  <section class="section section-white">
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag">Strategic Suites</div>
        <h2 class="sec-title">三大战略行业<span class="hl">增强套件</span></h2>
        <p class="sec-desc">针对高价值垂直场景深度定制，将平台能力转化为行业专属的确定性增长引擎。</p>
      </div>
      <IndustrySuites chinese-labels />
    </div>
  </section>

  <!-- 四档商业化分层方案 -->
  <section class="section section-light" id="sku">
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag">Commercial SKU</div>
        <h2 class="sec-title">四档商业化<span class="hl">分层方案</span></h2>
        <p class="sec-desc">从极简入门到私有化大单，四档 SKU 组合矩阵覆盖不同规模客户需求，透明计费、按需起步、弹性扩展。</p>
      </div>
      <div class="sku-grid">
        <div class="sku-card sku-1 reveal">
          <div class="sku-head">
            <div class="sku-id">SKU-1</div>
            <div class="sku-name">启航普惠版</div>
            <div class="sku-sub">小微 / 运营商礼包</div>
          </div>
          <div class="sku-body">
            <div class="sku-row">
              <div class="sku-row-label">目标客群</div>
              <div class="sku-row-text">个体工商户、小微制造 / 商贸、一人公司（OPC）</div>
            </div>
            <div class="sku-row">
              <div class="sku-row-label">包含产品与套件</div>
              <div class="sku-row-text">智站通（基础）+ 智名片 + 智文 / 智图基础工场 + 智播矩阵 / 矩阵通（轻享）+ 轻量 GEO 体验</div>
            </div>
            <div class="sku-price">
              <div class="sku-price-label">定价与收费模式</div>
              <div class="sku-price-text">深度捆绑运营商宽带 / AI 云电脑 / 基础 Token 套餐，极低门槛规模化走量</div>
            </div>
          </div>
        </div>
        <div class="sku-card sku-2 reveal reveal-delay-1">
          <div class="sku-head">
            <div class="sku-id">SKU-2</div>
            <div class="sku-name">全域增长标准版</div>
            <div class="sku-sub">国内成长型主力 SaaS</div>
          </div>
          <div class="sku-body">
            <div class="sku-row">
              <div class="sku-row-label">目标客群</div>
              <div class="sku-row-text">实体制造、商务服务、医疗健康、教育培训、本地生活、新零售</div>
            </div>
            <div class="sku-row">
              <div class="sku-row-label">包含产品与套件</div>
              <div class="sku-row-text">全部 12 款通用标准产品全量开放（全域获客云 + 可信内容工场 + 数智经营云）+ 行业预置 SKILL.md 套件</div>
            </div>
            <div class="sku-price">
              <div class="sku-price-label">定价与收费模式</div>
              <div class="sku-price-text">年度 SaaS 订阅 + 透明 FinOps 算力 / 场景任务包（告别黑箱计费）</div>
            </div>
          </div>
        </div>
        <div class="sku-card sku-3 reveal reveal-delay-2">
          <div class="sku-head">
            <div class="sku-id">SKU-3</div>
            <div class="sku-name">全球出海专业版</div>
            <div class="sku-sub">外贸 / 制造增强包</div>
          </div>
          <div class="sku-body">
            <div class="sku-row">
              <div class="sku-row-label">目标客群</div>
              <div class="sku-row-text">出口工厂、广交会与海外参展商、跨境电商 B2B 品牌</div>
            </div>
            <div class="sku-row">
              <div class="sku-row-label">包含产品与套件</div>
              <div class="sku-row-text">智站通（60+ 语种与 B2A 门户）+ 全栈 GEO 智擎 + 鹰眼拓客 + 智文 / 智视创译 + 增长闭环云 + 套件 B（广交会 GTM）</div>
            </div>
            <div class="sku-price">
              <div class="sku-price-label">定价与收费模式</div>
              <div class="sku-price-text">平台费 + 独立站 / GEO 基建付费 + 常态化托管营（Retainer），高预付、高 NRR</div>
            </div>
          </div>
        </div>
        <div class="sku-card sku-4 reveal reveal-delay-3">
          <div class="sku-head">
            <div class="sku-id">SKU-4</div>
            <div class="sku-name">政企可信旗舰版</div>
            <div class="sku-sub">DICT / 私有化大单</div>
          </div>
          <div class="sku-body">
            <div class="sku-row">
              <div class="sku-row-label">目标客群</div>
              <div class="sku-row-text">央国企集团、政府宣传 / 融媒、金融医疗等强监管龙头、运营商各省分</div>
            </div>
            <div class="sku-row">
              <div class="sku-row-label">包含产品与套件</div>
              <div class="sku-row-text">专属 VPC / 全链路可信私有化底座 + 可信内容工场 + 国内外声誉 / 舆情（套件 C）+ 零信任网关 + 套件 A（FinOps 网关）+ 定制
                Skills</div>
            </div>
            <div class="sku-price">
              <div class="sku-price-label">定价与收费模式</div>
              <div class="sku-price-text">DICT 集成建设费 + 私有化年度运维订阅费 + 伴随式专项治理运营费</div>
            </div>
          </div>
        </div>
      </div>
      <div class="reveal home-more">
        <RouterLink class="btn btn-primary" to="/contact.html">获取专属方案报价
          <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </RouterLink>
      </div>
    </div>
  </section>

  <!-- 技术架构（公共组件：首页与技术架构页共用） -->
  <ArchitectureBlock tag="Technical Architecture" title="六层分布式架构 · " hl="生产级智能体工程"
    desc="异构云与原生共治理，以六层分布式参考架构 + 多纵治理体系，支撑 71 项标准化原子能力稳定运行。" mech-title="六大核心" mech-hl="工程机制" more />

  <!-- 18 个月落地路线 -->
  <section id="roadmap" class="section section-white roadmap-section">
    <div class="container">
      <div class="sec-head center roadmap-head">
        <div class="roadmap-tag">Delivery Roadmap</div>
        <h2 class="roadmap-title">18 个月 · <span class="hl">四阶段务实落地</span></h2>
        <p class="roadmap-desc">立足"存量业务运营 + 精准扩编 5 人"，制定 Buy / Assemble / Build 三分区边界，V1 → V2 双版本交付，四条防烂尾红线保障落地。</p>
      </div>
      <div class="roadmap">
        <span class="rm-line" aria-hidden="true"></span>
        <article v-for="(p, i) in phases" :key="p.phase" class="rm-item" :class="i % 2 === 0 ? 'is-right' : 'is-left'">
          <div class="rm-card">
            <div class="rm-phase">{{ p.phase }}</div>
            <h3 class="rm-title">{{ p.title }}</h3>
            <p class="rm-desc">{{ p.desc }}</p>
          </div>
          <span class="rm-dot" aria-hidden="true"></span>
        </article>
      </div>
    </div>
  </section>

  <!-- 新闻动态与行业洞察 -->
  <section class="section section-light" id="news">
    <div class="container">
      <div class="sec-head reveal">
        <div>
          <div class="sec-tag">News &amp; Insights</div>
          <h2 class="sec-title">新闻动态与行业洞察</h2>
        </div>
        <RouterLink class="link-arrow" to="/news.html">查看全部动态
          <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </RouterLink>
      </div>
      <div id="news-list" class="news-list">
        <RouterLink class="news-card reveal" to="/news.html#post1">
          <div class="news-cover"><span>AGENTIC MARTECH</span></div>
          <div class="news-body">
            <div class="news-date">2026.11.25</div>
            <h3 class="news-title">新熙科技发布《面向全球与本土的数智化全域增长平台完整解决方案》</h3>
            <p class="news-excerpt">以 1 个 Agentic OS 底座 + 3 大核心业务云 + 12 款标准产品，构建生产级智能体工程体系。</p>
          </div>
        </RouterLink>
        <RouterLink class="news-card reveal reveal-delay-1" to="/news.html#post2">
          <div class="news-cover news-cover-b"><span>GLOBAL GROWTH</span></div>
          <div class="news-body">
            <div class="news-date">2026.10.18</div>
            <h3 class="news-title">全栈 GEO 智擎升级：覆盖海内外 14+ 主流 AI 引擎</h3>
            <p class="news-excerpt">助力中国品牌在 AI 搜索时代被看见，实现从内容资产到全球曝光的全链路优化。</p>
          </div>
        </RouterLink>
        <RouterLink class="news-card reveal reveal-delay-2" to="/news.html#post3">
          <div class="news-cover news-cover-c"><span>INDUSTRY SUITE</span></div>
          <div class="news-body">
            <div class="news-date">2026.09.12</div>
            <h3 class="news-title">三大战略行业套件发布，深耕出海、运营商与政企场景</h3>
            <p class="news-excerpt">将平台能力转化为行业专属的确定性增长引擎，让垂直场景落地更快、更深。</p>
          </div>
        </RouterLink>
      </div>
    </div>
  </section>

  <!-- 底部 CTA -->
  <PageContact title="让增长，在全球与本土同时发生" desc="立即预约产品演示，获取专属您的数智化全域增长解决方案。我们的专家团队将在 24 小时内与您联系。" />
</template>

<script setup>
import IndustrySuites from "../../layout/IndustrySuites.vue";
import ProductGrid from "../../layout/ProductGrid.vue";
import { ref } from "vue";
import { RouterLink } from "vue-router";
import PageContact from "../../layout/PageContact.vue";
import ArchitectureBlock from "../../layout/ArchitectureBlock.vue";
import { clouds } from "../../data/products";

const selected = ref(clouds[0]);

const geoSteps = [
  { num: "01", name: "智能诊断", desc: "多引擎探针扫描，定位曝光缺口" },
  { num: "02", name: "合规重构", desc: "知识图谱驱动原子源重构" },
  { num: "03", name: "全域分发", desc: "多语言多平台内容资产分发" },
  { num: "04", name: "探针监测", desc: "L1-L4 监测 + 数据飞轮迭代" },
];

const phases = [
  {
    phase: "PHASE 01 · 0-3 个月",
    title: "筑基与验证",
    desc: "完成 Buy / Assemble / Build 边界划定，搭建 Agentic OS 最小可用底座，选取 1-2 个高价值场景快速验证，跑通首个闭环。",
  },
  {
    phase: "PHASE 02 · 3-8 个月",
    title: "V1 版本交付与场景铺开",
    desc: "交付 V1 版本，开放全域获客云与可信内容工场核心能力，完成 3 大业务云主链路打通，形成可复制的行业打法。",
  },
  {
    phase: "PHASE 03 · 8-14 个月",
    title: "V2 版本与行业套件深化",
    desc: "交付 V2 版本，上线 3 大战略行业增强套件，完善 71 项原子能力与人机边界，构建数据飞轮与评测体系。",
  },
  {
    phase: "PHASE 04 · 14-18 个月",
    title: "规模化与生态共建",
    desc: "完成规模化复制与伙伴生态建设，沉淀行业最佳实践，形成自我演进的智能体运营体系，实现确定性增长。",
  },
];
</script>

<style scoped>
.home-more {
  margin-top: 48px;
  text-align: center;
}

#sku .home-more {
  margin-top: 44px;
}

#technology+.section .home-more {
  margin-top: 50px;
}

.home-geo-title {
  margin-bottom: 20px;
}

.home-geo-text {
  color: var(--text-dim);
}

.home-geo-text strong {
  color: #fff;
}

.home-geo-highlights {
  margin-top: 26px;
}

.home-geo-item {
  background: rgba(255, 255, 255, 0.05);
  border-left-color: var(--cyan);
}

.home-geo-item .about-highlight-num {
  color: var(--cyan);
}

.home-geo-item .about-highlight-label {
  color: var(--text-dim);
}

.home-geo-item.is-wide {
  grid-column: 1 / -1;
  background: rgba(6, 182, 212, 0.1);
}

.home-geo-btns {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
  margin-top: 30px;
}

.home-geo-panel {
  padding: 30px;
  border: 1px solid rgba(34, 211, 238, 0.2);
  border-radius: 20px;
  background: rgba(19, 34, 82, 0.7);
  backdrop-filter: blur(10px);
}

.home-geo-panel-title {
  margin-bottom: 20px;
  color: var(--cyan);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 1px;
}

.home-geo-steps {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.home-geo-step {
  padding: 20px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.04);
}

.home-geo-step-num {
  margin-bottom: 8px;
  color: var(--cyan);
  font-family: var(--font-en);
  font-size: 26px;
  font-weight: 800;
}

.home-geo-step-name {
  margin-bottom: 6px;
  color: #fff;
  font-weight: 700;
}

.home-geo-step-desc {
  color: var(--text-dim);
  font-size: 12px;
  line-height: 1.7;
}

@media (max-width: 560px) {
  .home-geo-steps {
    grid-template-columns: 1fr;
  }
}
</style>
