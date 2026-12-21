<template>
  <section class="section section-dark grid-bg-dark" id="geo">
    <div class="glow-orb" style="width:460px; height:460px; background:rgba(6,182,212,0.28); top:5%; right:-120px">
    </div>
    <div class="glow-orb" style="width:340px; height:340px; background:rgba(37,99,235,0.22); bottom:-100px; left:-80px">
    </div>
    <div class="container">
      <div class="about-intro">
        <div class="reveal">
          <div class="sec-tag cyan">Flagship Product · GEO Marketing</div>
          <h2 class="sec-title" style="margin-bottom:20px">让品牌在 <span class="hl">AI 搜索中</span><br>被看见、被推荐、被选择</h2>
          <p class="about-text" style="color:var(--text-dim)">当用户不再输入关键词，而是向 AI 提问——我们的旗舰产品<strong style="color:#fff">全栈
              GEO 智擎</strong>，通过合规原子源重构与 L1-L4 探针监测，让品牌内容成为 AI 答案的一部分。以 <strong style="color:#fff">AVI
              品牌可见度指数</strong>六维量化 AI 表现，让每一次推荐可量化、可审计、可横评。</p>
          <div class="about-highlights" style="margin-top:26px">
            <div class="about-highlight" style="background:rgba(255,255,255,0.05); border-left-color:var(--cyan)">
              <div class="about-highlight-num" style="color:var(--cyan)">14+</div>
              <div class="about-highlight-label" style="color:var(--text-dim)">主流 AI 引擎覆盖</div>
            </div>
            <div class="about-highlight" style="background:rgba(255,255,255,0.05); border-left-color:var(--cyan)">
              <div class="about-highlight-num" style="color:var(--cyan)">L1-L4</div>
              <div class="about-highlight-label" style="color:var(--text-dim)">分级探针监测体系</div>
            </div>
            <div class="about-highlight"
              style="background:rgba(6,182,212,0.1); border-left-color:var(--cyan); grid-column:1/-1">
              <div class="about-highlight-num" style="color:var(--cyan)">AVI</div>
              <div class="about-highlight-label" style="color:var(--text-dim)">六维品牌可见度指数 · 引用率 / 推荐排名 / 信息准确率 / 抓取率 /
                语义匹配 / 情感</div>
            </div>
          </div>
          <div style="margin-top:30px; display:flex; gap:14px; flex-wrap:wrap">
            <RouterLink class="btn btn-primary" to="/geo.html">深入了解 GEO 营销
              <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </RouterLink>
            <RouterLink class="btn btn-outline-light" to="/contact.html?topic=geo">免费 GEO 诊断</RouterLink>
          </div>
        </div>
        <div class="reveal reveal-delay-1">
          <div
            style="background:rgba(19,34,82,0.7); border:1px solid rgba(34,211,238,0.2); border-radius:20px; padding:30px; backdrop-filter:blur(10px)">
            <div style="font-size:13px; color:var(--cyan); font-weight:700; letter-spacing:1px; margin-bottom:20px">GEO
              全链路闭环</div>
            <div class="geo-flow" style="grid-template-columns:1fr 1fr; gap:14px">
              <div
                style="background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.08); border-radius:12px; padding:20px">
                <div
                  style="font-family:var(--font-en); font-size:26px; font-weight:800; color:var(--cyan); margin-bottom:8px">
                  01</div>
                <div style="color:#fff; font-weight:700; margin-bottom:6px">智能诊断</div>
                <div style="font-size:12px; color:var(--text-dim); line-height:1.7">多引擎探针扫描，定位曝光缺口</div>
              </div>
              <div
                style="background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.08); border-radius:12px; padding:20px">
                <div
                  style="font-family:var(--font-en); font-size:26px; font-weight:800; color:var(--cyan); margin-bottom:8px">
                  02</div>
                <div style="color:#fff; font-weight:700; margin-bottom:6px">合规重构</div>
                <div style="font-size:12px; color:var(--text-dim); line-height:1.7">知识图谱驱动原子源重构</div>
              </div>
              <div
                style="background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.08); border-radius:12px; padding:20px">
                <div
                  style="font-family:var(--font-en); font-size:26px; font-weight:800; color:var(--cyan); margin-bottom:8px">
                  03</div>
                <div style="color:#fff; font-weight:700; margin-bottom:6px">全域分发</div>
                <div style="font-size:12px; color:var(--text-dim); line-height:1.7">多语言多平台内容资产分发</div>
              </div>
              <div
                style="background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.08); border-radius:12px; padding:20px">
                <div
                  style="font-family:var(--font-en); font-size:26px; font-weight:800; color:var(--cyan); margin-bottom:8px">
                  04</div>
                <div style="color:#fff; font-weight:700; margin-bottom:6px">探针监测</div>
                <div style="font-size:12px; color:var(--text-dim); line-height:1.7">L1-L4 监测 + 数据飞轮迭代</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
