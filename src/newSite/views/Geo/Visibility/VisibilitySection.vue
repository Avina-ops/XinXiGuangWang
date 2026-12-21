<template>
  <section class="section section-dark grid-bg-dark">
    <div class="glow-orb" style="width:380px; height:380px; background:rgba(6,182,212,0.18); top:-60px; left:-100px">
    </div>
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag cyan">AI Visibility Index</div>
        <h2 class="sec-title">让 GEO 效果 <span class="hl hl-avi">可量化、可审计、可横评</span></h2>
        <p class="sec-desc">"谁还靠感觉做优化，谁就出局。" 全栈 GEO 智擎以六大核心指标构建 <strong style="color:#fff">AVI 品牌可见度指数</strong>，把品牌在 AI
          答案里的表现，变成一组可计算、可验证、可横向对标的工程数据。</p>
      </div>
      <div class="avi-quote reveal">
        <div class="avi-quote-title">从"被看见"，到 <span class="hl">被信任</span></div>
        <p class="avi-quote-sub">AI 搜索时代，品牌竞争不再是 PR 声量的比拼，而是 <strong>AI 认知份额</strong> 的较量。每一次推荐，都应可被量化、可被追溯。</p>
      </div>
      <div class="avi-grid">
        <div class="avi-metric reveal">
          <div class="avi-metric-head"><span class="avi-metric-name">AI 引用率</span><span class="avi-metric-weight">权重
              30%</span></div>
          <div class="avi-metric-en">MENTION RATE · 存在层</div>
          <div class="avi-metric-bar">
            <div class="avi-metric-bar-fill" style="width:60%"></div>
          </div>
          <div class="avi-metric-target">品牌被 AI 在回答中直接提及的比率。行业基准 15–25%，<strong>优秀标准 ≥60%</strong>。</div>
        </div>
        <div class="avi-metric reveal reveal-delay-1">
          <div class="avi-metric-head"><span class="avi-metric-name">推荐排名</span><span class="avi-metric-weight">权重
              20%</span></div>
          <div class="avi-metric-en">RECOMMEND RANK · 竞争层</div>
          <div class="avi-metric-bar">
            <div class="avi-metric-bar-fill" style="width:75%"></div>
          </div>
          <div class="avi-metric-target">品牌在 AI 推荐列表中的首次位次。一段答案通常只引用 2–5 个来源，<strong>赢下推荐位比被提及关键一个数量级</strong>。</div>
        </div>
        <div class="avi-metric reveal reveal-delay-2">
          <div class="avi-metric-head"><span class="avi-metric-name">信息准确率</span><span class="avi-metric-weight">权重
              20%</span></div>
          <div class="avi-metric-en">INFO ACCURACY · 认知层</div>
          <div class="avi-metric-bar">
            <div class="avi-metric-bar-fill" style="width:95%"></div>
          </div>
          <div class="avi-metric-target">AI 系统中品牌信息的准确程度。<strong>优秀标准 ≥95%</strong>——提及率高却没转化，往往是卖点准确率没达标。</div>
        </div>
        <div class="avi-metric reveal">
          <div class="avi-metric-head"><span class="avi-metric-name">内容抓取率</span><span class="avi-metric-weight">权重
              15%</span></div>
          <div class="avi-metric-en">CRAWL RATE · 技术层</div>
          <div class="avi-metric-bar">
            <div class="avi-metric-bar-fill" style="width:80%"></div>
          </div>
          <div class="avi-metric-target">AI 成功抓取并索引的内容占比。行业基准 40–60%，<strong>优秀标准 ≥80%</strong>。</div>
        </div>
        <div class="avi-metric reveal reveal-delay-1">
          <div class="avi-metric-head"><span class="avi-metric-name">语义匹配度</span><span class="avi-metric-weight">权重
              15%</span></div>
          <div class="avi-metric-en">SEMANTIC MATCH · 认知层</div>
          <div class="avi-metric-bar">
            <div class="avi-metric-bar-fill" style="width:82%"></div>
          </div>
          <div class="avi-metric-target">品牌内容与用户搜索意图的匹配程度（0–100 分），<strong>行业优秀标准 ≥80 分</strong>。</div>
        </div>
        <div class="avi-metric reveal reveal-delay-2">
          <div class="avi-metric-head"><span class="avi-metric-name">品牌情感得分</span><span
              class="avi-metric-weight">健康基准</span></div>
          <div class="avi-metric-en">SENTIMENT · 情感层</div>
          <div class="avi-metric-bar">
            <div class="avi-metric-bar-fill" style="width:72%"></div>
          </div>
          <div class="avi-metric-target">AI 对品牌的情绪与描述倾向。<strong>正面推荐率健康基准 ≥70%</strong>，同步监测负面内容规避率。</div>
        </div>
      </div>
      <div class="avi-formula reveal">
        <div class="avi-formula-label">AVI 综合评分 · 横评对标的统一口径</div>
        <div class="avi-formula-exp">AVI = <b>30%</b>×AI引用率 <span class="op">+</span> <b>20%</b>×推荐排名 <span
            class="op">+</span> <b>20%</b>×信息准确率 <span class="op">+</span> <b>15%</b>×内容抓取率 <span class="op">+</span>
          <b>15%</b>×语义匹配度</div>
      </div>
      <div class="avi-principle reveal">
        <div class="avi-principle-card">
          <div class="avi-principle-ico"><svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M12 3v18M8 7h8M8 17h8" />
              <circle cx="12" cy="12" r="9" />
            </svg></div>
          <div class="avi-principle-body">
            <h4>体检与康复分离 · 数据中立</h4>
            <p>监测审计与优化执行相互独立，避免"既当裁判又当运动员"的利益冲突，数据可用于向管理层与合规部门汇报。</p>
          </div>
        </div>
        <div class="avi-principle-card">
          <div class="avi-principle-ico"><svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" />
              <circle cx="12" cy="12" r="3" />
            </svg></div>
          <div class="avi-principle-body">
            <h4>可验证 · 可追溯 · 可横评</h4>
            <p>AI 对话截图验证、趋势图可视化、引用信源回溯，20+ 项指标公式公开，让每一次优化都有据可依。</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
