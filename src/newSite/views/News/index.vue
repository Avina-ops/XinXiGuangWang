<template>
  <PageBanner class="news-banner" label="NEWS &amp; INSIGHTS" title="洞察趋势，探索营销新未来"
    intro="汇聚企业最新动态、技术创新成果与行业前沿洞察，关注人工智能驱动下的营销变革与全球商业新机遇。">
    <template #headline>洞察趋势<br>探索营销新未来</template>
    <div class="banner-actions">
      <RouterLink class="btn btn-lg btn-primary" to="#latest">浏览最新动态</RouterLink>
      <RouterLink class="btn btn-lg btn-outline-light" to="#insights">查看行业洞察</RouterLink>
    </div>
  </PageBanner>
  <section class="section section-white news-overview">
    <div class="container">
      <h2 class="sec-title news-title reveal">新闻动态与行业洞察</h2>
      <div class="news-columns">
        <div v-for="(group, gi) in groups" :key="group.label" :id="gi ? 'insights' : 'latest'"
          class="news-column reveal" :class="gi ? 'reveal-delay-1' : ''">
          <div class="news-column-head">
            <div class="sec-tag">{{ group.label }}</div>
            <h2 class="sec-title">{{ group.title }}</h2>
          </div>
          <div class="news-rows">
            <article v-for="(post, i) in group.posts" :id="'post' + (gi * 3 + i + 1)" :key="post.title"
              class="news-row">
              <span class="news-row-main">
                <span class="news-row-title">{{ post.title }}</span>
                <small class="news-row-meta">{{ post.date }} · {{ post.type }}</small>
                <span class="news-row-desc">{{ post.text }}</span>
              </span>
            </article>
          </div>
        </div>
      </div>
    </div>
  </section>

  <PageClosing>
    <PageContact title="保持关注，与增长同行" desc="订阅我们的动态，第一时间获取 Agentic MarTech 的最新洞察与产品进展。" primary-text="联系我们"
      primary-to="/contact.html" secondary-text="" />
  </PageClosing>
</template>

<script setup>
import PageBanner from "../../layout/PageBanner.vue";
import PageClosing from "../../layout/PageClosing.vue";
import PageContact from "../../layout/PageContact.vue";

const groups = [
  {
    label: "LATEST NEWS",
    title: "最新动态",
    posts: [
      {
        type: "COMPANY NEWS",
        date: "2026.11.25",
        title: "新熙科技发布《面向全球与本土的 AI 全域增长平台完整解决方案》",
        text: "以 1 个 Agentic OS 底座、3 大核心业务云、12 款标准产品与 3 大战略行业套件，构建生产级智能体工程体系，100% 覆盖企业全链路营销痛点。",
        to: "/products.html",
      },
      {
        type: "PRODUCT",
        date: "2026.10.18",
        title: "全栈 GEO 智擎升级：覆盖海内外 14+ 主流 AI 引擎",
        text: "通过跨平台监测，从提及频率、引用来源与推荐顺位分析品牌在 AI 搜索中的表现。",
        to: "/geo.html",
      },
      {
        type: "INDUSTRY",
        date: "2026.09.12",
        title: "三大战略行业套件发布，深耕出海、运营商与政企场景",
        text: "本次发布的套件分别面向运营商、出海制造企业和政企机构，支持费用核对、展会线索跟进和政策信息发布。",
        to: "/solutions.html",
      },
    ],
  },
  {
    label: "INSIGHTS",
    title: "行业洞察",
    posts: [
      {
        type: "INSIGHT",
        date: "2026.08.30",
        title: "Agentic MarTech：营销科技的下一站",
        text: "从营销自动化到智能体协同，解析生产级智能体工程如何重塑企业的增长逻辑与组织能力。",
        to: "/technology.html",
      },
      {
        type: "INSIGHT",
        date: "2026.07.22",
        title: "GEO 时代：让品牌在 AI 搜索中被看见",
        text: "当消费者开始向 AI 提问，品牌如何重构内容资产与搜索策略，抢占生成式搜索的曝光先机。",
        to: "/geo.html",
      },
      {
        type: "INSIGHT",
        date: "2026.06.15",
        title: "全球与本土双轮驱动：企业出海增长新范式",
        text: "解析出海制造企业如何借助多语种建站、海外 GEO 与展会 GTM，将短期流量转化为长期数字资产。",
        to: "/solutions.html#global",
      },
    ],
  },
];
</script>

<style scoped>
/* 沿用首页第三屏左侧能力列表的细线行样式 */
.news-overview {
  --news-accent: #2f7cf6;
}

.news-overview .news-title {
  margin: 0 0 clamp(24px, 4dvh, 48px);
  text-align: center;
  font-size: clamp(26px, 3vw, 44px);
  line-height: 1.3;
}

.news-columns {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: clamp(36px, 4vw, 72px);
  row-gap: 40px;
  align-items: start;
}

.news-column-head {
  margin-bottom: clamp(16px, 2vw, 24px);
}

.news-column-head .sec-title {
  margin: 8px 0 0;
  font-size: clamp(22px, 2vw, 30px);
}

.news-rows {
  border-top: 1px solid #dbe5f2;
}

.news-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: center;
  gap: clamp(10px, 1vw, 16px);
  width: 100%;
  padding: clamp(16px, 1.7vw, 24px) 4px;
  border-bottom: 1px solid #dbe5f2;
  color: inherit;
  transition: background .2s;
}

.news-row:hover,
.news-row:target {
  background: #f5f9ff;
}

.news-row-main {
  min-width: 0;
}

.news-row-title {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  color: #17345f;
  font-size: clamp(15px, 1.2vw, 19px);
  font-weight: 700;
  line-height: 1.4;
  transition: color .2s;
}

.news-row:hover .news-row-title {
  color: var(--primary);
}

.news-row-meta {
  display: block;
  margin-top: 5px;
  font-size: 12px;
  letter-spacing: .04em;
  color: #6f88ab;
  font-weight: 600;
}

.news-row-desc {
  display: block;
  min-width: 0;
  margin-top: 6px;
  overflow: hidden;
  overflow-wrap: anywhere;
  color: #5a7091;
  font-size: clamp(13px, 0.95vw, 15px);
  line-height: 1.7;
}

.news-column:target .news-column-head {
  border-left: 3px solid #c79d59;
  padding-left: 16px;
}

@media (max-width: 1000px) {
  .news-overview {
    padding-top: calc(var(--header-height) + 32px);
  }

  .news-columns {
    grid-template-columns: 1fr;
    row-gap: 48px;
  }
}
</style>
