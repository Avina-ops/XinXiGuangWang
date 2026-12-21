<template>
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
          <div class="news-cover" style="background:linear-gradient(135deg,#0E7490,#2563EB,#8B5CF6)"><span>GLOBAL
              GROWTH</span></div>
          <div class="news-body">
            <div class="news-date">2026.10.18</div>
            <h3 class="news-title">全栈 GEO 智擎升级：覆盖海内外 14+ 主流 AI 引擎</h3>
            <p class="news-excerpt">助力中国品牌在 AI 搜索时代被看见，实现从内容资产到全球曝光的全链路优化。</p>
          </div>
        </RouterLink>
        <RouterLink class="news-card reveal reveal-delay-2" to="/news.html#post3">
          <div class="news-cover" style="background:linear-gradient(135deg,#1E3A8A,#4338CA,#06B6D4)"><span>INDUSTRY
              SUITE</span></div>
          <div class="news-body">
            <div class="news-date">2026.09.12</div>
            <h3 class="news-title">三大战略行业套件发布，深耕出海、运营商与政企场景</h3>
            <p class="news-excerpt">将平台能力转化为行业专属的确定性增长引擎，让垂直场景落地更快、更深。</p>
          </div>
        </RouterLink>
      </div>
    </div>
  </section>
</template>
